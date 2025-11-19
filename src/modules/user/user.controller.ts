import { Controller } from '../../interfaces';
import * as express from 'express';
import { ResponseHelper } from '../../helpers';
import * as CM from '../../constant/response';
import * as Middlewares from '../../middlewares';
import * as Validation from './user.validation';
import UserMiddleware from './user.middleware';
const setResponse = ResponseHelper;

class UserController implements Controller {
  path: string;
  router: express.Router;
  constructor(path: string, router: express.Router) {
    this.path = path;
    this.router = router;
    this.initializeRoutes();
  }

  initializeRoutes = () => {
    this.router
      .all('/*')
      .post(
        this.path + '/registration',
        Validation.registration,
        Middlewares.postValidate,
        UserMiddleware.isUserAlreadyExist,
        UserMiddleware.isUserEmailVerified,
        // UserMiddleware.isUserPhoneVerified,
        UserMiddleware.registerUser,
        this.responseHandler
      )
      .post(
        this.path + '/login',
        Validation.login,
        Middlewares.postValidate,
        UserMiddleware.login,
        this.responseHandler
      )
      .post(
        this.path + '/sendOtp',
        Validation.sendOtp,
        Middlewares.postValidate,
        UserMiddleware.checkUserDetail,
        UserMiddleware.sendEmailOtp,
        UserMiddleware.sendPhoneOtp,
        UserMiddleware.saveOrUpdateOtp,
        this.responseHandler
      )
      .post(
        this.path + '/verifyOtp',
        Validation.verifyOtp,
        Middlewares.postValidate,
        UserMiddleware.checkUserDetail,
        UserMiddleware.checkVerificationMethod,
        UserMiddleware.isOtpExpired,
        UserMiddleware.verifyOtp,
        this.responseHandler
      )
      .post(
        this.path + '/resetPassword',
        Validation.resetPassword,
        Middlewares.postValidate,
        UserMiddleware.isEmailExist,
        UserMiddleware.isForgotPasswordEmailVerified,
        UserMiddleware.updatePassword,
        this.responseHandler
      )
      .post(
        this.path + '/changePassword',
        Validation.changePassword,
        Middlewares.postValidate,
        Middlewares.userValidationToken,
        UserMiddleware.verifyOldPassword,
        UserMiddleware.changePassword,
        this.responseHandler
      )
      .get(
        this.path + '/getProfile',
        Middlewares.userValidationToken,
        UserMiddleware.getUserProfile,
        this.responseHandler
      )
      .post(
        this.path + '/uploadProfilePic',
        Middlewares.upload.single('profilePic'),
        Middlewares.userValidationToken,
        UserMiddleware.uploadProfilePic,
        this.responseHandler
      )
      .get(
        this.path + '/getContactUsInfo',
        Middlewares.userValidationToken,
        UserMiddleware.getContactUsInfo,
        this.responseHandler
      );
  };

  private responseHandler = async (
    request: express.Request,
    response: express.Response
  ) => {
    if (typeof request.body.result != 'undefined') {
      return setResponse.success(response, request.body.result);
    } else {
      return setResponse.error400(response, { message: CM.ERROR });
    }
  };
}

export default UserController;
