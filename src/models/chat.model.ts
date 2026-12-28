import {
    DataTypes,
    Model,
    InferAttributes,
    InferCreationAttributes,
    CreationOptional,
    ForeignKey,
} from "sequelize";
import sequelize from "@config/db/index.js";

export class ChatModel extends Model<
    InferAttributes<ChatModel>,
    InferCreationAttributes<ChatModel>
> {
    declare id: CreationOptional<string>;
    declare title: CreationOptional<string | null>;
    declare type: CreationOptional<"DIRECT" | "GROUP">;
    declare directKey: CreationOptional<string | null>;
    declare lastMessageId: CreationOptional<ForeignKey<string> | null>;
    declare updatedAt: CreationOptional<Date>;
}

ChatModel.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
            allowNull: false,
        },
        title: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        type: {
            type: DataTypes.ENUM("DIRECT", "GROUP"),
            allowNull: false,
            defaultValue: "DIRECT",
        },
        directKey: {
            type: DataTypes.STRING,
            allowNull: true,
            unique: true,
        },
        lastMessageId: {
            type: DataTypes.UUID,
            allowNull: true,
            references: {
                model: "messages",
                key: "id",
            },
            onDelete: "SET NULL",
        },
        updatedAt: {
            type: DataTypes.DATE,
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: "chats",
        timestamps: true,
        createdAt: false,
    },
);
