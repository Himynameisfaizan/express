const mongoose = require("mongoose")

function connectToDB(){
    mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log('database is connected');
    }).catch(()=>{
        console.log("please coneect to db");
    })
}

module.exports = connectToDB