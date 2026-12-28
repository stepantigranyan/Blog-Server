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

export class ChatMemberModel extends Model<
    InferAttributes<ChatMemberModel>,
    InferCreationAttributes<ChatMemberModel>
> {
    declare id: CreationOptional<string>;
    declare userId: ForeignKey<UserModel["id"]>;
    declare chatId: ForeignKey<ChatModel["id"]>;
    declare lastReadMessageId: CreationOptional<ForeignKey<string> | null>;
}

ChatMemberModel.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
            allowNull: false,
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
        lastReadMessageId: {
            type: DataTypes.UUID,
            allowNull: true,
            references: {
                model: "messages",
                key: "id",
            },
            onDelete: "SET NULL",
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
            {
                fields: ["userId"],
            },
        ],
    },
);
