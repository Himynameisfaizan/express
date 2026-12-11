const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
    name:String,
    email:{
        type:String,
        unique: [true, "This mail is already exist"]
    },
    password:String,
})

const userModel = mongoose.model("users", userSchema)

module.exports = userModel