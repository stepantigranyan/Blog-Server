import bcrypt from "bcryptjs";

import { Op } from "sequelize";

import userRepository from "@repositories/user.repository.js";
import tokenRepository from "@repositories/token.repository.js";

import { UserCreationAttributes } from "@models/user.model.js";
import { UserTokenDto, UserInfoDto } from "@/dtos/user.dto.js";

import jwtService, { Tokens } from "@shared/jwt/index.js";
import ApiError from "@shared/errors/ApiError.js";

export interface RegistrationAttributes extends UserCreationAttributes {}
export interface LoginAttributes extends Omit<
  UserCreationAttributes, 'firstName' | 'lastName' | 'email' | 'username'
> {
  emailOrUsername: string;
}
export interface AuthResponse {
  tokens: Tokens;
  user: UserInfoDto;
}

class AuthService {
  async registration(email: string, username: string, password: string, firstName: string, lastName: string) {
    const candidate = await userRepository.getOne({
      where: { email, username },
      rejectOnEmpty: false,
    });

    if (candidate) {
      throw ApiError.Conflict("A user with the provided email already exists.");
    }

    const hashedPassword = await bcrypt.hash(password, 5);

    const newUser = await userRepository.create({
      email,
      username,
      firstName,
      lastName,
      password: hashedPassword,
    });
    const userDto = new UserTokenDto(newUser);
    const info = new UserInfoDto(newUser);

    const tokens = jwtService.generateTokens({ ...userDto });
    await tokenRepository.create(userDto.id, tokens.refreshToken);

    return {
      tokens: tokens,
      user: info,
    } as AuthResponse;
  }

  async login(emailOrUsername: string, password: string) {
    const owner = await userRepository.getOne({
      where: {
        [Op.or]: [
          { email: emailOrUsername },
          { username: emailOrUsername },
        ],
      },
      rejectOnEmpty: ApiError.NotFound("Incorrect username or password."),
    });
    const match = await bcrypt.compare(password, owner.password);

    if (!match) {
      throw ApiError.NotFound("Incorrect username or password.");
    }

    const userDto = new UserTokenDto(owner);
    const info = new UserInfoDto(owner);

    const tokens = jwtService.generateTokens({ ...userDto });

    await tokenRepository.delete({
      where: {
        id: userDto.id,
        expiresIn: {
          [Op.lt]: new Date(),
        },
      },
    });

    await tokenRepository.create(userDto.id, tokens.refreshToken);

    return {
      tokens: tokens,
      user: info,
    } as AuthResponse;
  }

  async logout(refreshToken: string) {
    if (!refreshToken) {
      throw ApiError.Unauthorized("Unauthorized");
    }

    await tokenRepository.delete({ where: { refreshToken } });
  }

  async refresh(refreshToken: string): Promise<AuthResponse> {
    if (!refreshToken) {
      throw ApiError.Unauthorized('Unauthorized.');
    }

    const userData = jwtService.validateToken(refreshToken);
    if (!userData) {
      throw ApiError.Unauthorized('Unauthorized.');
    }

    const oldRefreshToken = await tokenRepository.getOneByToken(refreshToken);

    if (
        !oldRefreshToken ||
        userData.id !== oldRefreshToken.userId ||
        oldRefreshToken.expiresIn < new Date()
    ) {
      throw ApiError.Unauthorized('Unauthorized.');
    }

    const existingUser = await userRepository.getOneById(userData.id);
    if (!existingUser) {
      throw ApiError.Unauthorized('Unauthorized.');
    }

    const userDto = new UserTokenDto(existingUser);
    const info = new UserInfoDto(existingUser);

    const tokens = jwtService.generateTokens({ ...userDto });
    await tokenRepository.update(oldRefreshToken, tokens.refreshToken);

    return {
      tokens,
      user: info,
    } as AuthResponse;
  }
}

export default new AuthService();
