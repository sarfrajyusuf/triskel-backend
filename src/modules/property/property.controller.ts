import { Controller } from '../../interfaces';
import * as express from 'express';
import { ResponseHelper } from '../../helpers';
import * as CM from '../../constant/response';
import * as Middlewares from '../../middlewares';
import * as Validation from './property.validations';
import PropertyMiddleware from './property.middleware';
import userMiddleware from '../user/user.middleware';
const setResponse = ResponseHelper;

class PropertyController implements Controller {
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
        this.path + '/public/getProperties',
        PropertyMiddleware.getPublicProperties,
        this.responseHandler
      )
      .get(
        this.path + '/public/getPropertyDetails',
        Validation.getProperty,
        PropertyMiddleware.getPublicPropertyDetails,
        this.responseHandler
      )
      .post(
        this.path + '/getProperties',
        Middlewares.userValidationToken,
        userMiddleware.userRow,
        PropertyMiddleware.getProperties,
        this.responseHandler
      )
      .get(
        this.path + '/getPropertyDetails',
        Validation.getProperty,
        Middlewares.userValidationToken,
        userMiddleware.userRow,
        PropertyMiddleware.getPropertyDetails,
        this.responseHandler
      )
      .post(
        this.path + '/wishlist',
        Validation.wishlist,
        Middlewares.userValidationToken,
        PropertyMiddleware.wishlist,
        this.responseHandler
      )
      .get(
        this.path + '/removeAllWishlited',
        Middlewares.userValidationToken,
        PropertyMiddleware.removeAllWishlited,
        this.responseHandler
      )
      .post(
        this.path + '/getWishlistedProperties',
        Middlewares.userValidationToken,
        userMiddleware.userRow,
        PropertyMiddleware.getWishlistedProperties,
        this.responseHandler
      )
      .post(
        this.path + '/enquiry',
        Validation.enquiry,
        Middlewares.userValidationToken,
        PropertyMiddleware.enquiry,
        this.responseHandler
      )
      .post(
        this.path + '/getEnqiries',
        Middlewares.userValidationToken,
        PropertyMiddleware.getEnquiries,
        this.responseHandler
      )
      .get(
        this.path + '/getFeatures',
        PropertyMiddleware.getFeatures,
        this.responseHandler
      )
      .post(
        this.path + '/makeExclusiveRequest',
        Validation.makeExclusiveRequest,
        Middlewares.userValidationToken,
        PropertyMiddleware.makeExclusiveRequest,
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

export default PropertyController;
