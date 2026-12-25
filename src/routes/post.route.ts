import { Router } from "express";
import postController from "@controllers/post.controller.js";
import checkAuth from "@shared/middlewares/checkAuth.js";
import { postValidator } from "@middlwares/validation/post/post.validation.js";
import checkIsAuthorized from "@shared/middlewares/checkIsAuthorized.js";

const postRouter = Router();

postRouter.post("/", checkAuth, postValidator, postController.create);

postRouter.get("/", checkIsAuthorized, postController.getAll);
postRouter.get("/my", checkAuth, postController.getMy);
postRouter.get("/followers", checkAuth, postController.getFollowersAll);
postRouter.get("/:slug", checkIsAuthorized, postController.getOne);

postRouter.put("/:slug", checkAuth, postValidator, postController.edit);
postRouter.delete("/:slug", checkAuth, postController.delete);

export default postRouter;
