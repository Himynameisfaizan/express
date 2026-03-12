const likeModel = require("../models/like.model");
const followModel = require("../models/follow.model");
const userModel = require("../models/user.model");

async function followReq(req, res){
    const followerUser = req.params.username
    const followeeUser = req.user.username;

    const isMatch = followerUser === followeeUser

    if(isMatch){
        return res.status(409).json({
            message: "you can't follow yourself",
        });
    }

    const isUser = await userModel.findOne({username:followerUser});

    if(!isUser){
        return res.status(404).json({
            message:"this user doesn't exist",
        });
    }

    const isFollow = await followModel.findOne({
        followee: followeeUser,
        follower: followerUser
    })

    if(isFollow){
        return res.status(409).json({
            message: "You can't follow again",
        });
    }

    const follow = await followModel.create({
        follower:followerUser,
        followee: followeeUser
    });

    res.status(201).json({
        message: `Now you are following ${followerUser}`,
        follow
    });
}

async function unfollowReq(req, res){
    const followerUser = req.params.username;
    const followeeUser = req.user.username;

    if(followerUser === followeeUser){
        return res.status(409).json({
            message: "You can't unfollow yourself",
        });
    }

    const follow = await followModel.findOne({
        follower: followerUser,
        followee: followeeUser,
    });

    if(!follow){
        return res.status(404).json({
            message: "This user doesn't exist",
        });
    }

    const unfollow = await followModel.findByIdAndDelete(follow._id);

    res.status(201).json({
        message: `you successfully unfollow this user ${followerUser}`,
        unfollow
    })
}

module.exports = {
    followReq, unfollowReq
}