const postModel = require("../models/post.model");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");

const imageKit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function createPost(req, res) {
  const token = req.cookies.jwt_token;

  if (!token) {
    return res.status(401).json({
      message: "token not provide unAuthorized access",
    });
  }

  let decode = null;
  try {
    decode = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({
      message: "invalid token unAuthorized access!",
    });
  }

  const file = await imageKit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "Test",
    folder: "insta-clone",
  });

  const post = await postModel.create({
    caption: req.body.caption,
    imgUrl: file.url,
    user: decode.id,
  });

  res.status(201).json({
    message: "post created successfully",
    post,
  });
}

async function fetchedById(req, res) {
  const token = req.cookies.jwt_token;

  if (!token) {
    return res.status(401).json({
      message: "token not provided!",
    });
  }

  let decoded = null;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({
      message: "hacker in home protect your self!",
    });
  }

  const userId = decoded.id;

  const post = await postModel.find({
    user: userId,
  });

  res.status(200).json({
    message: "fetched post by id",
    post,
  });
}

module.exports = {
  createPost,
  fetchedById,
};
