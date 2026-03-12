require("dotenv").config();
const connectToDb = require("./src/config/database")
const app = require("./src/app");

connectToDb()
const port = 3000;

app.listen(port, ()=>{
    console.log("server is running in port 3000");
});