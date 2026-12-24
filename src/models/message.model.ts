import {
    DataTypes,
    Model,
    InferAttributes,
    InferCreationAttributes,
    CreationOptional, ForeignKey,
} from "sequelize";

import {sequelize} from "@models/index.js";
import { UserModel } from "@models/user.model.js";
import { ConversationModel } from '@models/coversation.model.js';

export class MessageModel extends Model<InferAttributes<MessageModel>, InferCreationAttributes<MessageModel>> {
    declare readonly id: CreationOptional<string>;

    declare senderId: ForeignKey<UserModel["id"]>;
    declare conversationId: ForeignKey<ConversationModel["id"]>;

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
        },
        conversationId: {
            type: DataTypes.UUID,
            allowNull: false,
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
        }
    },
    {
        sequelize,
        tableName: "messages",
        timestamps: true,
    }
)