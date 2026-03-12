const postModel = require("../models/post.model");
const likeModel = require("../models/like.model");
const imageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");

const client = new imageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function createPost(req, res) {
  const file = await client.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "Test",
    folder: "insta-clone",
  });

  const post = await postModel.create({
    caption: req.body.caption,
    imgUrl: file.url,
    user: req.user.id,
  });

  res.status(201).json({
    message: "post created successfully",
    post,
  });
}

async function fetchedPost(req, res) {
  const userId = req.user.id;
  const post = await postModel.find({ user: userId });

  if (!post) {
    return res.status({
      message: "no post found",
    });
  }

  res.status(200).json({
    message: "post fetched successfully",
    post,
  });
}

async function fetchedById(req, res) {
  const userId = req.user.id;
  const postId = req.params.postId;

  const post = await postModel.findById(postId);

  if (!post) {
    return res.status(404).json({
      message: "post not found by this id",
    });
  }

  const validUser = post.user.toString() === userId;

  if (!validUser) {
    return res.status(403).json({
      message: "You can't see your own post",
    });
  }

  res.status(200).json({
    message: "post fetched successfully",
    post,
  });
}

async function likePost(req, res) {
  const username = req.user.username;
  const postId = req.params.postId;

  const post = await postModel.findById(postId);

  if(!post){
    return res.status(404).json({
      message: "this post not available"
    });
  }

  const like = await likeModel.create({
    user:username,
    post:postId,
  });

  res.status(201).json({
    message: "you Liked this post",
    like
  });

}

async function getFeed(req, res){
  const post = await postModel.find().sort({_id:-1}).populate("user")

  res.status(200).json({
    message: "All post fetched successfully",
    post
  })
}

module.exports = {
  createPost,
  fetchedPost,
  fetchedById,
  likePost,
  getFeed
};
