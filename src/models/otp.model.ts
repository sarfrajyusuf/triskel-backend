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
import { OTP_METHOD, OTP_SERVICE } from '../constant/enums';

class Otp extends Model<
  InferAttributes<ModelsInterfaces.Otp>,
  InferCreationAttributes<
    ModelsInterfaces.Otp,
    {
      omit: 'id' | 'userId' | 'createdAt' | 'updatedAt';
    }
  >
> {
  declare id: CreationOptional<number>;
  declare userId: string;
  declare otp: string;
  declare email: string;
  declare phoneNumber: string;
  declare method: string;
  declare service: string;
  declare status: boolean;
  declare createdAt: Date;
  declare updatedAt: Date;
}

Otp.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    otp: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    phoneNumber: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    method: {
      type: DataTypes.ENUM({
        values: [OTP_METHOD.EMAIL, OTP_METHOD.SMS],
      }),
      allowNull: false,
    },
    service: {
      type: DataTypes.ENUM({
        values: [OTP_SERVICE.REGISTRATION, OTP_SERVICE.FORGOT_PASSWORD],
      }),
      allowNull: false,
    },
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    tableName: TABLES.OTP,
    sequelize,
  }
);

export default Otp;
