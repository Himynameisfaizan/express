const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  caption: {
    type: String,
    default: "",
    required: [true, "caption is required for creating post"],
  },
  imgUrl: {
    type: String,
    required: [true, "image is required for creating post"],
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: [true, "user id is reqiored for creating post"],
  },
});

const postModel = mongoose.model("post", postSchema);

module.exports = postModel;
