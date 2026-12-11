import { Router } from "express";

import authRouter from "@routes/auth.router.js";
import postRouter from "@routes/post.route.js";
import userRouter from "@routes/user.router.js";

const mainRouter = Router();

mainRouter.use("/auth", authRouter);
mainRouter.use("/post", postRouter);
mainRouter.use("/user", userRouter);

export default mainRouter;
