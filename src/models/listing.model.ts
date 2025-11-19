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
} from "../helpers/sqlize.helper";
import * as ModelsInterfaces from "../interfaces/models.interfaces";
import { TABLES } from "../constant/response";

class Listing extends Model<
  InferAttributes<ModelsInterfaces.Listing>,
  InferCreationAttributes<ModelsInterfaces.Listing>
> {
  declare id: CreationOptional<number>;
  declare title: string;
  declare description: string;
  declare price: number;
  declare images: string[]; // stored as JSON or TEXT depending on DB
  declare isSold: boolean;
  declare userId: number;
  declare categoryId: number;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}
Listing.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    images: {
      type: DataTypes.JSON, // or DataTypes.TEXT for comma-separated strings
      allowNull: false,
      defaultValue: [],
    },
    isSold: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    userId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    categoryId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: TABLES.LISTING,
    sequelize,
  }
);

export {
  Listing,
  sequelize,
  Transaction,
  QueryTypes,
  WhereOptions,
  Op,
  fn,
  col,
  Includeable,
};
