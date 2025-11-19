import { body } from 'express-validator';
import { USER, REGEX, CONSTANT } from '../../constant/response';
import { OTP_METHOD, OTP_SERVICE } from '../../constant/enums';

const registration = [
  body('fullName').notEmpty().withMessage(USER.INVALID_FULL_NAME),
  body('email')
    .notEmpty()
    .withMessage(USER.INVALID_EMAIL)
    .trim()
    .bail()
    .isEmail()
    .withMessage(USER.INVALID_EMAIL),
  body('password')
    .notEmpty()
    .withMessage(USER.INVALID_PASSWORD)
    .trim()
    .bail()
    .matches(REGEX.PASSWORD)
    .withMessage(USER.INVALID_PASSWORD),
  body('countryCode').notEmpty().withMessage(USER.INVALID_COUNTRY_CODE),
  body('phoneNumber')
    .notEmpty()
    .withMessage(USER.INVALID_PHONE_NUMBER)
    .trim()
    .bail()
    .matches(REGEX.PHONENUMBER_REGEX)
    .withMessage(USER.INVALID_PHONE_NUMBER),
];

const login = [
  body('email')
    .notEmpty()
    .withMessage(USER.INVALID_EMAIL)
    .trim()
    .toLowerCase()
    .bail()
    .isEmail()
    .withMessage(USER.INVALID_EMAIL),
  body('password')
    .notEmpty()
    .withMessage(USER.INVALID_PASSWORD)
    .trim()
    .bail()
    .matches(REGEX.PASSWORD)
    .withMessage(USER.INVALID_PASSWORD),
];

const sendOtp = [
  body('email')
    .if((value, { req }) => req.body.method === OTP_METHOD.EMAIL)
    .toLowerCase()
    .notEmpty()
    .withMessage(USER.INVALID_EMAIL)
    .trim()
    .bail()
    .isEmail()
    .withMessage(USER.INVALID_EMAIL),
  body('phoneNumber')
    .if((value, { req }) => req.body.method === OTP_METHOD.SMS)
    .notEmpty()
    .withMessage(USER.INVALID_PHONE_NUMBER)
    .trim()
    .bail()
    .matches(REGEX.PHONENUMBER_REGEX)
    .withMessage(USER.INVALID_PHONE_NUMBER),
  body('method')
    .notEmpty()
    .withMessage(USER.INVALID_METHOD)
    .trim()
    .toUpperCase()
    .isIn([OTP_METHOD.EMAIL, OTP_METHOD.SMS])
    .withMessage(USER.INVALID_METHOD),
  body('service')
    .notEmpty()
    .withMessage(USER.INVALID_SERVICE)
    .trim()
    .toUpperCase()
    .isIn([OTP_SERVICE.REGISTRATION, OTP_SERVICE.FORGOT_PASSWORD])
    .withMessage(USER.INVALID_SERVICE),
];

const verifyOtp = [
  body('email')
    .if((value, { req }) => req.body.method === OTP_METHOD.EMAIL)
    .toLowerCase()
    .notEmpty()
    .withMessage(USER.INVALID_EMAIL)
    .trim()
    .bail()
    .isEmail()
    .withMessage(USER.INVALID_EMAIL),
  body('phoneNumber')
    .if((value, { req }) => req.body.method === OTP_METHOD.SMS)
    .notEmpty()
    .withMessage(USER.INVALID_PHONE_NUMBER)
    .trim()
    .bail()
    .matches(REGEX.PHONENUMBER_REGEX)
    .withMessage(USER.INVALID_PHONE_NUMBER),
  body('otp')
    .notEmpty()
    .withMessage(USER.INVALID_OTP)
    .trim()
    .bail()
    .isLength({ max: CONSTANT.OTP.LENGTH, min: CONSTANT.OTP.LENGTH })
    .withMessage(USER.INVALID_OTP),
  body('method')
    .notEmpty()
    .withMessage(USER.INVALID_METHOD)
    .trim()
    .toUpperCase()
    .isIn([OTP_METHOD.EMAIL, OTP_METHOD.SMS])
    .withMessage(USER.INVALID_METHOD),
  body('service')
    .notEmpty()
    .withMessage(USER.INVALID_SERVICE)
    .trim()
    .toUpperCase()
    .isIn([OTP_SERVICE.REGISTRATION, OTP_SERVICE.FORGOT_PASSWORD])
    .withMessage(USER.INVALID_SERVICE),
];

const resetPassword = [
  body('email')
    .notEmpty()
    .withMessage(USER.INVALID_EMAIL)
    .trim()
    .toLowerCase()
    .bail()
    .isEmail()
    .withMessage(USER.INVALID_EMAIL),
  body('newPassword')
    .notEmpty()
    .withMessage(USER.INVALID_PASSWORD)
    .trim()
    .bail()
    .matches(REGEX.PASSWORD)
    .withMessage(USER.INVALID_PASSWORD),
];

const changePassword = [
  body('oldPassword')
    .notEmpty()
    .withMessage(USER.INVALID_PASSWORD)
    .trim()
    .bail()
    .matches(REGEX.PASSWORD)
    .withMessage(USER.INVALID_PASSWORD),
  body('newPassword')
    .notEmpty()
    .withMessage(USER.INVALID_PASSWORD)
    .trim()
    .bail()
    .matches(REGEX.PASSWORD)
    .withMessage(USER.INVALID_PASSWORD),
];

export {
  registration,
  login,
  sendOtp,
  verifyOtp,
  resetPassword,
  changePassword,
};
