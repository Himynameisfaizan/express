import express from "express";
import { identifyUser } from "../middlewares/tokenVerify.middleware.js";
import { registerUser, loginUser, getMe, logout } from "../controllers/auth.controller.js";

const authRouter = express.Router();

authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);
authRouter.get("/get-me", identifyUser ,getMe);
authRouter.get("/logout", identifyUser, logout);


export default authRouter