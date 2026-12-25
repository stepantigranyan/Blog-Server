import userService, {
  AuthResponse,
  LoginAttributes,
  RegistrationAttributes,
} from "@services/auth.service.js";
import { Request, Response, NextFunction } from "express";
import ApiSuccess from "@shared/success/ApiSuccess.js";

const REFRESH_TOKEN = "refreshToken";

class AuthController {
  async registration(req: Request, res: Response, next: NextFunction) {
    try {
      const {
        email,
        username,
        password,
        firstName,
        lastName,
      }: RegistrationAttributes = req.body;
      const newUser = await userService.registration(
        email,
        username,
        password,
        firstName,
        lastName,
      );

      res.cookie("accessToken", newUser.tokens.accessToken, {
        httpOnly: true,
        maxAge: 1000 * 60 * 10,
      });

      res.cookie("refreshToken", newUser.tokens.refreshToken, {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24 * 30,
      });

      return res
        .status(201)
        .json(
          ApiSuccess.Created<AuthResponse>(
            "User registered successfully.",
            newUser,
          ),
        );
    } catch (error) {
      return next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { emailOrUsername, password }: LoginAttributes = req.body;

      const user = await userService.login(emailOrUsername, password);

      res.cookie("accessToken", user.tokens.accessToken, {
        httpOnly: true,
        maxAge: 1000 * 60 * 10,
      });

      res.cookie("refreshToken", user.tokens.refreshToken, {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24 * 30,
      });

      console.log(user);

      return res
        .status(200)
        .json(ApiSuccess.OK<AuthResponse>("You're signed in.", user));
    } catch (error) {
      return next(error);
    }
  }

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      const refreshToken = req.cookies.refreshToken;
      await userService.logout(refreshToken);


      res.clearCookie("accessToken");
      res.clearCookie("refreshToken");

      return res.status(204).json(ApiSuccess.NoContent("You're signed out."));
    } catch (error) {
      return next(error);
    }
  }

  async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const refreshToken = req.cookies.refreshToken;

      const user = await userService.refresh(refreshToken);

      res.cookie("accessToken", user.tokens.accessToken, {
        httpOnly: true,
        maxAge: 1000 * 60 * 10,
      });

      res.cookie(REFRESH_TOKEN, user.tokens.refreshToken, {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24 * 30,
      });

      return res
        .status(200)
        .json(
          ApiSuccess.OK<AuthResponse>("User refreshed successfully.", user),
        );
    } catch (error) {
      return next(error);
    }
  }
}

export default new AuthController();
