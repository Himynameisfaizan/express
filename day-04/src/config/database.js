const mongoose = require('mongoose')

const connectToDb = ()=> {
  mongoose.connect(
      "mongodb+srv://fts213008_db_user:vwQIjJCgzugA1vF1@cluster0.hhh00wz.mongodb.net/start")
    .then(() => {
      console.log("Connected to db");
    });
}

module.exports = connectToDb