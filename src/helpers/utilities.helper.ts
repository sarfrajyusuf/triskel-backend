import * as jwt from 'jsonwebtoken';
import * as CM from '../constant/response';
import * as crypto from 'crypto';
const expiresIn = '24h';

class UtilitiesHelper {
  public createOTP() {
    return Math.floor(100000 + Math.random() * 900000);
  }

  public generateSHA256(target: string) {
    const hash = crypto.createHash('sha256');
    hash.update(target);
    const hashedPassword = hash.digest('hex');
    return hashedPassword;
  }

  public async generateJwt(jwtPayload: any): Promise<string> {
    return new Promise((resolve, reject) => {
      try {
        let secret: jwt.Secret = CM.JWT.JWT_USER_SECRET;
        const JWT = jwt.sign(jwtPayload, secret, { expiresIn });
        resolve(JWT);
      } catch (error) {
        console.log('error', error);
        reject(error);
      }
    });
  }

  public async generateJwtAdmin(userId: string): Promise<string> {
    return new Promise((resolve, reject) => {
      try {
        let secret: jwt.Secret = CM.JWT.JWT_ADMIN_SECRET;
        const JWT = jwt.sign({ userId }, secret, {
          expiresIn,
        });
        resolve(JWT);
      } catch (error) {
        console.log('error', error);
        reject(error);
      }
    });
  }

  public comparePassword(password: string, dbHash: string) {
    const hash = this.generateSHA256(password);
    return hash === dbHash;
  }
}
export default new UtilitiesHelper();
