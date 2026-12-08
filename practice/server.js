require("dotenv").config();
const connectDB =  require("./src/config/database")
const app = require("./src/app")

connectDB()

const port = 3000

app.listen(port, ()=>{
    console.log(`Server is running in port ${port}`)
})