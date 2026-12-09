const mongoose = require("mongoose")

function connectDB(){
    mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log("database is connected")
    }).catch((err)=>{
        console.log("Something went wrong on DB", err.message)
    })
}

module.exports = connectDB