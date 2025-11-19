import * as multer from 'multer';
import * as path from 'path';

let allowedImageExtensions = ['.jpg', '.jpeg', '.png'];
let allowedVideoExtensions = ['.mp4'];

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 30 * 1024 * 1024 }, // Max 30MB for videos
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const mimeType = file.mimetype;
    if (allowedImageExtensions.includes(ext) && mimeType.startsWith('image/')) {
      cb(null, true);
    } else if (
      allowedVideoExtensions.includes(ext) &&
      mimeType.startsWith('video/')
    ) {
      cb(null, true);
    } else {
      cb(
        new Error('Invalid file type. Allowed: Images (JPG, PNG), Videos (MP4)')
      );
    }
  },
});
