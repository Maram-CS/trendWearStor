import {Router} from "express";
import { register} from "../controller/userController.js";
import { loginUser } from "../controller/authController.js";

const userRouter = Router ();

userRouter.post("/add",register);
userRouter.post("/login",loginUser);

export default userRouter;