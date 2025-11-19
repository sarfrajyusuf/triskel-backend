import {
  sequelize,
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
} from '../helpers/sqlize.helper';
import * as ModelsInterfaces from '../interfaces/models.interfaces';
import { TABLES } from '../constant/response';
import {
  USER_TYPE,
  PROPERTY_STATUS,
  PREFERRED_CONTACT_METHOD,
} from '../constant/enums';

class Properties extends Model<
  InferAttributes<ModelsInterfaces.Properties>,
  InferCreationAttributes<
    ModelsInterfaces.Properties,
    {
      omit:
        | 'id'
        | 'propertyId'
        | 'isExclusive'
        | 'isArchive'
        | 'isDeleted'
        | 'createdAt'
        | 'updatedAt';
    }
  >
> {
  declare id: CreationOptional<number>;
  declare propertyId: string;
  declare addedBy: string;
  declare userType: string;
  declare title: string;
  declare titleSlug: string;
  declare description: string;
  declare type: string;
  declare price: string;
  declare bedrooms: number;
  declare bathrooms: number;
  declare city: string;
  declare state: string;
  declare country: string;
  declare addressLine1: string;
  declare addressLine2: string;
  declare googleMapUrl: string;
  declare lat: number;
  declare long: number;
  declare sellerName: string;
  declare sellerEmail: string;
  declare contactNumber: string;
  declare preferredContactMethod: string;
  declare visitingHours: string;
  declare status: string;
  declare isExclusive: boolean;
  declare isArchive: boolean;
  declare isDeleted: boolean;
  declare createdAt: Date;
  declare updatedAt: Date;
}

Properties.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      unique: true,
    },
    propertyId: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    addedBy: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    userType: {
      type: DataTypes.ENUM({
        values: [USER_TYPE.USER, USER_TYPE.ADMIN],
      }),
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    titleSlug: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    bedrooms: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    bathrooms: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    state: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    country: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    addressLine1: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    addressLine2: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lat: {
      type: DataTypes.DOUBLE,
      allowNull: false,
    },
    long: {
      type: DataTypes.DOUBLE,
      allowNull: false,
    },
    googleMapUrl: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    sellerName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    sellerEmail: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    contactNumber: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    preferredContactMethod: {
      type: DataTypes.ENUM({
        values: [
          PREFERRED_CONTACT_METHOD.EMAIL,
          PREFERRED_CONTACT_METHOD.PHONE,
        ],
      }),
    },
    visitingHours: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM({
        values: [
          PROPERTY_STATUS.PENDING,
          PROPERTY_STATUS.REJECTED,
          PROPERTY_STATUS.PUBLISHED,
        ],
      }),
      defaultValue: PROPERTY_STATUS.PENDING,
    },
    isExclusive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    isArchive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    isDeleted: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    tableName: TABLES.PROPERTIES,
    sequelize,
  }
);

export default Properties;
