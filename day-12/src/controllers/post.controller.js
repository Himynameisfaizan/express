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
    message: `post created successfully by ${req.user.id}`,
    post,
  });
}

async function accessById(req, res) {
  const userId = req.user.id;

  const post = await postModel.find({ user: userId });

  res.status(200).json({
    message: `fetched post successfully by this id ${userId}`,
    post,
  });
}

async function fetchedById(req, res){
   const userId = req.user.id;
   const postId = req.params.postId;

    const post = await postModel.findById(postId);

    if(!post){
        return res.status(404).json({
            message: "post not found by this id",
        });
    }

    const validUser = post.user.toString() === userId;

    if(!validUser){
        return res.status(403).json({
            message: "forbidden content",
        });
    }

    res.status(200).json({
        message: "fetched successfully",
        post
    });
}

async function likePost(req, res){
  const username = req.user.id;
  const postId = req.params.postId;

  const isPost = await postModel.findById(postId);

  if(!isPost){
    return res.status(404).json({
      message:"post not found by this id",
    });
  }

  const likePost = await likeModel.create({
    post: postId,
    user: username,
  });

  res.status(200).json({
    message: "post liked successfully",
    likePost,
  });

}

module.exports = {
  createPost, accessById, fetchedById, likePost
};
