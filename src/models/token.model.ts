import { DataTypes, Model, Optional } from "sequelize";
import sequelize from '@config/db/index.js';

export interface TokenAttributes {
    id: string;
    refreshToken: string;
    userId: string;

    expiresIn: Date;

    createdAt?: string;
    updatedAt?: string;
}

export interface TokenCreationAttributes extends Optional<TokenAttributes, 'id' | 'userId'> {}

export class TokenModel extends Model<TokenAttributes, TokenCreationAttributes> implements TokenAttributes {
    declare readonly id: string;
    declare refreshToken: string;
    declare readonly userId: string;

    declare expiresIn: Date;

    declare readonly createdAt: string;
    declare readonly updatedAt: string;
}

TokenModel.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        refreshToken: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        userId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        expiresIn: {
            type: DataTypes.DATE,
            allowNull: false,
        }
    },
    {
        sequelize,
        tableName: "tokens",
        timestamps: true,
    }
)