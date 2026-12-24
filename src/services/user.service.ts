import {Op, Sequelize} from "sequelize";

import bcrypt from "bcryptjs";

import userRepository from "@repositories/user.repository.js";
import ApiError from "@shared/errors/ApiError.js";
import { UserInfoDto, UserTokenDto } from "@/dtos/user.dto.js";
import jwtService, { Tokens } from "@shared/jwt/index.js";
import tokenRepository from "@repositories/token.repository.js";
import {UserModel, PostModel, FollowModel} from "@/models/index.js";

export interface UserResponse {
  tokens: Tokens;
  user: UserInfoDto;
}

class UserService {
  async getAll(limit: number, offset: number, username?: string) {
    return await userRepository.getAllAndCount({
      limit,
      offset,

      where: username ? { username } : {},
      order: [["username", "ASC"]],
    });
  }

  async getFollowedPeople(userId: string, username?: string) {
    return await userRepository.getAll({
      where: username ? { username: { [Op.iLike]: `%${username}%` } } : {},
      attributes: {
        exclude: ["password"],
      },
      include: [
        {
          model: UserModel,
          as: "followers",
          where: { id: userId },
          attributes: [],
        },
      ],
    });
  }

  async getFollowingPeople(userId: string, username?: string) {
    return await userRepository.getAll({
      where: username ? { username: { [Op.iLike]: `%${username}%` } } : {},
      attributes: {
        exclude: ["password"],
      },
      include: [
        {
          model: UserModel,
          as: "followings",
          where: { id: userId },
          attributes: [],
        },
      ],
    });
  }

  async getOne(username: string) {
    return await userRepository.getOne({
      where: { username },
      attributes: {
        exclude: ["password"],
        include: [
          [
            Sequelize.literal(`(
          SELECT COUNT(*)::int
          FROM "${FollowModel.getTableName()}"
          WHERE "follows"."followingId" = "UserModel"."id"
        )`),
            "followersCount",
          ],
          [
            Sequelize.literal(`(
          SELECT COUNT(*)::int
          FROM "${FollowModel.getTableName()}"
          WHERE "follows"."followerId" = "UserModel"."id"
        )`),
            "followingsCount",
          ],
        ]
      },
      include: [
        {
          model: PostModel,
          as: "posts",
          attributes: [
            "id",
            "title",
            "description",
            "slug",
            "createdAt",
            "updatedAt",
          ],
        },
      ],
      rejectOnEmpty: ApiError.NotFound(
        `User with username '${username}' not found`,
      ),
    });
  }

  async editSecureInfo(id: string, oldPassword: string, newPassword: string) {
    const user = await userRepository.getOneById(id, {
      rejectOnEmpty: ApiError.NotFound(`User with id '${id}' not found`),
    });

    const match = await bcrypt.compare(oldPassword, user!.password);

    if (!match) {
      throw ApiError.BadRequest("Wrong password");
    }

    user!.password = await bcrypt.hash(newPassword, 5);
    await user!.save();

    return user!;
  }

  async editPublicInfo(
    id: string,
    username: string,
    firstName: string,
    lastName: string,
    refreshToken: string,
  ) {
    const oldToken = await tokenRepository.getOneByToken(refreshToken);

    if (!oldToken) {
      throw ApiError.NotFound(`User with id '${id}' not found`);
    }

    const user = await userRepository.getOneById(id, {
      rejectOnEmpty: ApiError.NotFound(`User with id '${id}' not found`),
    });

    const decoded = jwtService.validateToken(refreshToken);

    if (!decoded) {
      throw ApiError.NotFound(`User with id '${id}' not found`);
    }

    if (decoded.username !== user!.username) {
      throw ApiError.NotFound(`User with id '${id}' not found`);
    }

    user!.username = username;
    user!.firstName = firstName;
    user!.lastName = lastName;

    await user!.save();

    const userDto = new UserTokenDto(user!);
    const info = new UserInfoDto(user!);

    const tokens = jwtService.generateTokens({ ...userDto });
    await tokenRepository.update(oldToken!, tokens.refreshToken);

    return {
      tokens: tokens,
      user: info,
    } as UserResponse;
  }

  async deleteUser() {}
}

export default new UserService();
