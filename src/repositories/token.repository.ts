import { TokenModel } from "@/models/index.js";
import { DestroyOptions } from "sequelize";

const EXPIRATION_TIME = 30 * 24 * 60 * 60 * 1000;

class TokenRepository {
  async create(userId: string, refreshToken: string) {
    const expiresIn = new Date(Date.now() + EXPIRATION_TIME);

    return await TokenModel.create({ userId, refreshToken, expiresIn });
  }

  async getOneByToken(refreshToken: string) {
    return await TokenModel.findOne({ where: { refreshToken } });
  }

  async update(tokenModel: TokenModel, newRefreshToken: string) {
    tokenModel.refreshToken = newRefreshToken;
    tokenModel.expiresIn = new Date(Date.now() + EXPIRATION_TIME);

    await tokenModel.save();
    return tokenModel;
  }

  async delete(deleteOptions: DestroyOptions<TokenModel>) {
    return await TokenModel.destroy(deleteOptions);
  }
}

export default new TokenRepository();
