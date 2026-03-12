const express = require("express");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const authRouter = express.Router();

authRouter.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const isEmailExist = await userModel.findOne({ email });

  if (isEmailExist) {
    return res.status(409).json({
      message: "This is email already exist",
    });
  }

  const user = await userModel.create({
    name,
    email,
    password,
  });

  const token = jwt.sign(
    {
      id:user._id,
      email:user.email
    },
    process.env.JWT_SECRET
  )

  res.cookie('jwt_token', token);

  res.status(201).json({
    message:"user is successfully created",
    user,
    token
  })
});

module.exports = authRouter
