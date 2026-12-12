const express = require("express")
const userModel = require("../models/user.model");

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

    res.status(201).json({
        message: "User register successfully",
        user
    })

})

module.exports = authRouter