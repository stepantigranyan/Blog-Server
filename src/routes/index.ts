import { Router } from "express";

import authRouter from "@routes/auth.router.js";
import postRouter from "@routes/post.route.js";

const mainRouter = Router();

mainRouter.use("/auth", authRouter);
mainRouter.use("/post", postRouter);

export default mainRouter;
