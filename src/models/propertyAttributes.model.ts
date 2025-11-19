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
import { PROPERTY_ATTRIBUTE_TYPES } from '../constant/enums';

class PropertyAttributes extends Model<
  InferAttributes<ModelsInterfaces.PropertyAttributes>,
  InferCreationAttributes<
    ModelsInterfaces.PropertyAttributes,
    {
      omit: 'id' | 'isDeleted' | 'createdAt' | 'updatedAt';
    }
  >
> {
  declare id: CreationOptional<number>;
  declare attributeId: string;
  declare propertyId: string;
  declare name: string;
  declare value: string;
  declare iconUrl: string;
  declare type: string;
  declare isDeleted: boolean;
  declare createdAt: Date;
  declare updatedAt: Date;
}

PropertyAttributes.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    attributeId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    propertyId: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    value: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    iconUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    type: {
      type: DataTypes.ENUM({
        values: [
          PROPERTY_ATTRIBUTE_TYPES.FEATURES,
          PROPERTY_ATTRIBUTE_TYPES.AMENITIES,
          PROPERTY_ATTRIBUTE_TYPES.SPECIFICATIONS,
        ],
      }),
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
    tableName: TABLES.PROPERTY_ATTRIBUTES,
    sequelize,
  }
);

export default PropertyAttributes;
