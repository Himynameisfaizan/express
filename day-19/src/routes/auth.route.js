import express from "express";
import { userRegister } from "../controllers/auth.controller.js";

const authRouter = express.Router();

authRouter.post("/register", userRegister)

export default authRouter