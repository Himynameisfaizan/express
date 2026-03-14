const express = require("express");
const authController = require("../controllers/auth.controller");
const identifyUser = require("../middleware/identifyUser");
const authRouter = express.Router();

authRouter.post("/register", authController.userRegister);
authRouter.post("/login", authController.userLogin);
authRouter.get("/get-me", identifyUser, authController.getMe);
authRouter.get("/logout", authController.userLogout)

module.exports = authRouter;
