import { Router } from "express";

import userController from "../controllers/user.controller.js";

import { signUpValidator } from '@middlwares/validation/user.validation.js'

const userRouter = Router();

userRouter.post('/registration', signUpValidator, userController.registration);
userRouter.post('/login', userController.login);
userRouter.post('/logout', userController.logout);
userRouter.post('/refresh', userController.refresh);

export default userRouter;