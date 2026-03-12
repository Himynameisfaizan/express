const express = require("express");

const authController = require("../controllers/auth.controller");
const identifyUser = require("../middlewares/auth.middleware");

const authRouter = express.Router();

authRouter.post("/register", authController.register);
authRouter.post("/login", authController.login)
authRouter.get("/", identifyUser, authController.get_me);

module.exports = authRouter