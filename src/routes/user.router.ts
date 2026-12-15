import { Router } from "express";

import userController from "@controllers/user.controller.js";

import checkAuth from "@shared/middlewares/checkAuth.js";
import { publicInformationChangingValidator } from "@middlwares/validation/user/publicInformationChange.validation.js";
import { secureInformationChangingValidator } from "@middlwares/validation/user/secureInformationChange.validation.js";

const userRouter = Router();

userRouter.put("/publicInfo", checkAuth, publicInformationChangingValidator, userController.editPublicInfo);
userRouter.put('/secureInfo', checkAuth,  secureInformationChangingValidator, userController.editSecureInfo);
userRouter.get('/:username', userController.getPublicProfile);

export default userRouter;
