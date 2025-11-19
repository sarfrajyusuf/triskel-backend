import * as nodemailer from 'nodemailer';
import * as path from 'path';
import * as ejs from 'ejs';
import { MailOptions } from '../interfaces/interface';

class MailHelper {
  private mailerObj: nodemailer.Transporter;
  public appObject: typeof ejs;

  constructor() {
    this.mailerObj = this.mailConn();
    this.appObject = ejs;
  }
  sendMail = async (payload: MailOptions) => {
    console.log('mail payload : ', payload);

    try {
      let templatePath = path.join(
        __dirname,
        'views',
        `../../../dist/views/${payload.templatePath}.ejs`
      );
      console.log('templatePath', templatePath);
      const html = await this.renderFile(
        templatePath,
        payload.htmlPlaceholders
      );

      // console.log('html',html);

      const resp = await this.mailerObj.sendMail({
        from: process.env.SMTP_FROM,
        to: payload.to.toLowerCase(),
        subject: payload.subject ? payload.subject : '',
        html: html ? html : '<h1>this is dummy html</h1>',
      });
      console.log('resp', resp);
      return true;
    } catch (error) {
      console.log('SEND EMAIL ERROR', error);
      return false;
    }
  };

  private renderFile = async (templatePath: string, data: any) => {
    return new Promise((resolve, reject) => {
      this.appObject.renderFile(
        templatePath,
        data,
        (err: any, html: string) => {
          if (err) {
            reject(err); // Reject with the error object
          } else if (html === undefined) {
            reject('Rendered HTML is undefined'); // Reject if html is undefined
          } else {
            resolve(html); // Resolve with the rendered HTML
          }
        }
      );
    });
  };

  private mailConn() {
    const hostName: any = process.env.SMTP_HOST;
    const transporter = nodemailer.createTransport({
      host: hostName,
      port: 587,
      secure: false,
      // requireTLS: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });
    transporter.close();
    return transporter;
  }
}
export default new MailHelper();
