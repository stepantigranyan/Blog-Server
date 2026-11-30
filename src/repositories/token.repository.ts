import { TokenModel } from "@/models/index.js";
import {DestroyOptions} from "sequelize";
import {PostAttributes} from "@models/post.model.js";

class TokenRepository {
    async create(userId: string, refreshToken: string) {
        return await TokenModel.create({ userId, refreshToken });
    }

    async getOneByToken(refreshToken: string) {
        return await TokenModel.findOne({ where: { refreshToken } });
    }

    async update(tokenModel: TokenModel, newRefreshToken: string) {
        tokenModel.refreshToken = newRefreshToken;

        await tokenModel.save();
        return tokenModel;
    }

    async delete(deleteOptions: DestroyOptions<TokenModel>) {
        return await TokenModel.destroy(deleteOptions)
    }
}

export default new TokenRepository();