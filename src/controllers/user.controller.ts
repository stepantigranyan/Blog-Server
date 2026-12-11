import { Request, Response, NextFunction } from "express";
import userService, { UserResponse } from "@services/user.service.js";

import ApiSuccess from "@shared/success/ApiSuccess.js";

class UserController {
  async editUsername(req: Request, res: Response, next: NextFunction) {
    try {
      const { username } = req.body;
      const id = req.user.id as string;
      const refreshToken = req.cookies.refreshToken;

      const editedUser = await userService.editUsername(
        id,
        username,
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

  async editPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.user.id as string;
      const { password, newPassword } = req.body;

      await userService.editPassword(id, password, newPassword);

      res.status(204).json(ApiSuccess.NoContent('Password changed successfully.'));
    } catch (error) {
      next(error);
    }
  }
}

export default new UserController();
