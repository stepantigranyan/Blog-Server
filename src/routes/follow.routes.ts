import { Router } from "express";

import followController from "@controllers/follow.controller.js";
import checkAuth from "@shared/middlewares/checkAuth.js";

const followRouter = Router();

followRouter.get('/followings/:id', followController.getFollowings);
followRouter.get('/followers/:id', followController.getFollowings);
followRouter.post("/subscribe", checkAuth, followController.subscribe);
followRouter.post("/unsubscribe", checkAuth, followController.unsubscribe);

export default followRouter;