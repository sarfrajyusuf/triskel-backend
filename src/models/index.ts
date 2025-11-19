import {
  User,
  Transaction,
  sequelize,
  QueryTypes,
  WhereOptions,
  Includeable,
  Op,
} from './user.model';
import Otp from './otp.model';
import Properties from './properties.model';
import PropertyAttributes from './propertyAttributes.model';
import Media from './media.model';
import Wishlisted from './wishlisted.model';
import Enquiry from './enquiries.model';
import PropertyAttributesMaster from './propertyAttributesMaster.model';
import AdminContact from './adminContact';
import ExclusiveRequests from './exclusiveRequests';
import PropertyViews from './propertyViews';

Media.belongsTo(Properties, {
  as: 'property',
  foreignKey: 'propertyId',
});

PropertyAttributes.belongsTo(Properties, {
  as: 'property',
  foreignKey: 'propertyId',
});

Wishlisted.belongsTo(Properties, {
  as: 'property',
  foreignKey: 'propertyId',
});

Enquiry.belongsTo(Properties, {
  as: 'property',
  foreignKey: 'propertyId',
});

Wishlisted.belongsTo(Media, {
  as: 'media',
  foreignKey: 'propertyId',
});

Properties.hasMany(Media, {
  as: 'media',
  foreignKey: 'propertyId',
});

Properties.hasMany(Wishlisted, {
  as: 'wishlisted',
  foreignKey: 'propertyId',
});

Properties.hasMany(PropertyAttributes, {
  as: 'attributes',
  foreignKey: 'propertyId',
});

Properties.hasMany(Enquiry, {
  as: 'enquiries',
  foreignKey: 'propertyId',
});

export {
  sequelize,
  QueryTypes,
  User,
  Transaction,
  Otp,
  WhereOptions,
  Properties,
  Media,
  Wishlisted,
  Includeable,
  Enquiry,
  PropertyAttributes,
  Op,
  PropertyAttributesMaster,
  AdminContact,
  ExclusiveRequests,
  PropertyViews,
};
