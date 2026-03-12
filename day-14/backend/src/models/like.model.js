const mongoose = require("mongoose");

const likeSchema = new mongoose.Schema(
  {
    post: {
      type: String,
      ref: "posts",
      required: [true, "post is required for like post"],
    },
    user: {
      type: String,
      required: [true, "username is required"],
    },
  },
  { timestamps: true },
);

likeSchema.index({ post: 1, user: 1 }, { unique: true });
const likeModel = mongoose.model("like", likeSchema);

module.exports = likeModel;
