const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function userRegister(req, res) {
  const { username, email, password, bio, profileImage } = req.body;

  const isUserExist = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserExist) {
    return res.status(409).json({
      message: "User already exist please login",
    });
  }

  const hash = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    password: hash,
    bio,
    profileImage,
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "20h",
  });

  res.cookie("jwt_token", token, {
    httpOnly: true,
    secure: false,
  });

  res.status(201).json({
    message: "user registers successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileImage: user.profileImage,
    },
    token,
  });
}

async function userLogin(req, res) {
  const { email, username, password } = req.body;

  const user = await userModel.findOne({
    $or: [{ email }, { username }],
  });

  if (!user) {
    return res.status(401).json({
      message: "user not found please register first",
    });
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    return res.status(401).json({
      message: "invalid password",
    });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "20h",
  });

  res.cookie("jwt_token", token, {
    httpOnly: true,
    secure: false,
  });

  res.status(200).json({
    message: "you logged in successfully",
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
    },
  });
}

module.exports = {
  userRegister, userLogin
};
