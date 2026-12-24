import { Request, Response, NextFunction } from "express";
import userService, { UserResponse } from "@services/user.service.js";

import ApiSuccess from "@shared/success/ApiSuccess.js";
import { getRawAsset } from "node:sea";
import { UserAttributes } from "@models/user.model.js";

class UserController {
  async getFollowedPeople(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.params.id as string;
      const username = req.query.username as string;
      const subscribers = await userService.getFollowedPeople(userId, username);

      return res
        .status(200)
        .json(ApiSuccess.OK<UserAttributes[]>("Followers", subscribers));
    } catch (error) {
      next(error);
    }
  }

  async getFollowingPeople(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.params.id as string;
      const username = req.query.username as string;

      const subscribers = await userService.getFollowingPeople(
        userId, username
      );

      return res
        .status(200)
        .json(ApiSuccess.OK<UserAttributes[]>("Followers", subscribers));
    } catch (error) {
      next(error);
    }
  }

  async editPublicInfo(req: Request, res: Response, next: NextFunction) {
    try {
      const { username, firstName, lastName } = req.body;
      const id = req.user.id as string;
      const refreshToken = req.cookies.refreshToken;

      const editedUser = await userService.editPublicInfo(
        id,
        username,
        firstName,
        lastName,
        refreshToken,
      );

      res.cookie("refreshToken", editedUser.tokens.refreshToken, {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24 * 30,
      });

      return res
        .status(200)
        .json(
          ApiSuccess.OK<UserResponse>(
            `Username edited successfully.`,
            editedUser,
          ),
        );
    } catch (error) {
      next(error);
    }
  }

  async editSecureInfo(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.user.id as string;
      const { password, newPassword } = req.body;

      await userService.editSecureInfo(id, password, newPassword);

      res
        .status(204)
        .json(ApiSuccess.NoContent("Password changed successfully."));
    } catch (error) {
      next(error);
    }
  }

  async getPublicProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const username = req.params.username! as string;
      const user = await userService.getOne(username);

      res.status(200).json(ApiSuccess.OK<UserAttributes>("User info", user));
    } catch (error) {
      next(error);
    }
  }
}

export default new UserController();
