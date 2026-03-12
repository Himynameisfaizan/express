const mongoose = require("mongoose");

function connectToDb() {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("connect to DB");
    })
    .catch(() => {
      console.log("something went wrong");
    });
}

module.exports = connectToDb;
