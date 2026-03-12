const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

async function userRegister(req, res) {
  const { username, email, password, bio, profileImage } = req.body;

  const isExist = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isExist) {
    return res.status(409).json({
      message: "user already exist with this account",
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

  const token = jwt.sign({ id: user._id , username: user.username}, process.env.JWT_SECRET, {
    expiresIn: "20h",
  });

  res.cookie("token", token);

  res.status(201).json({
    message: "You registered successfully",
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileImg: user.profileImage,
    },
    token: token,
  });
}

async function userLogin(req, res) {
  const { username, email, password } = req.body;

  const user = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (!user) {
    return res.status(404).json({
      message: "user not exist",
    });
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    return res.status(403).json({
      message: "invalid password",
    });
  }

  const token = jwt.sign({ id: user._id, username:user.username }, process.env.JWT_SECRET, {
    expiresIn: "20h",
  });

  res.cookie("token", token);

  res.status(201).json({
    message: "You successfully logged in",
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileImg: user.profileImage,
    },
    token: token,
  });
}

module.exports = {
  userRegister, userLogin
};
