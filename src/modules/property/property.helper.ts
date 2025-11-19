import * as Model from '../../models';
import { WhereOptions, Transaction } from '../../models';
import * as PropertyInterface from './property.interface';
import {
  MEDIA_DOCUMENT_TYPE,
  PROPERTY_ATTRIBUTE_TYPES,
  ACCOUNT_TYPE,
} from '../../constant/enums';

class PropertyHelper {
  getPropertyRow = async (
    payload: WhereOptions<PropertyInterface.IFindPropertyRow>
  ) => {
    try {
      return await Model.Properties.findOne({
        where: payload,
        attributes: ['propertyId'],
        raw: true,
      });
    } catch (error) {
      console.log('ERROR IN GET PROPERTY::', error);
      throw error;
    }
  };

  getPublicPropertyDetails = async (
    payload: WhereOptions<PropertyInterface.IFindPropertyRow>
  ) => {
    try {
      console.log('payload:::', payload);
      return await Model.Properties.findOne({
        where: { ...payload, isDeleted: false, isArchive: false },
        attributes: [
          'propertyId',
          'title',
          'description',
          'type',
          'price',
          'bedrooms',
          'bathrooms',
          'city',
          'state',
          'country',
          'addressLine1',
          'addressLine2',
          'isExclusive',
          'lat',
          'long',
          'visitingHours',
          'isExclusive',
          'createdAt',
        ],
        include: [
          {
            model: Model.Media,
            as: 'media',
            where: {
              isDeleted: false,
              mediaType: MEDIA_DOCUMENT_TYPE.PROPERTY_MEDIA,
            },
            attributes: ['type', 'url'],
          },
          {
            model: Model.PropertyAttributes,
            as: 'attributes',
            where: {
              isDeleted: false,
            },
            attributes: ['attributeId', 'name', 'value', 'iconUrl', 'type'],
          },
        ],
      });
    } catch (error) {
      throw error;
    }
  };

  getPropertyDetails = async (
    payload: WhereOptions<PropertyInterface.IFindPropertyRow>,
    userId: string
  ) => {
    try {
      return await Model.Properties.findOne({
        where: { ...payload, isDeleted: false, isArchive: false },
        attributes: [
          'propertyId',
          'title',
          'description',
          'type',
          'price',
          'bedrooms',
          'bathrooms',
          'city',
          'state',
          'country',
          'addressLine1',
          'addressLine2',
          'isExclusive',
          'lat',
          'long',
          'visitingHours',
          'isExclusive',
          'createdAt',
        ],
        include: [
          {
            model: Model.Media,
            as: 'media',
            where: {
              isDeleted: false,
              mediaType: MEDIA_DOCUMENT_TYPE.PROPERTY_MEDIA,
            },
            attributes: ['type', 'url'],
          },
          {
            model: Model.Wishlisted,
            as: 'wishlisted',
            attributes: ['userId'],
            where: {
              userId: userId,
            },
            required: false,
          },
          {
            model: Model.Enquiry,
            as: 'enquiries',
            attributes: ['userId'],
            where: {
              userId: userId,
            },
            required: false,
          },
          {
            model: Model.PropertyAttributes,
            as: 'attributes',
            where: {
              isDeleted: false,
            },
            attributes: ['attributeId', 'name', 'value', 'iconUrl', 'type'],
          },
        ],
      });
    } catch (error) {
      throw error;
    }
  };

  getPublicProperties = async (
    search: WhereOptions<PropertyInterface.IFindProperties>,
    attributes: any,
    limit: number,
    offset: number,
    featureSearch?: Array<string>
  ) => {
    try {
      let includeOptions: Model.Includeable[] = [
        {
          model: Model.Media,
          as: 'media',
          where: Model.sequelize.literal(
            `"Properties"."isExclusive" = false AND "media"."isDeleted" = false AND "media"."mediaType" = '${MEDIA_DOCUMENT_TYPE.PROPERTY_MEDIA}'`
          ),
          attributes: ['type', 'url'],
          required: false,
        },
      ];

      if (featureSearch?.length) {
        includeOptions.push({
          model: Model.PropertyAttributes,
          as: 'attributes',
          where: {
            isDeleted: false,
            type: PROPERTY_ATTRIBUTE_TYPES.FEATURES,
            name: {
              [Model.Op.in]: featureSearch.map((feature) =>
                feature.toUpperCase()
              ),
            },
            value: 'Yes',
          },
          attributes: [],
          required: true,
        });
      }

      return await Model.Properties.findAndCountAll({
        where: { ...search, isArchive: false, isDeleted: false },
        attributes: attributes,
        include: includeOptions,
        order: [['updatedAt', 'DESC']],
        limit: limit,
        offset: offset,
        distinct: true,
      });
    } catch (error) {
      throw error;
    }
  };

  getProperties = async (
    payload: WhereOptions<PropertyInterface.IFindProperties>,
    userRow: any,
    limit: number,
    offset: number,
    featureSearch?: Array<string>
  ) => {
    try {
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

      let attributes: any = [
        'propertyId',
        'title',
        'isExclusive',
        'type',
        'createdAt',
        'updatedAt',
      ];

      let mediaWhereCondition: any = {
        isDeleted: false,
        mediaType: MEDIA_DOCUMENT_TYPE.PROPERTY_MEDIA,
      };

      if (userRow.accountType === ACCOUNT_TYPE.NORMAL) {
        attributes = [
          ...attributes,
          ...excludeColumns.map((col) => [
            Model.sequelize.literal(
              `CASE WHEN "isExclusive" = true THEN NULL ELSE "${col}" END`
            ),
            col,
          ]),
        ];

        mediaWhereCondition = Model.sequelize.literal(
          `"Properties"."isExclusive" = false AND "media"."isDeleted" = false AND "media"."mediaType" = '${MEDIA_DOCUMENT_TYPE.PROPERTY_MEDIA}'`
        );
      } else attributes = [...attributes, ...excludeColumns];

      let includeOptions: Model.Includeable[] = [
        {
          model: Model.Media,
          as: 'media',
          where: mediaWhereCondition,
          attributes: ['type', 'url'],
          required: false,
        },
        {
          model: Model.Wishlisted,
          as: 'wishlisted',
          attributes: ['userId'],
          where: {
            userId: userRow.userId,
          },
          required: false,
        },
      ];

      if (featureSearch?.length) {
        includeOptions.push({
          model: Model.PropertyAttributes,
          as: 'attributes',
          where: {
            isDeleted: false,
            type: PROPERTY_ATTRIBUTE_TYPES.FEATURES,
            name: {
              [Model.Op.in]: featureSearch.map((feature) =>
                feature.toUpperCase()
              ),
            },
            value: 'Yes',
          },
          attributes: [],
          required: true,
        });
      }

      return await Model.Properties.findAndCountAll({
        where: { ...payload, isDeleted: false, isArchive: false },
        attributes,
        include: includeOptions,
        order: [['updatedAt', 'DESC']],
        limit: limit,
        offset: offset,
        distinct: true,
      });
    } catch (error) {
      throw error;
    }
  };

  addProperty = async (
    payload: PropertyInterface.IProperty,
    initTransaciton?: Transaction
  ) => {
    try {
      return await Model.Properties.create(payload, {
        transaction: initTransaciton,
      });
    } catch (error) {
      throw error;
    }
  };

  addMedia = async (
    payload: PropertyInterface.IMedia,
    initTransaciton?: Transaction
  ) => {
    try {
      return await Model.Media.create(payload, {
        transaction: initTransaciton,
      });
    } catch (error) {
      throw error;
    }
  };

  getWishlistedProperty = async (
    payload: WhereOptions<PropertyInterface.IFindWishlistedPropertyRow>
  ) => {
    try {
      return await Model.Wishlisted.findOne({
        where: payload,
        attributes: ['propertyId'],
        raw: true,
      });
    } catch (error) {
      throw error;
    }
  };

  makeWishlist = async (payload: PropertyInterface.IWishlist) => {
    try {
      return await Model.Wishlisted.create(payload);
    } catch (error) {
      throw error;
    }
  };

  removeWishlist = async (
    search: WhereOptions<PropertyInterface.IWishlistSearch>
  ) => {
    try {
      return await Model.Wishlisted.destroy({
        where: search,
      });
    } catch (error) {
      throw error;
    }
  };

  // getWishlitedProperties = async (
  //   payload: WhereOptions<PropertyInterface.IFindWishlistedProperties>,
  //   userRow: any,
  //   limit: number,
  //   offset: number
  // ) => {
  //   try {
  //     const excludeColumns = [
  //       'price',
  //       'bedrooms',
  //       'bathrooms',
  //       'city',
  //       'state',
  //       'country',
  //       'addressLine1',
  //       'addressLine2',
  //     ];

  //     let attributes: any = [
  //       'propertyId',
  //       'title',
  //       'isExclusive',
  //       'type',
  //       'createdAt',
  //       'updatedAt',
  //     ];

  //     let mediaWhereCondition: any = {
  //       isDeleted: false,
  //       mediaType: MEDIA_DOCUMENT_TYPE.PROPERTY_MEDIA,
  //     };

  //     if (userRow.accountType === ACCOUNT_TYPE.NORMAL) {
  //       attributes = [
  //         ...attributes,
  //         ...excludeColumns.map((col) => [
  //           Model.sequelize.literal(
  //             `CASE WHEN "isExclusive" = true THEN NULL ELSE "${col}" END`
  //           ),
  //           col,
  //         ]),
  //       ];

  //       // mediaWhereCondition = Model.sequelize.literal(
  //       //   `"media"."isDeleted" = false AND "media"."mediaType" = '${MEDIA_DOCUMENT_TYPE.PROPERTY_MEDIA}'`
  //       // );
  //     } else attributes = [...attributes, ...excludeColumns];

  //     return await Model.Wishlisted.findAndCountAll({
  //       where: payload,
  //       include: [
  //         {
  //           model: Model.Properties,
  //           as: 'property',
  //           where: {
  //             isDeleted: false,
  //             isArchive: false,
  //           },
  //           attributes,
  //           include: [
  //             {
  //               model: Model.Media,
  //               as: 'media',
  //               where: mediaWhereCondition,
  //               attributes: ['type', 'url'],
  //             },
  //             {
  //               model: Model.PropertyAttributes,
  //               as: 'attributes',
  //               where: {
  //                 isDeleted: false,
  //               },
  //               attributes: ['attributeId', 'name', 'value', 'iconUrl', 'type'],
  //             },
  //           ],
  //           required: true,
  //         },
  //       ],
  //       order: [['updatedAt', 'DESC']],
  //       limit: limit,
  //       offset: offset,
  //       distinct: true,
  //     });
  //   } catch (error) {
  //     console.log('ERROR:::', error);
  //     throw error;
  //   }
  // };

  getWishlitedProperties = async (
    payload: WhereOptions<PropertyInterface.IFindWishlistedProperties>,
    userRow: any,
    limit: number,
    offset: number
  ) => {
    try {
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

      let attributes: any = [
        'propertyId',
        'title',
        'isExclusive',
        'type',
        'createdAt',
        'updatedAt',
      ];

      if (userRow.accountType === ACCOUNT_TYPE.NORMAL) {
        attributes = [
          ...attributes,
          ...excludeColumns.map((col) => [
            Model.sequelize.literal(
              `CASE WHEN "isExclusive" = true THEN NULL ELSE "${col}" END`
            ),
            col,
          ]),
        ];
      } else {
        attributes = [...attributes, ...excludeColumns];
      }

      return await Model.Wishlisted.findAndCountAll({
        where: payload,
        include: [
          {
            model: Model.Properties,
            as: 'property',
            where: {
              isDeleted: false,
              isArchive: false,
            },
            attributes,
            include: [
              // Conditionally include media based on isExclusive and accountType
              ...(userRow.accountType === ACCOUNT_TYPE.EXCLUSIVE
                ? [
                    {
                      model: Model.Media,
                      as: 'media',
                      where: {
                        isDeleted: false,
                        mediaType: MEDIA_DOCUMENT_TYPE.PROPERTY_MEDIA,
                      },
                      attributes: ['type', 'url'],
                    },
                  ]
                : [
                    {
                      model: Model.Media,
                      as: 'media',
                      required: false,
                      attributes: ['type', 'url'],
                      where: {
                        isDeleted: false,
                        mediaType: MEDIA_DOCUMENT_TYPE.PROPERTY_MEDIA,
                      },
                      include: [
                        {
                          model: Model.Properties,
                          as: 'property',
                          required: true,
                          where: {
                            isExclusive: false, // Only include media if isExclusive is false
                          },
                          attributes: [],
                        },
                      ],
                    },
                  ]),
              {
                model: Model.PropertyAttributes,
                as: 'attributes',
                where: {
                  isDeleted: false,
                },
                attributes: ['attributeId', 'name', 'value', 'iconUrl', 'type'],
              },
            ],
            required: true,
          },
        ],
        order: [['updatedAt', 'DESC']],
        limit: limit,
        offset: offset,
        distinct: true,
      });
    } catch (error) {
      console.log('ERROR:::', error);
      throw error;
    }
  };

  getEnquiryRow = async (
    payload: WhereOptions<PropertyInterface.IFindEnquiryRow>
  ) => {
    try {
      return await Model.Enquiry.findOne({
        where: payload,
        raw: true,
      });
    } catch (error) {
      throw error;
    }
  };

  enquiry = async (payload: PropertyInterface.IEnquiry) => {
    try {
      return await Model.Enquiry.create(payload);
    } catch (error) {
      throw error;
    }
  };

  getEnquirires = async (
    payload: WhereOptions<PropertyInterface.IFindEnquiry>,
    limit: number,
    offset: number
  ) => {
    try {
      return await Model.Enquiry.findAndCountAll({
        where: payload,
        attributes: [
          'propertyId',
          'fullName',
          'countryCode',
          'phoneNumber',
          'email',
          'description',
          'status',
          'createdAt',
        ],
        order: [['updatedAt', 'DESC']],
        limit: limit,
        offset: offset,
      });
    } catch (error) {
      throw error;
    }
  };

  filterPayload = (payload: PropertyInterface.IFilterPayload) => {
    let search = {};
    if (payload?.searchBy)
      search = {
        ...search,
        [Model.Op.or]: [
          { city: { [Model.Op.iLike]: `%${payload.searchBy}%` } },
          { state: { [Model.Op.iLike]: `%${payload.searchBy}%` } },
          { country: { [Model.Op.iLike]: `%${payload.searchBy}%` } },
        ],
      };

    if (payload?.types?.length)
      search = {
        ...search,
        type: {
          [Model.Op.in]: payload?.types.map((type) => type.toUpperCase()),
        },
      };

    if (payload?.type?.length)
      search = {
        ...search,
        type: {
          [Model.Op.in]: payload?.type.map((type) => type.toUpperCase()),
        },
      };

    if (payload?.bedrooms?.length) {
      let bedroomWhereCondition: any = {
        [Model.Op.or]: [],
      };

      let exactValues: number[] = [];
      let minValue: number | null = null;

      payload?.bedrooms.forEach((val: any) => {
        if (Number(val) === 5) {
          minValue = Number(val);
        } else {
          exactValues.push(Number(val));
        }
      });

      if (exactValues.length > 0) {
        bedroomWhereCondition[Model.Op.or].push({
          bedrooms: { [Model.Op.in]: exactValues },
        });
      }

      if (minValue !== null) {
        bedroomWhereCondition[Model.Op.or].push({
          bedrooms: { [Model.Op.gte]: minValue },
        });
      }

      search = {
        ...search,
        ...bedroomWhereCondition,
      };
    }

    if (payload?.bathrooms?.length) {
      let bathroomWhereCondition: any = {
        [Model.Op.or]: [],
      };

      let exactValues: number[] = [];
      let minValue: number | null = null;

      // Process filter values
      payload?.bathrooms.forEach((val: any) => {
        if (Number(val) === 5) {
          minValue = Number(val);
        } else {
          exactValues.push(Number(val));
        }
      });

      if (exactValues.length > 0) {
        bathroomWhereCondition[Model.Op.or].push({
          bathrooms: { [Model.Op.in]: exactValues },
        });
      }

      if (minValue !== null) {
        bathroomWhereCondition[Model.Op.or].push({
          bathrooms: { [Model.Op.gte]: minValue },
        });
      }
      search = {
        ...search,
        ...bathroomWhereCondition,
      };
    }

    if (payload?.minPrice && payload?.maxPrice) {
      let minPrice = String(payload?.minPrice).includes('$')
        ? Number(String(payload?.minPrice).replace(/\$/g, ''))
        : payload?.minPrice;
      let maxPrice = String(payload?.maxPrice).includes('$')
        ? Number(String(payload?.maxPrice).replace(/\$/g, ''))
        : payload?.maxPrice;

      search = {
        ...search,
        [Model.Op.and]: [
          {
            price: {
              [Model.Op.gte]: Number(minPrice),
            },
          },
          {
            price: {
              [Model.Op.lte]: Number(maxPrice),
            },
          },
        ],
      };
    }
    if (payload?.propertyId)
      search = {
        ...search,
        propertyId: {
          [Model.Op.ne]: payload.propertyId,
        },
      };

    return search;
  };

  getPropertyFeatures = async (
    payload: WhereOptions<PropertyInterface.IPropertyFeaturePayload>
  ) => {
    try {
      return await Model.PropertyAttributesMaster.findAll({
        where: payload,
        attributes: ['id', 'name', 'iconUrl', 'type'],
        raw: true,
      });
    } catch (error) {
      throw error;
    }
  };

  getExclusiveRequest = async (
    payload: WhereOptions<PropertyInterface.IFindExclusiveRequestRow>
  ) => {
    try {
      return await Model.ExclusiveRequests.findOne({
        where: payload,
        attributes: ['userId', 'fullName', 'email', 'description'],
        raw: true,
      });
    } catch (error) {
      console.log('ERROR IN GET EXCLUSIVE REQUEST::', error);
      throw error;
    }
  };

  exclsuiveRequest = async (payload: PropertyInterface.IExclusiveRequest) => {
    try {
      return await Model.ExclusiveRequests.create(payload);
    } catch (error) {
      throw error;
    }
  };

  getViewPropertyCount = async (
    payload: WhereOptions<PropertyInterface.IFindViewPropertyCount>
  ) => {
    try {
      return await Model.PropertyViews.findOne({
        where: payload,
      });
    } catch (error) {
      throw error;
    }
  };

  saveViewPropertyCount = async (
    payload: PropertyInterface.ISaveViewPropertyCount
  ) => {
    try {
      return await Model.PropertyViews.create(payload);
    } catch (error) {
      throw error;
    }
  };
}

export default new PropertyHelper();
