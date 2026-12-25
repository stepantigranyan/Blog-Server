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

export class ChatMembersModel extends Model<
    InferAttributes<ChatMembersModel>,
    InferCreationAttributes<ChatMembersModel>
> {
    declare id: CreationOptional<string>;

    declare userId: ForeignKey<UserModel["id"]>;
    declare chatId: ForeignKey<ChatModel["id"]>;
}

ChatMembersModel.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            allowNull: false,
            primaryKey: true,
        },
        userId: {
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
    },
    {
        sequelize,
        tableName: "chatMembers",
        timestamps: false,
        indexes: [
            {
                unique: true,
                fields: ["chatId", "userId"],
            },
        ],
    }
);