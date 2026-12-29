import { Router } from "express";

import authRouter from "@routes/auth.router.js";
import postRouter from "@routes/post.route.js";
import userRouter from "@routes/user.router.js";
import followRouter from "@routes/follow.routes.js";
import postLikeRouter from "@routes/postLike.routes.js";
import commentRouter from "@routes/comment.router.js";
import messageRouter from "@routes/message.router.js";
import chatRouter from "@routes/chat.routes.js";

const mainRouter = Router();

mainRouter.use("/auth", authRouter);
mainRouter.use("/post", postLikeRouter);
mainRouter.use("/post", postRouter);
mainRouter.use("/user", userRouter);
mainRouter.use("/follow", followRouter);
mainRouter.use("/comment", commentRouter);
mainRouter.use("/messages", messageRouter);
mainRouter.use("/chats", chatRouter);

export default mainRouter;
