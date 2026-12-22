import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "@config/db/index.js";

export interface CommentAttributes {
    id: string;

    userId: string;
    postId: string;
    parentId: string;

    content: string;

    createdAt?: string;
    updatedAt?: string;
}

export interface CommentCreationAttributes extends Optional<
    CommentAttributes,
    "id" | "parentId"
> {}

export class CommentModel
    extends Model<CommentAttributes, CommentCreationAttributes>
    implements CommentAttributes
{
    declare readonly id: string;

    declare readonly userId: string;
    declare readonly postId: string;
    declare readonly parentId: string;

    declare content: string;

    declare readonly createdAt: string;
    declare readonly updatedAt: string;
}

CommentModel.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        postId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        parentId: {
            type: DataTypes.UUID,
            allowNull: true,
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: "comments",
        timestamps: true,
    },
);
