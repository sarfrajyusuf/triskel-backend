import {
  Sequelize,
  DataTypes,
  QueryTypes,
  Op,
  Model,
  Transaction,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
  WhereOptions,
  fn,
  col,
  Includeable,
} from 'sequelize';
import * as CM from '../constant/response';

const sequelize = new Sequelize(
  CM.DATABASE.DBNAME,
  CM.DATABASE.USER,
  CM.DATABASE.PASSWORD,
  {
    dialect: 'postgres',
    host: CM.DATABASE.HOST,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
    logging: false,
    define: {
      // underscored:true,
      timestamps: true,
      freezeTableName: true,
    },
    dialectOptions: {
      // useUTC: false, //for reading from database
      dateStrings: true,
      typeCast: true,
      multipleStatements: true,
    },
    timezone: '+05:30',
  }
);

sequelize.sync();

export {
  sequelize,
  DataTypes,
  QueryTypes,
  Op,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
  Transaction,
  WhereOptions,
  fn,
  col,
  Includeable,
};
