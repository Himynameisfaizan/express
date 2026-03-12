const mongoose = require("mongoose");

const userShema = new mongoose.Schema({
  username: {
    type: String,
    unique: [
      true,
      "With this username user is already exist try another username!",
    ],
    required: [true, "username is required"],
  },

  email: {
    type: String,
    unique: [true, "with this email user is already exist try another email!"],
    required: [true, "email is required"],
  },
  password: {
    type: String,
    required: [true, "password is required"],
  },
  bio: String,
  profileImage: {
    type: String,
    default: "https://ik.imagekit.io/yizvh63gn/userImage.png",
  },
});

const userModel = mongoose.model("users", userShema);

module.exports = userModel;
