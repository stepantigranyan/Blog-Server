import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "@config/db/index.js";

export interface PostLikeAttributes {
    id: string;

    userId: string;
    postId: string;

    createdAt?: string;
    updatedAt?: string;
}

export interface PostLikeCreationAttributes extends Optional<
    PostLikeAttributes,
    "id" | "userId"
> {}

export class PostLikeModel
    extends Model<PostLikeAttributes, PostLikeCreationAttributes>
    implements PostLikeAttributes
{
    declare readonly id: string;
    declare readonly userId: string;
    declare readonly postId: string;


    declare readonly createdAt: string;
    declare readonly updatedAt: string;
}

PostLikeModel.init(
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
    },
    {
        sequelize,
        tableName: "postLikes",
        timestamps: true,
    },
);
