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
import { EXCLUSIVE_REQUEST_STATUS } from '../constant/enums';

class ExclusiveRequests extends Model<
  InferAttributes<ModelsInterfaces.ExclusiveRequests>,
  InferCreationAttributes<
    ModelsInterfaces.ExclusiveRequests,
    {
      omit: 'id' | 'status' | 'isDeleted' | 'createdAt' | 'updatedAt';
    }
  >
> {
  declare id: CreationOptional<number>;
  declare userId: string;
  declare fullName: string;
  declare email: string;
  declare description: Text;
  declare status: string;
  declare isDeleted: boolean;
  declare createdAt: Date;
  declare updatedAt: Date;
}

ExclusiveRequests.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      unique: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    fullName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM({
        values: [
          EXCLUSIVE_REQUEST_STATUS.PENDING,
          EXCLUSIVE_REQUEST_STATUS.APPROVED,
          EXCLUSIVE_REQUEST_STATUS.REJECTED,
        ],
      }),
      defaultValue: EXCLUSIVE_REQUEST_STATUS.PENDING,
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
    tableName: TABLES.EXCLUSIVE_REQUESTS,
    sequelize,
  }
);

export default ExclusiveRequests;
