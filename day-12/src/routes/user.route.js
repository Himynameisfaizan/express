const express = require("express");
const identifyUser = require("../middlewares/auth.middleware");
const userController = require("../controllers/user.controller");
const userRouter = express.Router();

userRouter.post("/:username", identifyUser, userController.followRequest);
userRouter.delete("/:username", identifyUser, userController.unfollowRequest);

module.exports = userRouter