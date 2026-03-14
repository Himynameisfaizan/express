const userModel = require("../models/user.model");
const blacklistModel = require("../models/blacklist.model");
const redis = require("../config/cache");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function userRegister(req, res) {
  const { username, email, password } = req.body;

  const isUser = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUser) {
    return res.status(409).json({
      message: "user already exist",
    });
  }

  const hash = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    password: hash,
  });

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "20h" },
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "user registered successfully",
    user: {
      username: user.username,
      email: user.email,
    },
    token,
  });
}

async function userLogin(req, res) {
  const { username, email, password } = req.body;

  const user = await userModel
    .findOne({
      $or: [{ username }, { email }],
    })
    .select("+password");

  if (!user) {
    return res.status(403).json({
      message: "user not found by this account please register first",
    });
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    return res.status(400).json({
      message: "password not match",
    });
  }

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "20h" },
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "You successfully logged in",
    user: {
      username: user.username,
      email: user.email,
    },
    token,
  });
}

async function getMe(req, res) {
  const userId = req.user.id;

  const user = await userModel.findById(userId);

  if (!user) {
    return res.status(404).json({
      message: "user not found login first",
    });
  }

  res.status(200).json({
    message: "Profile fetched successfully",
    user: {
      username: user.username,
      email: user.email,
    },
  });
}

async function userLogout(req, res){
  const token = req.cookies.token;

  res.clearCookie("token");

  await redis.set(token, Date.now().toString())

  res.status(200).json({
    message: "Logout successfully",
  })
}

module.exports = {
  userRegister,
  userLogin,
  getMe,
  userLogout
};
