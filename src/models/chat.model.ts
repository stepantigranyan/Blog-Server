import {
    DataTypes,
    Model,
    InferAttributes,
    InferCreationAttributes,
    CreationOptional,
} from "sequelize";

import sequelize from "@config/db/index.js";

export class ChatModel extends Model<
    InferAttributes<ChatModel>,
    InferCreationAttributes<ChatModel>
> {
    declare id: CreationOptional<string>;
    declare isGroup: CreationOptional<boolean>;
    declare title: CreationOptional<string | null>;
    declare createdAt: CreationOptional<Date>;
}

ChatModel.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            allowNull: false,
            primaryKey: true,
        },
        isGroup: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            allowNull: false,
        },
        title: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: "chats",
        timestamps: true,
        updatedAt: false,
    }
);
