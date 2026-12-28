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
    declare chatId: ForeignKey<ChatModel["id"]>;
    declare senderId: ForeignKey<UserModel["id"]> | null;
    declare content: string;

    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

MessageModel.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
            allowNull: false,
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
        senderId: {
            type: DataTypes.UUID,
            allowNull: true,
            references: {
                model: "users",
                key: "id",
            },
            onDelete: "SET NULL",
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        updatedAt: {
            type: DataTypes.DATE,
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
    },
);
