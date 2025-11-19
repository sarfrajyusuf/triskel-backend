import * as express from 'express';
import * as PropertyInterface from './property.interface';
import * as Helpers from '../../helpers';
import * as CM from '../../constant/response';
import PropertyHelper from './property.helper';
import {
  GenericError,
  GetCommonResponse,
} from '../../interfaces/responses.interface';
import {
  PROPERTY_ATTRIBUTE_TYPES,
  PROPERTY_STATUS,
  ACCOUNT_TYPE,
} from '../../constant/enums';
import * as Models from '../../models';
import userHelper from '../user/user.helper';
const setResponse = Helpers.ResponseHelper;

class PropertyMiddleware {
  getPublicProperties = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const payload: PropertyInterface.IGetPropertiesRequest = request.body;
      let propertiesResponse: GetCommonResponse;

      const limit = Number(payload.limit)
        ? Number(payload.limit)
        : Number(CM.PAGINATION.LIMIT_VALUE);
      const offset = Number(payload.offset)
        ? Number(payload.offset)
        : Number(CM.PAGINATION.OFFSET_VALUE);

      const excludeColumns = [
        'price',
        'bedrooms',
        'bathrooms',
        'city',
        'state',
        'country',
        'addressLine1',
        'addressLine2',
      ];

      let attributes = [
        'propertyId',
        'title',
        'isExclusive',
        'type',
        'createdAt',
        'updatedAt',
        ...excludeColumns.map((col) => [
          Models.sequelize.literal(
            `CASE WHEN "isExclusive" = true THEN NULL ELSE "${col}" END`
          ),
          col,
        ]),
      ];

      let search: any = {
        status: PROPERTY_STATUS.PUBLISHED,
      };

      search = {
        ...search,
        ...PropertyHelper.filterPayload(payload),
      };
      console.log('search:::', search);

      const properties = await PropertyHelper.getPublicProperties(
        search,
        attributes,
        limit,
        offset,
        payload?.features
      );
      if (properties && properties.count > 0) {
        propertiesResponse = {
          message: CM.SUCCESS,
          data: {
            data: properties.rows,
            totalRowCount: properties.count,
          },
        };
      } else {
        propertiesResponse = {
          message: CM.NO_RECORDS,
          data: {
            data: [],
            totalRowCount: 0,
          },
        };
      }
      request.body.result = propertiesResponse;
      next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  getProperties = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const payload = request.body;
      console.log('payload::', payload);
      let propertiesResponse: GetCommonResponse;

      const limit = Number(payload.limit)
        ? Number(payload.limit)
        : Number(CM.PAGINATION.LIMIT_VALUE);
      const offset = Number(payload.offset)
        ? Number(payload.offset)
        : Number(CM.PAGINATION.OFFSET_VALUE);

      let search: any = {
        status: PROPERTY_STATUS.PUBLISHED,
      };

      search = {
        ...search,
        ...PropertyHelper.filterPayload(payload),
      };

      console.log('SEARCH:::', search);

      const properties = await PropertyHelper.getProperties(
        search,
        payload.userRow,
        limit,
        offset,
        payload?.features
      );
      if (properties && properties.count > 0) {
        propertiesResponse = {
          message: CM.SUCCESS,
          data: {
            data: properties.rows,
            totalRowCount: properties.count,
          },
        };
      } else {
        propertiesResponse = {
          message: CM.NO_RECORDS,
          data: {
            data: [],
            totalRowCount: 0,
          },
        };
      }
      request.body.result = propertiesResponse;
      next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  getPublicPropertyDetails = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      const propertyId = request.query.id as string;
      let propertyResponse: GetCommonResponse;

      const propertyInfo = await PropertyHelper.getPublicPropertyDetails({
        propertyId,
        status: PROPERTY_STATUS.PUBLISHED,
      });
      if (propertyInfo) {
        propertyResponse = {
          message: CM.SUCCESS,
          data: {
            data: propertyInfo.isExclusive
              ? { title: propertyInfo.title }
              : propertyInfo,
          },
        };
      } else {
        propertyResponse = {
          message: CM.NO_RECORDS,
          data: {
            data: [],
            totalRowCount: 0,
          },
        };
      }
      request.body.result = propertyResponse;
      next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  getPropertyDetails = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      let userId = request.userInfo.userId;
      const propertyId = request.query.id as string;
      let userRow = request.body.userRow;
      console.log('propertyId::', propertyId, '----', request.body.userRow);
      let propertyResponse: GetCommonResponse;

      const propertyInfo = await PropertyHelper.getPropertyDetails(
        {
          propertyId,
          status: PROPERTY_STATUS.PUBLISHED,
          isDeleted: false,
        },
        userId
      );

      if (propertyInfo) {
        if (propertyInfo.isExclusive && !userRow.viewExclusiveProperty) {
          //update free exclusive property
          userHelper.updateUserRow(
            {
              userId: userRow.userId,
            },
            {
              viewExclusiveProperty: true,
            }
          );
        }

        //update property view count
        const existingCount = await PropertyHelper.getViewPropertyCount({
          propertyId,
          userId,
        });
        if (existingCount) existingCount.increment('viewCount');
        else
          await PropertyHelper.saveViewPropertyCount({
            propertyId,
            userId,
          });
        propertyResponse = {
          message: CM.SUCCESS,
          data: {
            data:
              propertyInfo.isExclusive &&
              userRow.accountType === ACCOUNT_TYPE.NORMAL &&
              userRow.viewExclusiveProperty
                ? { title: propertyInfo.title }
                : propertyInfo,
          },
        };
      } else {
        propertyResponse = {
          message: CM.NO_RECORDS,
          data: {
            data: [],
            totalRowCount: 0,
          },
        };
      }
      request.body.result = propertyResponse;
      next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  wishlist = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      let userId = request.userInfo.userId;
      const payload = request.body;

      //check valid property id
      const propertyInfo = await PropertyHelper.getPropertyRow({
        propertyId: payload.propertyId,
        status: PROPERTY_STATUS.PUBLISHED,
        isDeleted: false,
        isArchive: false,
      });
      if (!propertyInfo)
        throw {
          message: CM.PROPERTY.INVALID_PROPERTY_ID,
        };

      const wishlisted = await PropertyHelper.getWishlistedProperty({
        propertyId: payload.propertyId,
        userId,
      });
      if (!wishlisted && payload.isWishlist) {
        //make wishlist this property
        await PropertyHelper.makeWishlist({
          userId,
          propertyId: payload.propertyId,
        });
      } else if (wishlisted && !payload.isWishlist) {
        //remove wishlist property
        await PropertyHelper.removeWishlist({
          userId,
          propertyId: payload.propertyId,
        });
      } else if (wishlisted && payload.isWishlist) {
        throw {
          message: CM.PROPERTY.ALREADY_WISHLISTED,
        };
      } else {
        throw {
          message: CM.ERROR,
        };
      }

      request.body.result = {
        message: CM.SUCCESS,
        data: [],
      };
      next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  removeAllWishlited = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      let userId = request.userInfo.userId;
      let apiResponse: GetCommonResponse;

      await PropertyHelper.removeWishlist({
        userId,
      });
      apiResponse = {
        message: CM.SUCCESS,
        data: {
          data: [],
        },
      };
      request.body.result = apiResponse;
      next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  getWishlistedProperties = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      let userId = request.userInfo.userId;
      const payload = request.body;
      let propertiesResponse: GetCommonResponse;

      const limit = Number(payload.limit)
        ? Number(payload.limit)
        : Number(CM.PAGINATION.LIMIT_VALUE);
      const offset = Number(payload.offset)
        ? Number(payload.offset)
        : Number(CM.PAGINATION.OFFSET_VALUE);

      const properties = await PropertyHelper.getWishlitedProperties(
        {
          userId,
        },
        payload.userRow,
        limit,
        offset
      );
      if (properties && properties.count > 0) {
        propertiesResponse = {
          message: CM.SUCCESS,
          data: {
            data: properties.rows,
            totalRowCount: properties.count,
          },
        };
      } else {
        propertiesResponse = {
          message: CM.NO_RECORDS,
          data: {
            data: [],
            totalRowCount: 0,
          },
        };
      }
      request.body.result = propertiesResponse;
      next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  enquiry = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      let userId = request.userInfo.userId;
      const payload: PropertyInterface.IEnquiryRequestPayload = request.body;

      //check valid property id
      const propertyInfo = await PropertyHelper.getPropertyRow({
        propertyId: payload.propertyId,
        status: PROPERTY_STATUS.PUBLISHED,
        isDeleted: false,
      });
      if (!propertyInfo)
        throw {
          message: CM.PROPERTY.INVALID_PROPERTY_ID,
        };

      const enquiryInfo = await PropertyHelper.getEnquiryRow({
        propertyId: payload.propertyId,
        userId,
        isDeleted: false,
      });
      if (enquiryInfo)
        throw {
          message: CM.PROPERTY.ALREADY_ENQUIRY,
        };

      await PropertyHelper.enquiry({
        ...payload,
        userId,
      });

      request.body.result = {
        message: CM.PROPERTY.ENQUIRY_SUBMITTED,
        data: [],
      };
      next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  getFeatures = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      let apiResponse: GetCommonResponse;

      const features = await PropertyHelper.getPropertyFeatures({
        type: PROPERTY_ATTRIBUTE_TYPES.FEATURES,
        isDeleted: false,
      });
      if (features && features.length > 0) {
        apiResponse = {
          message: CM.SUCCESS,
          data: {
            data: features,
          },
        };
      } else {
        apiResponse = {
          message: CM.NO_RECORDS,
          data: {
            data: [],
            totalRowCount: 0,
          },
        };
      }
      request.body.result = apiResponse;
      next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  getEnquiries = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      let userId = request.userInfo.userId;
      const payload = request.body;
      let enquiriesResponse: GetCommonResponse;

      const limit = Number(payload.limit)
        ? Number(payload.limit)
        : Number(CM.PAGINATION.LIMIT_VALUE);
      const offset = Number(payload.offset)
        ? Number(payload.offset)
        : Number(CM.PAGINATION.OFFSET_VALUE);

      const enquiries = await PropertyHelper.getEnquirires(
        { userId, isDeleted: false },
        limit,
        offset
      );
      if (enquiries && enquiries.count > 0) {
        enquiriesResponse = {
          message: CM.SUCCESS,
          data: {
            data: enquiries.rows,
            totalRowCount: enquiries.count,
          },
        };
      } else {
        enquiriesResponse = {
          message: CM.NO_RECORDS,
          data: {
            data: [],
            totalRowCount: 0,
          },
        };
      }
      request.body.result = enquiriesResponse;
      next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };

  makeExclusiveRequest = async (
    request: express.Request,
    response: express.Response,
    next: express.NextFunction
  ) => {
    try {
      let userId = request.userInfo.userId;
      const payload: PropertyInterface.IExclusiveRequestPayload = request.body;

      const alreadyRequest = await PropertyHelper.getExclusiveRequest({
        userId,
        isDeleted: false,
      });
      if (alreadyRequest)
        throw {
          message: CM.PROPERTY.EXCLUSIVE_REQUEST,
        };

      await PropertyHelper.exclsuiveRequest({
        userId,
        ...payload,
      });

      request.body.result = {
        message: CM.PROPERTY.EXCLUSIVE_REQUEST_SUBMITTED,
        data: [],
      };
      next();
    } catch (error) {
      return setResponse.error400(response, {
        error: error as GenericError,
      });
    }
  };
}

export default new PropertyMiddleware();
