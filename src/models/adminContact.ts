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

class AdminContact extends Model<
  InferAttributes<ModelsInterfaces.AdminContact>,
  InferCreationAttributes<
    ModelsInterfaces.AdminContact,
    {
      omit: 'id' | 'createdAt' | 'updatedAt';
    }
  >
> {
  declare id: CreationOptional<number>;
  declare adminId: string;
  declare twitterUrl: string;
  declare instagramUrl: string;
  declare linkedInUrl: string;
  declare countryCode: string;
  declare supportPhoneNumber: string;
  declare supportEmail: string;
  declare createdAt: Date;
  declare updatedAt: Date;
}

AdminContact.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      unique: true,
    },
    adminId: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    twitterUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    instagramUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    linkedInUrl: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    countryCode: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    supportPhoneNumber: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    supportEmail: {
      type: DataTypes.STRING,
      defaultValue: false,
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    tableName: TABLES.ADMIN_CONTACT,
    sequelize,
  }
);

export default AdminContact;
