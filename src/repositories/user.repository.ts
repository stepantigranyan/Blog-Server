import {UserModel} from "@/models/user.model.js";
import {UserAttributes, UserCreationAttributes} from "@models/user.model.js";

class UserRepository {
    async registration(userData: UserCreationAttributes) {
        return await UserModel.create(userData);
    }

    async getOne(id: string) {
        return await UserModel.findByPk(id);
    }
}

export default new UserRepository();