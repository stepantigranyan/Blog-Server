import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '@config/db/index.js';

export interface UserAttributes {
    id: string;

    name: string;
    email: string;
    password: string;

    createdAt?: string;
    updatedAt?: string;
}

export interface UserCreationAttributes extends Optional<
    UserAttributes,
    'id'
> {}

export class UserModel
    extends Model<UserAttributes, UserCreationAttributes>
    implements UserAttributes
{
    declare readonly id: string;

    declare name: string;
    declare email: string;
    declare password: string;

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
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        email: {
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
        tableName: 'users',
        timestamps: true,
    }
);
