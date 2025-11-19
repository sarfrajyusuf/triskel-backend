import * as multer from 'multer';
import { AWS_CONFIG } from '../constant/response';
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  HeadObjectCommand,
} from '@aws-sdk/client-s3';
import * as sharp from 'sharp';
import * as ffmpeg from 'fluent-ffmpeg';
import { Readable } from 'stream';
import * as path from 'path';
import * as fs from 'fs';
import { MEDIA_TYPE } from '../constant/enums';

class S3ClientHelper {
  private s3Client: S3Client;
  constructor() {
    this.s3Client = new S3Client({
      region: AWS_CONFIG.AWS_USER_REGION,
      endpoint: AWS_CONFIG.AWS_S3_ENDPOINT,
      credentials: {
        accessKeyId: AWS_CONFIG.AWS_USER_KEY,
        secretAccessKey: AWS_CONFIG.AWS_USER_SECRET,
      },
    });
  }

  uploadS3 = async (data: any, directory: string, imageRawName: string) => {
    try {
      let image = imageRawName.replace(/\s+/g, '+');
      let imageName = `${directory}/${image}`;
      console.log(' BUFFER FORM DATA:', data.buffer);

      let params: any = {
        Bucket: AWS_CONFIG.BUCKET_NAME,
        Key: imageName,
        Body: data.buffer,
      };

      const command = new PutObjectCommand(params);
      const response = await this.s3Client.send(command);
      // console.log('S3 RESPONSE::', response);
      if (response?.ETag) {
        return image;
      } else {
        return false;
      }
    } catch (error) {
      console.log('ERROR WHILE SAVING MEDIA TO S3::', error);
      return false;
    }
  };

  async deleteImage(key: string): Promise<boolean> {
    try {
      await this.s3Client.send(
        new HeadObjectCommand({
          Bucket: AWS_CONFIG.BUCKET_NAME,
          Key: key,
        })
      );
      const deleteCommand = new DeleteObjectCommand({
        Bucket: AWS_CONFIG.BUCKET_NAME,
        Key: key,
      });
      const response = await this.s3Client.send(deleteCommand);
      console.log('RESPONSE ON DELETE S3 IMAGE:', response);

      return true;
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === 'NotFound') {
          return false;
        }
        return false;
      }
      return false;
    }
  }

  private async generateImageThumbnail(
    file: Express.Multer.File,
    directory: string
  ) {
    const ext = path.extname(file.originalname);
    const baseName = path.basename(file.originalname, ext);
    const thumbnailName = `${directory}/${baseName}${ext}`;

    let sharpInstance = await sharp(file.buffer).resize({
      width: 300, // Increase width for better clarity
      height: 300, // Increase height for better clarity
      fit: 'inside', // Ensures better aspect ratio without cropping
    });

    // Apply format-specific settings (Only for JPG, PNG, WebP)
    if (ext === '.jpg' || ext === '.jpeg') {
      sharpInstance = sharpInstance.jpeg({ quality: 85 }); // Better compression
    } else if (ext === '.png') {
      sharpInstance = sharpInstance.png({ compressionLevel: 9 }); // Max compression
    }

    const thumbnailBuffer = await sharpInstance.toBuffer();

    return this.uploadS3(thumbnailBuffer, `thumbnails`, thumbnailName);
  }

  private async generateVideoPreview(
    file: Express.Multer.File,
    directory: string
  ) {
    return new Promise<string>((resolve, reject) => {
      const tempPreviewPath = `/tmp/${file.originalname}`; // Keep same filename

      ffmpeg()
        .input(Readable.from(file.buffer))
        .setStartTime('00:00:00') // Start at 0s
        .setDuration(5) // Capture first 5 seconds
        .outputOptions([
          '-vf',
          'scale=400:-2', // Maintain aspect ratio (width=400px, height auto)
          '-preset',
          'fast', // Faster encoding
          '-crf',
          '28', // Moderate quality (lower is better)
          '-b:v',
          '800k', // Set a good bitrate
          '-c:v',
          'libx264', // Use H.264 codec for compatibility
          '-pix_fmt',
          'yuv420p', // Ensures wide device support
          '-movflags',
          'faststart', // Enables progressive streaming
        ])
        // .size('100x100') // Resize to 100x100
        .output(tempPreviewPath)
        .on('end', async () => {
          try {
            const previewBuffer = fs.readFileSync(tempPreviewPath);
            const uploadUrl = await this.uploadS3(
              previewBuffer,
              `${directory}`, // Store in "thumbnails" folder
              file.originalname // Keep the same name and extension
            );
            fs.unlinkSync(tempPreviewPath);
            if (uploadUrl) {
              resolve(uploadUrl);
            } else {
              reject(false);
            }
          } catch (err) {
            reject(err);
          }
        })
        .on('error', reject)
        .run();
    });
  }

  async uploadFileWithThumbnail(file: Express.Multer.File, directory: string) {
    try {
      const fileKey = `${directory}/${file.originalname}`;
      const fileType = file.mimetype.split('/')[0];

      const fileUrl = await this.uploadS3(file.buffer, `media`, fileKey);

      let thumbnailUrl: any = '';
      if (fileType === 'image') {
        thumbnailUrl = await this.generateImageThumbnail(file, directory);
      } else if (fileType === 'video') {
        thumbnailUrl = await this.generateVideoPreview(file, directory);
      }
      console.log('thumbnailUrl::::', thumbnailUrl);

      return {
        fileUrl: fileUrl,
        thumbnailUrl: thumbnailUrl,
        type: fileType === 'image' ? MEDIA_TYPE.IMAGE : MEDIA_TYPE.VIDEO,
      };
    } catch (error) {
      console.log('ERROR IN UPLOAD FILE WITH THUMBMNAIL::', error);
      throw error;
    }
  }
}

export default new S3ClientHelper();
