import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "@config/db/index.js";

export interface UserAttributes {
  id: string;

  email: string;
  username: string;
  password: string;

  firstName: string;
  lastName: string;

  createdAt?: string;
  updatedAt?: string;
}

export interface UserCreationAttributes extends Optional<
  UserAttributes,
  "id" | "createdAt" | "updatedAt"
> {}

export class UserModel
  extends Model<UserAttributes, UserCreationAttributes>
  implements UserAttributes
{
  declare readonly id: string;

  declare email: string;
  declare username: string;
  declare password: string;

  declare firstName: string;
  declare lastName: string;

  declare readonly createdAt: string;
  declare readonly updatedAt: string;
}

UserModel.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
        unique: true,
    },
      firstName: {
        type: DataTypes.STRING,
          allowNull: false,
      },
      lastName: {
        type: DataTypes.STRING,
          allowNull: false,
      },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "users",
    timestamps: true,
  },
);
