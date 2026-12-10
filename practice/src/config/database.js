const mongoose = require("mongoose")

function connectDB(){
    mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log(`Database is connected`);
    }).catch(()=>{
        console.log('Something went wrong');
    })
}

module.exports = connectDB