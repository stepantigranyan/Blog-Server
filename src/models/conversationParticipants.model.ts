import {
    DataTypes,
    Model,
    InferAttributes,
    InferCreationAttributes,
    CreationOptional, ForeignKey,
} from "sequelize";

import { sequelize } from "@models/index.js";
import { UserModel } from "@models/user.model.js";
import { ConversationModel } from '@models/coversation.model.js';

export class ConversationParticipantsModel extends Model<InferAttributes<ConversationParticipantsModel>, InferCreationAttributes<ConversationParticipantsModel>> {
    declare id: CreationOptional<string>;

    declare userId: ForeignKey<UserModel["id"]>;
    declare conversationId: ForeignKey<ConversationModel["id"]>;
}

ConversationParticipantsModel.init(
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
        },
        conversationId: {
            type: DataTypes.UUID,
            allowNull: false,
        }
    },
    {
        sequelize,
        tableName: "conversationParticipants",
        timestamps: false,
        indexes: [{
            unique: true,
            fields: ["conversationId", "userId"],
        }],
    }
);

