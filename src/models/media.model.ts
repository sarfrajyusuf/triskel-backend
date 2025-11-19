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
import { MEDIA_TYPE, MEDIA_DOCUMENT_TYPE } from '../constant/enums';
import Properties from './properties.model';

class Media extends Model<
  InferAttributes<ModelsInterfaces.Media>,
  InferCreationAttributes<
    ModelsInterfaces.Media,
    {
      omit: 'id' | 'mediaId' | 'isDeleted' | 'createdAt' | 'updatedAt';
    }
  >
> {
  declare id: CreationOptional<number>;
  declare mediaId: string;
  declare propertyId: string;
  declare type: string;
  declare mediaType: string;
  declare url: string;
  declare isDeleted: boolean;
  declare createdAt: Date;
  declare updatedAt: Date;
}

Media.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      unique: true,
    },
    mediaId: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    propertyId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM({
        values: [MEDIA_TYPE.IMAGE, MEDIA_TYPE.VIDEO],
      }),
    },
    mediaType: {
      type: DataTypes.ENUM({
        values: [
          MEDIA_DOCUMENT_TYPE.LEGAL_DOCUMENT,
          MEDIA_DOCUMENT_TYPE.PROPERTY_MEDIA,
          MEDIA_DOCUMENT_TYPE.IDENTIFICATION_DOCUMENT,
        ],
      }),
    },
    url: {
      type: DataTypes.STRING,
      allowNull: false,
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
    tableName: TABLES.MEDIA,
    sequelize,
  }
);

export default Media;
