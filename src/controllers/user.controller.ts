import userService, {LoginAttributes, RegistrationAttributes} from "@services/user.service.js";
import {Request, Response, NextFunction} from "express";
import ApiSuccess from "@shared/success/ApiSuccess.js";
import {Tokens} from "@shared/jwt/index.js";

const REFRESH_TOKEN = 'refreshToken';

class UserController {
    async registration(req: Request, res: Response, next: NextFunction) {
        try {
            const userCreationAttributes: RegistrationAttributes = req.body;
            const tokens = await userService.registration(userCreationAttributes);

            res.cookie(REFRESH_TOKEN, tokens.refreshToken, {
                httpOnly: true,
                maxAge: 1000 * 60 * 30,
            })

            return res.status(201).json(ApiSuccess.Created<Tokens>('User registered successfully.', tokens));
        } catch (error) {
            return next(error)
        }
    }

    async login(req: Request, res: Response, next: NextFunction) {
        try {
            const loginAttributes: LoginAttributes = req.body;
            const tokens = await userService.login(loginAttributes);

            res.cookie(REFRESH_TOKEN, tokens.refreshToken, {
                httpOnly: true,
                maxAge: 1000 * 60 * 30,
            })

            return res.status(200).json(ApiSuccess.OK<Tokens>('You\'re signed in.', tokens));
        } catch (error) {
            return next(error)
        }
    }

    async logout(req: Request, res: Response, next: NextFunction) {
        try {
            const refreshToken = req.cookies[REFRESH_TOKEN];
            await userService.logout(refreshToken);
            res.clearCookie(REFRESH_TOKEN);
            return res.status(204).json(ApiSuccess.NoContent('You\'re signed out.'));
        } catch (error) {
            return next(error)
        }
    }

    async refresh(req: Request, res: Response, next: NextFunction) {
        try {
            const refreshToken = req.cookies[REFRESH_TOKEN];
            const tokens = await userService.refresh(refreshToken);

            res.cookie(REFRESH_TOKEN, tokens.refreshToken, {
                httpOnly: true,
                maxAge: 1000 * 60 * 30,
            });

            return res.status(200).json(ApiSuccess.OK<Tokens>('User refreshed successfully.', tokens));
        } catch (error) {
            return next(error)
        }
    }
}

export default new UserController();