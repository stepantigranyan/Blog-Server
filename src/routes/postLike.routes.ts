import { Router } from "express";
import postLikeController from "@controllers/postLike.controller.js";
import checkAuth from "@shared/middlewares/checkAuth.js";

const postLikeRouter = Router();

postLikeRouter.post("/like", checkAuth, postLikeController.like);
postLikeRouter.post("/removeLike", checkAuth, postLikeController.removeLike);
postLikeRouter.get("/liked", checkAuth, postLikeController.getLikedPosts);
postLikeRouter.get('/checkLike/:postId', checkAuth, postLikeController.checkLike);

export default postLikeRouter;
