import { Router } from "express";

import followController from "@controllers/follow.controller.js";
import checkAuth from "@shared/middlewares/checkAuth.js";

const followRouter = Router();

followRouter.post("/subscribe", checkAuth, followController.subscribe);
followRouter.post("/unsubscribe", checkAuth, followController.unsubscribe);
followRouter.get("/checkFollow/:userId", checkAuth, followController.checkFollow);
followRouter.get("/followers/:userId", followController.getFollowers);
// followRouter.get("/followings/:userId", followController.getFollowings);

export default followRouter;
