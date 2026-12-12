const express = require("express")
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken")

const authRouter = express.Router()

authRouter.post("/register", async (req, res)=>{
    const { name, email, password } = req.body

    const isExist = await userModel.findOne({email})

    if(isExist){
        return res.status(401).json({
            message: "This is mail is already exist"
        })
    }

    const user = await userModel.create({
        name, email, password
    })

    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET)

    res.cookie("JWT_toke", token)

    res.status(201).json({
        message: "User register successfully",
        user,
        token
    })

})

module.exports = authRouter