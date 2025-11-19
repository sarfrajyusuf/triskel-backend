import { NextFunction, Request, Response } from 'express';
import { Secret, verify } from 'jsonwebtoken';
import { MIDDLEWARE_RESPONSE } from '../constant/response';
import * as Helpers from '../helpers';
import { GenericRequestPusher } from '../interfaces/responses.interface';
import {
  AuthenticationTokenMissingException,
  WrongAuthenticationTokenException,
} from '../exceptions/';
import { DataStoredInToken } from '../interfaces/';
import { HttpException } from '../exceptions';
import { validationResult } from 'express-validator';
import { RESPONSES } from '../constant/response';
import { Interface } from '../interfaces/index';
import * as CM from '../constant/response';
import userHelper from '../modules/user/user.helper';
import { USER_STATUS } from '../constant/enums';

const setResponse = Helpers.ResponseHelper;

function adminValidationToken(
  request: Request,
  response: Response,
  next: NextFunction
) {
  const token = request.headers['api-access-token'] as string;
  if (!token) {
    return setResponse.error401(response, {
      error: {
        name: 'Jwt error',
        message: MIDDLEWARE_RESPONSE.JWT_MUST_PROVIDED,
      },
    });
  }
  let secret: Secret = CM.JWT.JWT_ADMIN_SECRET;
  verify(token, secret, (err, decoded) => {
    if (err) {
      console.log(`ERROR::`, err);
      return setResponse.error401(response, {
        error: {
          name: 'Jwt error',
          message: MIDDLEWARE_RESPONSE.JWTERROR,
        },
        errorMessage: err.message,
      });
    }
    request.userInfo = decoded as GenericRequestPusher;
    next();
  });
}

async function userValidationToken(
  request: Request,
  response: Response,
  next: NextFunction
) {
  const token = request.headers['api-access-token'] as string;
  if (!token) {
    return setResponse.error401(response, {
      error: {
        name: 'Jwt error',
        message: MIDDLEWARE_RESPONSE.JWT_MUST_PROVIDED,
      },
    });
  }
  let secret: Secret = CM.JWT.JWT_USER_SECRET;

  verify(token, secret, async (err, decoded) => {
    if (err) {
      // console.log(`ERROR::`, err);
      return setResponse.error401(response, {
        error: {
          name: 'Jwt error',
          message: MIDDLEWARE_RESPONSE.JWTERROR,
        },
        errorMessage: err.message,
      });
    }
    request.userInfo = decoded as GenericRequestPusher;

    const userDetails = await userHelper.getUserRow({
      userId: request.userInfo.userId,
    });
    if (userDetails?.isDeleted || userDetails?.status === USER_STATUS.INACTIVE)
      return setResponse.error401(response, {
        error: {
          name: 'Jwt error',
          message: MIDDLEWARE_RESPONSE.JWTERROR,
        },
      });

    next();
  });
}

async function authMiddleware(
  request: Request,
  response: Response,
  next: NextFunction
) {
  const cookies = request.cookies;
  if (cookies && cookies.Authorization) {
    const secret = CM.JWT.JWT_USER_SECRET;
    try {
      verify(cookies.Authorization, secret) as DataStoredInToken;
      next();
    } catch (error) {
      next(new WrongAuthenticationTokenException());
    }
  } else {
    next(new AuthenticationTokenMissingException());
  }
}

function errorMiddleware(
  error: HttpException,
  req: Request,
  response: Response
) {
  const status = error.status || 500;
  const message = error.message || 'Something went wrong';
  return response.status(status).send({
    message,
    status,
  });
}

const postValidate = (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const error = validationResult(request);
  const responseError: Array<object> = [];

  if (!error.isEmpty()) {
    for (const errorRow of error.array() as Array<Interface.FieldValidationError>) {
      responseError.push({ field: errorRow.path, message: errorRow.msg });
    }
    return response.status(RESPONSES.BADREQUEST).send({
      response: {
        status: 400,
        message: 'Error!',
        error: true,
        data: responseError,
      },
    });
  } else {
    next();
  }
};

export {
  adminValidationToken,
  userValidationToken,
  authMiddleware,
  errorMiddleware,
  postValidate,
};
