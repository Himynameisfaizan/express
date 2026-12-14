require("dotenv").config()
const connectDb = require("./src/config/database")
const app = require("./src/app")

const port = 3000
connectDb()

app.listen(port, ()=>{
    console.log(`Server is connected to port ${port}`);
})