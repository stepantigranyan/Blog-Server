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

export class FollowModel extends Model<
    InferAttributes<FollowModel>,
    InferCreationAttributes<FollowModel>
> {
    declare followerId: ForeignKey<UserModel["id"]>;
    declare followingId: ForeignKey<UserModel["id"]>;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

FollowModel.init(
    {
        followerId: {
            type: DataTypes.UUID,
            primaryKey: true,
            allowNull: false,
        },
        followingId: {
            type: DataTypes.UUID,
            primaryKey: true,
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
        tableName: "follows",
        timestamps: true,
    }
);