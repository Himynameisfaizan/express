const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "username should be unique"],
    required: [true, "username is required"],
  },
  email: {
    type: String,
    unique: [true, "email shoul be unique"],
    required: [true, "email is required"],
  },
  password: {
    type: String,
    required: [true, "password is required"],
    select: false
  },
  bio: {
    type: String,
    default: "This is bio",
  },
  profileImage: {
    type: String,
    required: [true, "image is required"],
    default: "https://ik.imagekit.io/yizvh63gn/userImage.png",
  },
});

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
