import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import redis from "../config/cache.js";

export async function registerUser(req, res) {
  const { username, email, password } = req.body;

  const isUser = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUser) {
    return res.status(409).json({
      message: "User already exist with this is account",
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
    message: "User created successfully",
    user: {
      username: user.username,
      email: user.email,
    },
    token,
  });
}

export async function loginUser(req, res) {
  const { username, email, password } = req.body;

  const user = await userModel.findOne(
    {
      $or: [{ username }, { email }],
    },
    "+password",
  );

  if (!user) {
    return res.status(404).json({
      mesaage: "User not found by this account",
    });
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    return res.status(400).json({
      message: "Invalid Password",
    });
  }

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "20h" },
  );
  res.cookie("token", token);

  res.status(201).json({
    message: `${user.username} logged in successfully`,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
    token,
  });
}

export async function getMe(req, res) {
  const userId = req.user.id
  const user = await userModel.findById(userId);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.status(200).json({
    message: `${user.username} profile fetched successfully`,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

export async function logout(req, res){
  const token = req.cookies.token;

  res.clearCookie("token");

  await redis.set(token, Date.now().toString());

  res.status(200).json({
    message: "You logged out successfully",
  });
}
