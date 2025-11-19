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

class Wishlisted extends Model<
  InferAttributes<ModelsInterfaces.Wishlisted>,
  InferCreationAttributes<
    ModelsInterfaces.Wishlisted,
    {
      omit: 'id' | 'userId' | 'createdAt' | 'updatedAt';
    }
  >
> {
  declare id: CreationOptional<number>;
  declare userId: string;
  declare propertyId: string;
  declare createdAt: Date;
  declare updatedAt: Date;
}

Wishlisted.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    propertyId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    tableName: TABLES.WISHLISTED,
    sequelize,
  }
);

export default Wishlisted;
