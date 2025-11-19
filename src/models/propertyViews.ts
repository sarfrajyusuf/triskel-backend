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

class PropertyViews extends Model<
  InferAttributes<ModelsInterfaces.PropertyViews>,
  InferCreationAttributes<
    ModelsInterfaces.PropertyViews,
    {
      omit: 'id' | 'viewCount' | 'createdAt' | 'updatedAt';
    }
  >
> {
  declare id: CreationOptional<number>;
  declare propertyId: string;
  declare userId: string;
  declare viewCount: number;
  declare createdAt: Date;
  declare updatedAt: Date;
}

PropertyViews.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    propertyId: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    userId: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    viewCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    tableName: TABLES.PROPERTY_VIEWS,
    sequelize,
  }
);

export default PropertyViews;
