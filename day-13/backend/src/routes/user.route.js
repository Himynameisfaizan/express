const express = require("express");
const userController = require("../controllers/user.controller");
const identifyUser = require("../middlewares/auth.middleware");

const userRouter = express.Router();

userRouter.post("/:username", identifyUser, userController.followReq);
userRouter.delete("/:username", identifyUser, userController.unfollowReq);

module.exports = userRouter