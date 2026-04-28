import userModel from "../models/user.model.js";

export async function userRegister(req, res) { 
    const { name, email, password } = req.body

    const isExist = await userModel.findOne(email)

    
}


