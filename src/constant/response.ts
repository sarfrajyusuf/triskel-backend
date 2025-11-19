import { Interface } from '../interfaces/index';

export const API_BASE = '/users/api/v1';

const envAlias = process.env as any as Interface.EnvironmentVariables;
export const PORT = envAlias.PORT;
export const CLUSTER = envAlias.CLUSTER;
export const SUCCESS = 'SUCCESS';
export const NO_RECORDS = 'No records found';
export const TABLES = {
  USER: 'user',
  OTP: 'otps',
  PROPERTIES: 'properties',
  MEDIA: 'media',
  WISHLISTED: 'wishlisted',
  ENQUIRY: 'enquiries',
  PROPERTY_ATTRIBUTES: 'propertyAttributes',
  PROPERTY_ATTRIBUTES_MASTER: 'propertyAttributesMaster',
  ADMIN_CONTACT: 'adminContact',
  EXCLUSIVE_REQUESTS: 'exclusiveRequests',
  PROPERTY_VIEWS: 'propertyViews',
  LISTING: 'listing',
};

export const CONSTANT = {
  OTP: {
    LENGTH: 6,
  },
};

export const ERROR = 'Something went wrong';
export const INVALID_URL = 'Invalid URL';
export const OTP_EXPIRE_TIME = envAlias.OTP_EXPIRE_TIME;

export const REGEX = {
  PASSWORD:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}|;':",.<>?/\\-])(?!.*\s).{8,20}$/,
  PHONENUMBER_REGEX: /^[+]?[0-9\\(]+[0-9\-\s\\)]*[0-9]+$/,
};

export const MIDDLEWARE_RESPONSE = {
  JWTERROR: 'Session has been expired',
  WALLET_ZCH: process.env.WALLET_ZCH,
  WALLET_ETH: process.env.WALLET_ETH,
  TRADINGMAIN: process.env.TRADINGMAIN,
  WALLET_USD: process.env.WALLET_USD,
  PERMISSION_DENIED: 'Permission has been denied for this user',
  JWT_MUST_PROVIDED: 'Jwt token must be provided',
};

export const RESPONSES = {
  SUCCESS: 200,
  CREATED: 201,
  ACCEPTED: 202,
  NOCONTENT: 204,
  BADREQUEST: 400,
  FORBIDDEN: 403,
  NOTFOUND: 404,
  TIMEOUT: 408,
  TOOMANYREQ: 429,
  INTERNALSERVER: 500,
  BADGATEWAYS: 502,
  SERVICEUNAVILABLE: 503,
  GATEWAYTIMEOUT: 504,
};

export const AWS_CONFIG = {
  BUCKET_NAME: envAlias.BUCKET_NAME,
  AWS_USER_KEY: envAlias.AWS_USER_KEY,
  AWS_USER_SECRET: envAlias.AWS_USER_SECRET,
  AWS_USER_REGION: envAlias.AWS_USER_REGION,
  AWS_S3_ENDPOINT: envAlias.AWS_S3_ENDPOINT,
  DIRECTORY: {
    MEDIA: 'media',
    THUMBNAILS: 'thumbnails',
  },
};

export const PAGINATION = {
  LIMIT_VALUE: 10,
  OFFSET_VALUE: 0,
};

export const REDIS = {
  HOST: envAlias.REDIS_HOSTNAME,
  PORT: envAlias.REDIS_PORT,
  AUTH: envAlias.REDIS_AUTH,
  USER: envAlias.REDIS_USER,
};

export const RABBITMQ = {
  RABITMQ_CON_URL: envAlias.RABITMQ_CON_URL,
};

export const DATABASE = {
  HOST: envAlias.HOST_NAME,
  DBNAME: envAlias.DBNAME,
  USER: envAlias.USER_NAME,
  PASSWORD: envAlias.PASSWORD,
};

export const JWT = {
  JWT_USER_SECRET: envAlias.JWTSECRET,
  JWT_ADMIN_SECRET: envAlias.JWTADMINSECRET,
};

export const USER = {
  INVALID_OTP: 'Invalid OTP',
  INVALID_EMAIL: 'Invalid email',
  INVALID_COUNTRY_CODE: 'Invalid country code',
  INVALID_PHONE_NUMBER: 'Invalid phone number',
  INVALID_METHOD: 'Invalid method',
  INVALID_SERVICE: 'Invalid service',
  ALREADY_EXIST: 'User already registered',
  NOT_FOUND: 'User not found',
  FAILED_TO_SEND_OTP: 'OTP not sent',
  OTP_SENT_SUCCESS: 'OTP sent successfully',
  INCORRECT_OTP: 'Incorrect OTP',
  OTP_EXPIRED: 'OTP expired',
  OTP_NOT_VERIFIED: 'OTP not verified',
  ERROR_IN_PERFORMING_OPERATION: 'Error in performing operation',
  OTP_VERIFY_SUCCESS: 'OTP verified successfully',
  INVALID_PASSWORD: 'Invalid password',
  INVALID_FULL_NAME: 'Invalid fullname',
  EMAIL_NOT_VERIFIED: 'User email is not verified',
  PHONE_NOT_VERFIED: 'User phone is not verified',
  REGISTRATION_SUCCESS: 'User registered successfully',
  PASSWORD_ALREADY_IN_USE: 'Password already in use',
  PASSWORD_UPDATED_SUCCESS: 'Your password is updated successfully',
  FAILER_TO_UPDATE_PASSWORD: 'Failed to update password',
  INVALID_CREDENTIAL: 'Invalid credentials',
  LOGIN_SUCCESS: 'Login successfully',
  PASSWORD_CANNOT_BE_SAME: 'Old password and new password cannot be same',
  INCORRECT_OLD_PASSWORD: 'Incorrect old password',
  RECORD_FOUND: 'Record found successfully',
  PROFILE_PIC_UPLOAD_SUCCESS: 'Uploaded successfully',
  USER_DELETED: 'Invalid request',
  USER_SUSPENDED:
    'Your account has been suspended by admin. Please contact support team',
};

export const PROPERTY = {
  INVALID_PROPERTY_ID: 'Invalid property Id',
  ALREADY_WISHLISTED: 'This property has already been wishlisted',
  ALREADY_ENQUIRY: 'You have already submitted an enquiry for this property',
  ENQUIRY_SUBMITTED: 'Submitted successfully',
  EXCLUSIVE_REQUEST: 'You have already made a request for exclusive member',
  EXCLUSIVE_REQUEST_SUBMITTED: 'Request sent successfully',
};

export const VALIDATION = {
  PROPERTY: {
    EMPTY_PROPERTY_ID: 'Property Id is required',
    EMPTY_ISWISHLIST: 'Is Wishlist is required',
    WISHLIST_DATA_TYPE: 'Is Wishlist should be of boolean data type',
    EMPTY_DESCRIPTION: 'Description is required',
  },
};

export const NOTIFICATION = {
  EMAIL: {
    VERIFICATION: {
      SUBJECT: 'Verify Your Email - Welcome to Triskel Cottage Properties',
      BODY: '{otp}',
      TEMPLATE: 'emailVerification',
    },
    RESET_PASSWORD: {
      SUBJECT: 'Reset Your Password - Triskel Cottage Properties',
      BODY: '{otp}',
      TEMPLATE: 'resetPassword',
    },
  },
};
