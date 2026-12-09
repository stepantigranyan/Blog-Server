import { Router } from "express";

import authController from "@controllers/auth.controller.js";

import { signUpValidator } from "@middlwares/validation/auth.validation.js";

const authRouter = Router();

authRouter.post("/registration", signUpValidator, authController.registration);
authRouter.post("/login", authController.login);
authRouter.post("/logout", authController.logout);
authRouter.post("/refresh", authController.refresh);

export default authRouter;
