import {
    DataTypes,
    Model,
    InferAttributes,
    InferCreationAttributes,
    CreationOptional,
} from "sequelize";

import {sequelize} from "@models/index.js";

export class ConversationModel extends Model<InferAttributes<ConversationModel>, InferCreationAttributes<ConversationModel>> {
    declare readonly id: CreationOptional<string>;
    declare isGroup: CreationOptional<boolean>;
    declare title: CreationOptional<string>;

    declare createdAt: CreationOptional<Date>;
}

ConversationModel.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            allowNull: false,
            primaryKey: true,
        },
        isGroup: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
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
        }
    },
    {
        sequelize,
        tableName: "conversations",
        timestamps: true,
        updatedAt: false
    }
)