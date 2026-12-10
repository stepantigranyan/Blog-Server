import {Request, Response, NextFunction} from "express";
import userService, { UserResponse } from "@services/user.service.js";

import ApiSuccess from "@shared/success/ApiSuccess.js";

class UserController {
    async editUsername(req: Request, res: Response, next: NextFunction) {
        try {
            const { username } = req.body;
            const id = req.user.id as string;
            const oldUsername = req.user.username as string;
            const refreshToken = req.cookies.refreshToken as string;

            const editedUser = await userService.editUsername(id, oldUsername,  username, refreshToken);

            res.cookie("refreshToken", editedUser.tokens.refreshToken, {
                httpOnly: true,
                maxAge: 1000 * 60 * 60 * 24 * 30,
            });

            return res
                .status(200)
                .json(ApiSuccess.OK<UserResponse>(`Username edited successfully.`, editedUser));
        } catch (error) {
            next(error)
        }
    }
}

export default new UserController();