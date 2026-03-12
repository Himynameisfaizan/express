const express = require("express");
const postRouter = express.Router();
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

const postController = require("../controllers/post.controller");
const identifyUser = require("../middlewares/auth.middleware");

postRouter.post(
  "/",
  upload.single("image"),
  identifyUser,
  postController.createPost,
);
postRouter.get("/", identifyUser, postController.accessById);
postRouter.get("/:postId", identifyUser, postController.fetchedById);
postRouter.post("/like/:postId", identifyUser, postController.likePost);

module.exports = postRouter;
