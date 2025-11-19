import * as express from 'express';
import * as UserInterface from './user.interface';
import * as Helpers from '../../helpers';
import * as CM from '../../constant/response';
import UserHelper from './user.helper';
import * as Model from '../../models';
import {
  GenericError,
  GetCommonResponse,
} from '../../interfaces/responses.interface';
import { OTP_METHOD, OTP_SERVICE, USER_STATUS } from '../../constant/enums';
const setResponse = Helpers.ResponseHelper;

class UserMiddleware {
  checkUserDetail = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      console.log('REQUEST PAYLOAD::', request.body);
      const requestPayload: UserInterface.SEND_OTP_REQUEST_PAYLOAD =
        request.body;

      let userRowPayload: any = {
        isDeleted: false,
      };
      if (requestPayload.method === OTP_METHOD.EMAIL) {
        userRowPayload = { ...userRowPayload, email: requestPayload.email };
      }
      if (requestPayload.method === OTP_METHOD.SMS) {
        userRowPayload = {
          ...userRowPayload,
          phoneNumber: requestPayload.phoneNumber,
        };
      }

      if (requestPayload.service === OTP_SERVICE.REGISTRATION) {
        const userRow = await UserHelper.getUserRow(userRowPayload);
        if (userRow) throw { message: CM.USER.ALREADY_EXIST };
        else next();
      } else if (requestPayload.service === OTP_SERVICE.FORGOT_PASSWORD) {
        const userRow = await UserHelper.getUserRow(userRowPayload);
        if (userRow) {
          next();
        } else {
          throw { message: CM.USER.NOT_FOUND };
        }
      } else {
        throw {
          message: CM.USER.INVALID_SERVICE,
        };
      }
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  sendEmailOtp = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      // let otp: string | boolean = '123456';
      let otp = Helpers.UtilitiesHelper.createOTP();
      request.body.otp = otp;
      console.log('INSDIE SEND EMAIL OTP');
      const requestPayload: UserInterface.SEND_OTP_REQUEST_PAYLOAD =
        request.body;
      if (requestPayload.method === OTP_METHOD.EMAIL) {
        request.body.saveOtpPayload = {
          email: requestPayload.email,
          method: requestPayload.method,
          service: requestPayload.service,
        };

        const notification =
          requestPayload.service === OTP_SERVICE.REGISTRATION
            ? CM.NOTIFICATION.EMAIL.VERIFICATION
            : CM.NOTIFICATION.EMAIL.RESET_PASSWORD;
        const body = notification.BODY.replace('{otp}', requestPayload.otp);
        request.body.notifyUserPayload = {
          subject: notification.SUBJECT,
          to: requestPayload.email,
          templatePath: notification.TEMPLATE,
          htmlPlaceholders: {
            body,
          },
        };
        next();
      } else {
        next();
      }
    } catch (error) {
      console.log('ERROR IN IS EMAIL OTP ::', error);
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  sendPhoneOtp = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const requestPayload: UserInterface.SEND_OTP_REQUEST_PAYLOAD =
        request.body;

      if (requestPayload.method === OTP_METHOD.SMS) {
        request.body.saveOtpPayload = {
          phoneNumber: requestPayload.phoneNumber,
          method: requestPayload.method,
          service: requestPayload.service,
        };
        next();
      } else {
        next();
      }
    } catch (error) {
      console.log('ERROR IN IS PHONE OTP ::', error);
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  saveOrUpdateOtp = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const requestPayload: UserInterface.SEND_OTP_REQUEST_PAYLOAD =
        request.body;
      let responsePayload: GetCommonResponse;
      const otpRow = await UserHelper.getOtpRow(request.body.saveOtpPayload);
      if (otpRow) {
        // update otp row
        const updateOtp: boolean = await UserHelper.updateOtp(
          request.body.saveOtpPayload,
          {
            otp: requestPayload.otp,
            status: false,
          }
        );
        if (!updateOtp) {
          throw {
            message: CM.USER.FAILED_TO_SEND_OTP,
          };
        }
      } else {
        // create new otp row
        const saveOtpPayload = {
          ...request.body.saveOtpPayload,
          otp: requestPayload.otp,
          status: false,
        };
        console.log('SAVE OTP', saveOtpPayload);
        const saveOtp: boolean = await UserHelper.createNewOtpRow(
          saveOtpPayload
        );
        if (!saveOtp) {
          throw {
            message: CM.USER.FAILED_TO_SEND_OTP,
          };
        }
      }

      //mail send
      if (requestPayload.method === OTP_METHOD.EMAIL)
        await Helpers.MailHelper.sendMail(request.body.notifyUserPayload);

      responsePayload = {
        message: CM.USER.OTP_SENT_SUCCESS,
        data: {},
      };
      request.body.result = responsePayload;
      next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  checkVerificationMethod = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const requestPayload: UserInterface.VERIFY_OTP_REQUEST_PAYLOAD =
        request.body;
      console.log('requestPayload 2::', requestPayload);
      if (requestPayload.method === OTP_METHOD.EMAIL) {
        request.body.verifyOtpPayload = {
          email: requestPayload.email,
          method: requestPayload.method,
          service: requestPayload.service,
          otp: requestPayload.otp,
        };
        next();
      } else if (requestPayload.method === OTP_METHOD.SMS) {
        request.body.verifyOtpPayload = {
          phoneNumber: requestPayload.phoneNumber,
          method: requestPayload.method,
          service: requestPayload.service,
          otp: requestPayload.otp,
        };
        next();
      } else {
        throw {
          messgae: CM.USER.ERROR_IN_PERFORMING_OPERATION,
        };
      }
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  isOtpExpired = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const otpRow = await UserHelper.getOtpRow(request.body.verifyOtpPayload);
      console.log('otpRow:::', otpRow);
      if (otpRow) {
        const expireOtpDuration = parseInt(CM.OTP_EXPIRE_TIME);
        const currentDate = new Date();
        let otpCreatedTime = new Date(otpRow.updatedAt);
        let otpDateTime =
          otpCreatedTime.getTime() + expireOtpDuration * 60 * 1000;
        if (currentDate.getTime() >= otpDateTime) {
          throw { message: CM.USER.OTP_EXPIRED };
        } else {
          next();
        }
      } else {
        throw {
          message: CM.USER.INCORRECT_OTP,
        };
      }
    } catch (error) {
      console.log('ERROR IN IS OTP EXPIRED ::', error);
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  verifyOtp = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      let responsePayload: GetCommonResponse;

      const updateOtp: boolean = await UserHelper.updateOtp(
        request.body.verifyOtpPayload,
        { status: true }
      );
      if (!updateOtp)
        throw {
          message: CM.USER.ERROR_IN_PERFORMING_OPERATION,
        };

      responsePayload = {
        message: CM.USER.OTP_VERIFY_SUCCESS,
        data: {},
      };
      request.body.result = responsePayload;

      next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  isUserAlreadyExist = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const payload = request.body;
      console.log('INSIDE IS USER ALREADY EXIST:::', payload);
      const userRow = await UserHelper.getUserRow({
        email: payload.email,
        isDeleted: false,
      });
      if (userRow)
        throw {
          message: CM.USER.ALREADY_EXIST,
        };
      else next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  isUserEmailVerified = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const payload = request.body;
      console.log('INSIDE IS USER EMAIL VERIFIED :::', payload);
      const otpRow = await UserHelper.getOtpRow({
        email: payload.email,
        method: OTP_METHOD.EMAIL,
        service: OTP_SERVICE.REGISTRATION,
        status: true,
      });
      if (!otpRow)
        throw {
          message: CM.USER.EMAIL_NOT_VERIFIED,
        };
      else next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  isUserPhoneVerified = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const payload: UserInterface.REGISTRATION_REQUEST_PAYLOAD = request.body;
      console.log('INSIDE IS USER PHONE VERIFIED :::', payload);
      const otpRow = await UserHelper.getOtpRow({
        phoneNumber: payload.phoneNumber,
        method: OTP_METHOD.SMS,
        service: OTP_SERVICE.REGISTRATION,
        status: true,
      });
      if (!otpRow)
        throw {
          message: CM.USER.PHONE_NOT_VERFIED,
        };
      else next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  registerUser = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    const initTransaction: Model.Transaction =
      await Model.sequelize.transaction();
    try {
      let responsePayload: GetCommonResponse;
      const payload: UserInterface.REGISTRATION_REQUEST_PAYLOAD = request.body;
      const passwordHash: string = Helpers.UtilitiesHelper.generateSHA256(
        payload.password
      );
      console.log('payload:::', payload);
      const newUserRow = await UserHelper.createUserRow(
        {
          fullName: payload.fullName,
          email: payload.email,
          password: passwordHash,
          countryCode: payload.countryCode,
          phoneNumber: payload.phoneNumber,
        },
        initTransaction
      );

      const accessToken = await Helpers.UtilitiesHelper.generateJwt({
        userId: newUserRow.userId,
        email: payload.email,
      });

      //destroy email otp
      await UserHelper.destroyOtp(
        {
          email: payload.email,
          method: OTP_METHOD.EMAIL,
          service: OTP_SERVICE.REGISTRATION,
        },
        initTransaction
      );

      //destroy phone otp
      await UserHelper.destroyOtp(
        {
          phoneNumber: payload.phoneNumber,
          method: OTP_METHOD.SMS,
          service: OTP_SERVICE.REGISTRATION,
        },
        initTransaction
      );

      responsePayload = {
        message: CM.USER.REGISTRATION_SUCCESS,
        data: { userToken: accessToken },
      };
      request.body.result = responsePayload;
      await initTransaction.commit();
      next();
    } catch (error) {
      await initTransaction.rollback();
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  isEmailExist = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const requestPayload: UserInterface.RESET_PASSWORD_REQUEST_PAYLOAD =
        request.body;

      const userRow = await UserHelper.getUserRow({
        email: requestPayload.email,
        isDeleted: false,
      });
      if (userRow) {
        request.body.userRow = userRow;
        next();
      } else {
        throw {
          message: CM.USER.NOT_FOUND,
        };
      }
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  isForgotPasswordEmailVerified = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const requestPayload: UserInterface.RESET_PASSWORD_REQUEST_PAYLOAD =
        request.body;
      const searchOtpRowPayload = {
        email: requestPayload.email,
        method: OTP_METHOD.EMAIL,
        service: OTP_SERVICE.FORGOT_PASSWORD,
        status: true,
      };
      const isEmailVerificationRow = await UserHelper.getOtpRow(
        searchOtpRowPayload
      );
      if (isEmailVerificationRow) {
        next();
      } else {
        throw {
          message: CM.USER.OTP_NOT_VERIFIED,
        };
      }
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  updatePassword = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    const initTransaction: Model.Transaction =
      await Model.sequelize.transaction();
    try {
      const requestPayload: UserInterface.RESET_PASSWORD_REQUEST_PAYLOAD =
        request.body;
      const userRow = request.body.userRow;
      let responsePayload: GetCommonResponse;

      const isPasswordSameAsOldPassword =
        Helpers.UtilitiesHelper.comparePassword(
          requestPayload.newPassword,
          userRow.password
        );
      if (isPasswordSameAsOldPassword) {
        throw {
          message: CM.USER.PASSWORD_ALREADY_IN_USE,
        };
      }
      const passwordHash: string = Helpers.UtilitiesHelper.generateSHA256(
        requestPayload.newPassword
      );
      if (passwordHash) {
        const updatePassword: boolean = await UserHelper.updateUserRow(
          { email: requestPayload.email, isDeleted: false },
          { password: passwordHash },
          initTransaction
        );
        if (updatePassword) {
          const destroyOtpPayload = {
            email: requestPayload.email,
            method: OTP_METHOD.EMAIL,
            service: OTP_SERVICE.FORGOT_PASSWORD,
          };
          const destroyOtp: boolean = await UserHelper.destroyOtp(
            destroyOtpPayload,
            initTransaction
          );
          if (!destroyOtp) {
            throw {
              message: CM.USER.ERROR_IN_PERFORMING_OPERATION,
            };
          }
          responsePayload = {
            message: CM.USER.PASSWORD_UPDATED_SUCCESS,
            data: {},
          };
          await initTransaction.commit();
          request.body.result = responsePayload;

          next();
        } else {
          throw {
            message: CM.USER.FAILER_TO_UPDATE_PASSWORD,
          };
        }
      }
    } catch (error) {
      await initTransaction.rollback();
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  login = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    console.log('INSIDE LOGIN');
    try {
      request.body.activityTitle = 'User loggedIn';
      const requestPayload: UserInterface.LOGIN_REQUEST_PAYLOAD = request.body;
      let responsePayload: GetCommonResponse;
      const userRow = await UserHelper.getUserPassword({
        email: requestPayload.email,
        isDeleted: false,
      });

      if (userRow) {
        if (userRow.status === USER_STATUS.INACTIVE) {
          throw {
            message: CM.USER.USER_SUSPENDED,
          };
        }
        const isPasswordMatch: boolean =
          Helpers.UtilitiesHelper.comparePassword(
            requestPayload.password,
            userRow.password
          );
        if (!isPasswordMatch) {
          throw {
            message: CM.USER.INVALID_CREDENTIAL,
          };
        }

        const accessToken = await Helpers.UtilitiesHelper.generateJwt({
          userId: userRow.userId,
          email: requestPayload.email,
        });

        responsePayload = {
          message: CM.USER.LOGIN_SUCCESS,
          data: {
            userToken: accessToken,
          },
        };
        request.body.result = responsePayload;
        next();
      } else {
        throw {
          message: CM.USER.INVALID_CREDENTIAL,
        };
      }
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  userRow = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const userId: string = request.userInfo.userId;
      const userRow = await UserHelper.getUserRow({
        userId: userId,
      });
      if (userRow) {
        request.body.userRow = userRow;
        next();
      } else {
        throw {
          message: CM.USER.NOT_FOUND,
        };
      }
    } catch (error) {
      return setResponse.error401(response, {
        error: error as GenericError,
      });
    }
  };

  verifyOldPassword = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const userId: string = request.userInfo.userId;
      const requestPayload: UserInterface.CHANGE_PASSWORD_REQUEST_PAYLOAD =
        request.body;
      if (requestPayload.oldPassword === requestPayload.newPassword) {
        throw {
          message: CM.USER.PASSWORD_CANNOT_BE_SAME,
        };
      }

      const userRow = await UserHelper.getUserPassword({
        userId: userId,
      });
      if (!userRow)
        throw {
          message: CM.USER.NOT_FOUND,
        };

      const isCorrectOldPassword: boolean =
        Helpers.UtilitiesHelper.comparePassword(
          requestPayload.oldPassword,
          userRow.password
        );
      if (isCorrectOldPassword) {
        next();
      } else {
        throw {
          message: CM.USER.INCORRECT_OLD_PASSWORD,
        };
      }
    } catch (error) {
      console.log('ERROR IN VERIFY OLD PASSWORD ::', error);
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  changePassword = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      let userId = request.userInfo.userId;
      const requestPayload: UserInterface.CHANGE_PASSWORD_REQUEST_PAYLOAD =
        request.body;
      let responsePayload: GetCommonResponse;
      const passwordHash = Helpers.UtilitiesHelper.generateSHA256(
        requestPayload.newPassword
      );
      if (passwordHash) {
        const updatePassword: boolean = await UserHelper.updateUserRow(
          { userId },
          { password: passwordHash }
        );
        if (updatePassword) {
          responsePayload = {
            message: CM.USER.PASSWORD_UPDATED_SUCCESS,
            data: {},
          };
          request.body.result = responsePayload;
          next();
        } else {
          throw {
            message: CM.USER.FAILER_TO_UPDATE_PASSWORD,
          };
        }
      } else {
        throw {
          message: CM.USER.ERROR_IN_PERFORMING_OPERATION,
        };
      }
    } catch (error) {
      console.log('ERROR IN CHANGE PASSWORD ::', error);
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  getUserProfile = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      console.log('GET USER PROFILE REQUEST PAYLOAD::');
      const userId = request.userInfo.userId;
      let responsePayload: GetCommonResponse;
      const userRow = await Model.User.findOne({
        where: { userId: userId },
        attributes: [
          'id',
          'fullName',
          'email',
          'profilePic',
          'countryCode',
          'phoneNumber',
          'accountType',
          'status',
          'viewExclusiveProperty',
        ],
        raw: true,
      });
      if (userRow) {
        responsePayload = {
          message: CM.USER.RECORD_FOUND,
          data: userRow,
        };
        request.body.result = responsePayload;
        next();
      } else {
        throw {
          message: CM.USER.ERROR_IN_PERFORMING_OPERATION,
        };
      }
    } catch (error) {
      console.log('ERROR IN GET USER PROFILE ::', error);
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  uploadProfilePic = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      let userId = request.userInfo.userId;
      const attachment: any = request.file;

      if (attachment) {
        const fileKey = `${attachment.originalname}`;

        let directory = `profile`;
        const uploadedImage = await Helpers.s3ClientHelper.uploadS3(
          attachment,
          directory,
          fileKey
        );

        if (uploadedImage) {
          await UserHelper.updateUserRow(
            { userId: userId },
            {
              profilePic: uploadedImage,
            }
          );

          const responsePayload = {
            message: CM.USER.PROFILE_PIC_UPLOAD_SUCCESS,
            data: {},
          };
          request.body.result = responsePayload;
        } else {
          throw {
            message: CM.USER.ERROR_IN_PERFORMING_OPERATION,
          };
        }

        next();
      } else {
        throw {
          message: CM.USER.ERROR_IN_PERFORMING_OPERATION,
        };
      }
    } catch (error) {
      console.log('ERROR IN UPLOAD ATTACHMENT ::', error);
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  getContactUsInfo = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      let responsePayload: GetCommonResponse;
      const contacInfo = await UserHelper.getContactUsInfo();

      responsePayload = {
        message: CM.USER.RECORD_FOUND,
        data: contacInfo ? contacInfo : [],
      };

      request.body.result = responsePayload;
      next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };
}

export default new UserMiddleware();
