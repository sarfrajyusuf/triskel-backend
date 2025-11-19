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
import { ENQUIRY_STATUS } from '../constant/enums';

class Enquiry extends Model<
  InferAttributes<ModelsInterfaces.Enquiry>,
  InferCreationAttributes<
    ModelsInterfaces.Enquiry,
    {
      omit:
        | 'id'
        | 'status'
        | 'assignedTo'
        | 'isDeleted'
        | 'createdAt'
        | 'updatedAt';
    }
  >
> {
  declare id: CreationOptional<number>;
  declare userId: string;
  declare propertyId: string;
  declare fullName: string;
  declare countryCode: string;
  declare phoneNumber: string;
  declare email: string;
  declare description: Text;
  declare assignedTo: string;
  declare status: string;
  declare isDeleted: boolean;
  declare createdAt: Date;
  declare updatedAt: Date;
}

Enquiry.init(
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
    propertyId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    fullName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    countryCode: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    phoneNumber: {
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
        values: [ENQUIRY_STATUS.PENDING, ENQUIRY_STATUS.RESOLVED],
      }),
      defaultValue: ENQUIRY_STATUS.PENDING,
    },
    assignedTo: {
      type: DataTypes.UUID,
      allowNull: true,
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
    tableName: TABLES.ENQUIRY,
    sequelize,
  }
);

export default Enquiry;
