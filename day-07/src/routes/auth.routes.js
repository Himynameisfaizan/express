const express = require("express");
const userModel = require("../models/user.model.js")
const authRouter = express.Router();

authRouter.post("/register", async(req,res)=>{
    const {name, email, password} = req.body

    const emialAlreadyExists = await userModel.findOne({email})

    if(emialAlreadyExists){
    res.status(409).json({
        message: "with this email user is already exist"
    });
    }

   const user = await userModel.create({
        name,email,password
    });

    res.status(201).json({
        message:'user register successfully',
        user
    })
})

module.exports = authRouter