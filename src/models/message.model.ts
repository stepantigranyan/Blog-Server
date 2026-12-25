import {
    DataTypes,
    Model,
    InferAttributes,
    InferCreationAttributes,
    CreationOptional,
    ForeignKey,
} from "sequelize";

import sequelize from "@config/db/index.js";
import { UserModel } from "@models/user.model.js";
import { ChatModel } from "@models/chat.model.js";

export class MessageModel extends Model<
    InferAttributes<MessageModel>,
    InferCreationAttributes<MessageModel>
> {
    declare id: CreationOptional<string>;

    declare senderId: ForeignKey<UserModel["id"]>;
    declare chatId: ForeignKey<ChatModel["id"]>;

    declare content: string;

    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

MessageModel.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            allowNull: false,
            primaryKey: true,
        },
        senderId: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: "users",
                key: "id",
            },
            onDelete: "CASCADE",
        },
        chatId: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: "chats",
                key: "id",
            },
            onDelete: "CASCADE",
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
            allowNull: false,
        },
        updatedAt: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: "messages",
        timestamps: true,
        indexes: [
            {
                fields: ["chatId", "createdAt"],
            },
        ],
    }
);
