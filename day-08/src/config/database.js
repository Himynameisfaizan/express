const mongoose = require("mongoose");

async function connnectToDb(){
    await mongoose.connect(process.env.MONGO_URI)
    console.log('database is connect');
    
}

module.exports = connnectToDb