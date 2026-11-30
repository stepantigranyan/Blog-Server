import sequelize from '@config/db/index.js';
import { UserModel } from '@/models/user.model.js';
import { PostModel } from '@/models/post.model.js';

UserModel.hasMany(PostModel, { foreignKey: 'userId', as: 'posts', onDelete: 'CASCADE'});
PostModel.belongsTo(UserModel, { foreignKey: 'userId' });

export { sequelize, UserModel, PostModel };
