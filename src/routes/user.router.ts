import { Router } from 'express';
import userController from "@controllers/user.controller.js";
import checkAuth from "@shared/middlewares/checkAuth.js";
import {usernameValidator} from "@middlwares/validation/user/username.validation.js";

const userRouter = Router();

userRouter.use(checkAuth);
userRouter.put('/username', usernameValidator,  userController.editUsername);

export default userRouter;