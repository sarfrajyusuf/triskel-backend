import { body, query } from 'express-validator';
import {
  USER,
  REGEX,
  CONSTANT,
  VALIDATION,
  PROPERTY,
} from '../../constant/response';
import { OTP_METHOD, OTP_SERVICE } from '../../constant/enums';

const wishlist = [
  body('propertyId')
    .notEmpty()
    .withMessage(VALIDATION.PROPERTY.EMPTY_PROPERTY_ID),
  body('isWishlist')
    .isBoolean()
    .withMessage(VALIDATION.PROPERTY.WISHLIST_DATA_TYPE)
    .notEmpty()
    .withMessage(VALIDATION.PROPERTY.EMPTY_ISWISHLIST),
];

const enquiry = [
  body('propertyId')
    .notEmpty()
    .withMessage(VALIDATION.PROPERTY.EMPTY_PROPERTY_ID),
  body('fullName').notEmpty().withMessage(USER.INVALID_FULL_NAME),
  body('countryCode').notEmpty().withMessage(USER.INVALID_COUNTRY_CODE),
  body('phoneNumber')
    .notEmpty()
    .withMessage(USER.INVALID_PHONE_NUMBER)
    .trim()
    .bail()
    .matches(REGEX.PHONENUMBER_REGEX)
    .withMessage(USER.INVALID_PHONE_NUMBER),
  body('email')
    .toLowerCase()
    .notEmpty()
    .withMessage(USER.INVALID_EMAIL)
    .trim()
    .bail()
    .isEmail()
    .withMessage(USER.INVALID_EMAIL),
  body('description')
    .notEmpty()
    .withMessage(VALIDATION.PROPERTY.EMPTY_DESCRIPTION),
];

const getProperty = [
  query('id').notEmpty().withMessage(VALIDATION.PROPERTY.EMPTY_PROPERTY_ID),
];

const makeExclusiveRequest = [
  body('fullName').notEmpty().withMessage(USER.INVALID_FULL_NAME),
  body('email')
    .toLowerCase()
    .notEmpty()
    .withMessage(USER.INVALID_EMAIL)
    .trim()
    .bail()
    .isEmail()
    .withMessage(USER.INVALID_EMAIL),
  body('description')
    .notEmpty()
    .withMessage(VALIDATION.PROPERTY.EMPTY_DESCRIPTION),
];

export { wishlist, enquiry, getProperty, makeExclusiveRequest };
