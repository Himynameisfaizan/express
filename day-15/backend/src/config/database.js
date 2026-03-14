const mongoose = require("mongoose");

function connectToDb() {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("database is connected");
    })
    .catch(() => {
      console.log("somethingwent wrong in database ");
    });
}

module.exports = connectToDb;
