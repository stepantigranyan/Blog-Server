import {
  DestroyOptions,
  FindAndCountOptions,
  FindOptions,
  NonNullFindOptions,
} from "sequelize";

import { UserModel } from "@/models/user.model.js";
import { UserAttributes, UserCreationAttributes } from "@models/user.model.js";

class UserRepository {
  async create(userData: UserCreationAttributes) {
    return await UserModel.create(userData);
  }

  async getOneById(
    id: string,
    findOneOptions?: Omit<NonNullFindOptions<UserAttributes>, "where">,
  ) {
    return await UserModel.findByPk(id, findOneOptions);
  }

  async getOne(findOneOptions: NonNullFindOptions<UserAttributes>) {
    return await UserModel.findOne(findOneOptions);
  }

  async getAll(findAllOptions?: FindOptions<UserAttributes>) {
    return await UserModel.findAll(findAllOptions);
  }

  async getAllAndCount(
    findAndCountOptions: FindAndCountOptions<UserAttributes>,
  ) {
    return await UserModel.findAndCountAll(findAndCountOptions);
  }

  async edit(id: string, userEditingData: Partial<UserCreationAttributes>) {
    const [count, editedUser] = await UserModel.update(userEditingData, {
      where: { id },
      returning: true,
    });

    return editedUser[0];
  }

  async delete(deleteOptions: DestroyOptions<UserAttributes>) {
    return await UserModel.destroy(deleteOptions);
  }
}

export default new UserRepository();
