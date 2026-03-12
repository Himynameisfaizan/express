const followModel = require("../models/follow.model");
const likeModel = require("../models/like.model");
const userModel = require("../models/user.model");

async function followRequest(req, res) {
  const followerUsername = req.params.username;
  const user = req.user.id;

  const isMatchId = followerUsername === user.toString();

  if (isMatchId) {
    return res.status(409).json({
      message: "you not follow your self",
    });
  }

  const post = await userModel.findOne({ username: followerUsername });

  if (!post) {
    return res.status(404).json({
      message: "user not found",
    });
  }

  const isAlreadyFollow = await followModel.findOne({
    follower: followerUsername,
    followee: user,
  });

  if (isAlreadyFollow) {
    return res.status(409).json({
      message: `you already follow this user ${followerUsername}`,
    });
  }

  const follow = await followModel.create({
    follower: user,
    followee: followerUsername,
  });

  res.status(201).json({
    message: `now you are following user ${followerUsername}`,
    follow,
  });
}

async function unfollowRequest(req, res) {
  const followerUsername = req.params.username;
  const followeeUser = req.user.id;

  if (followerUsername === followeeUser) {
    return res.status(409).json({
      message: "you not unfollow yourself",
    });
  }

  const isExist = await likeModel.findOne({
    follower: followerUsername,
    followee: followeeUser,
  });

  if (!isExist) {
    return res.status(404).json({
      message: "user not found by this username",
    });
  }

  const unfollow = await likeModel.findByIdAndDelete(isExist._id);

  res.status(201).json({
    message: `You unfollow this username ${followerUsername} successfully`,
  });
}

module.exports = {
  followRequest,
  unfollowRequest,
};
