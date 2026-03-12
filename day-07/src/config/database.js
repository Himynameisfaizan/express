const mongoose = require("mongoose");

function connectToDb(){
    mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log('Database is connected');
    }).catch(()=>{
        console.log('please connect the databse');
    })
}

module.exports = connectToDb