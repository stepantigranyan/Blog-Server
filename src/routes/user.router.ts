import { Router } from "express";
import userController from "@controllers/user.controller.js";
import checkAuth from "@shared/middlewares/checkAuth.js";
import { usernameValidator } from "@middlwares/validation/user/username.validation.js";
import {passwordValidator} from "@middlwares/validation/user/password.validation.js";

const userRouter = Router();

userRouter.use(checkAuth);
userRouter.put("/username", usernameValidator, userController.editUsername);
userRouter.put('/password', passwordValidator, userController.editPassword);

export default userRouter;
