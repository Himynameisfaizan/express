const express = require("express")
const authRouter = express.Router()
const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")

authRouter.post("/auth/register", async (req, res)=>{
    const { name, email, password } = req.body

    const isExist = await userModel.findOne({ email })

    if(isExist){
        return res.status(401).json({
            message: "This mail is already exist",
        })
    }

    const user = await userModel.create({
        name, email, password
    })

    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        message: "User register successfully",
        user,
        token
    })

})

authRouter.post("/auth/login", async (req, res)=>{
    const { email, password } = req.body

    const user = await userModel.findOne({ email })

    if(!user){
        return res.status(404).json({
            message: "This mail doesn't exist"
        })
    }

    const passwordMatch = user.password === password

    if(!passwordMatch){
        return res.status(404).json({
            message: "Invalid password"
        })
    }

    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET)

    res.cookie("jwt_token", token)

    res.status(201).json({
        message: "User logged in",
        user
    })
})

module.exports = authRouter