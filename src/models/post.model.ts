import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '@config/db/index.js';

export interface PostAttributes {
    id: string;

    author: string;
    title: string;
    description: string;
    content: string;

    slug: string;

    createdAt?: string;
    updatedAt?: string;
}

export interface PostCreationAttributes extends Optional<
    PostAttributes,
    'id'
> {}

export class PostModel
    extends Model<PostAttributes, PostCreationAttributes>
    implements PostAttributes
{
    declare readonly id: string;

    declare author: string;
    declare title: string;
    declare description: string;
    declare content: string;

    declare readonly slug: string;

    declare readonly createdAt: string;
    declare readonly updatedAt: string;
}

PostModel.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        author: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        slug: {
            type: DataTypes.STRING,
            allowNull: false,
        }
    },
    {
        sequelize,
        tableName: 'posts',
        timestamps: true,
    }
);
