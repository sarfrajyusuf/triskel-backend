import {
  sequelize,
  DataTypes,
  QueryTypes,
  Model,
  InferAttributes,
  Transaction,
  InferCreationAttributes,
  CreationOptional,
  WhereOptions,
  Op,
  fn,
  col,
  Includeable,
} from '../helpers/sqlize.helper';
import * as ModelsInterfaces from '../interfaces/models.interfaces';
import { TABLES } from '../constant/response';
import { USER_STATUS, ACCOUNT_TYPE } from '../constant/enums';

class User extends Model<
  InferAttributes<ModelsInterfaces.Users>,
  InferCreationAttributes<
    ModelsInterfaces.Users,
    {
      omit:
        | 'id'
        | 'userId'
        | 'profilePic'
        | 'isEmailVerified'
        | 'isPhoneVerified'
        | 'accountType'
        | 'status'
        | 'isDeleted'
        | 'viewExclusiveProperty'
        | 'createdAt'
        | 'updatedAt';
    }
  >
> {
  declare id: CreationOptional<number>;
  declare userId: string;
  declare fullName: string;
  declare email: string;
  declare password: string;
  declare profilePic: string;
  declare countryCode: string;
  declare phoneNumber: string;
  declare isEmailVerified: boolean;
  declare isPhoneVerified: boolean;
  declare accountType: string;
  declare status: string;
  declare isDeleted: boolean;
  declare viewExclusiveProperty: boolean;
  declare createdAt: Date;
  declare updatedAt: Date;
}

User.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      unique: true,
    },
    userId: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    fullName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    profilePic: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    countryCode: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    phoneNumber: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    isEmailVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    isPhoneVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    viewExclusiveProperty: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    isDeleted: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
    accountType: {
      type: DataTypes.ENUM({
        values: [ACCOUNT_TYPE.NORMAL, ACCOUNT_TYPE.EXCLUSIVE],
      }),
      defaultValue: ACCOUNT_TYPE.NORMAL,
    },
    status: {
      type: DataTypes.ENUM({
        values: [USER_STATUS.ACTIVE, USER_STATUS.INACTIVE],
      }),
      defaultValue: USER_STATUS.ACTIVE,
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    tableName: TABLES.USER,
    sequelize,
  }
);

export {
  User,
  sequelize,
  Transaction,
  QueryTypes,
  WhereOptions,
  Op,
  fn,
  col,
  Includeable,
};
