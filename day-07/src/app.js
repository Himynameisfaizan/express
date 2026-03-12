const express = require("express");
const authRouter = require("./routes/auth.routes")
const userModel = require("./models/user.model")

const app = express();
app.use(express.json());
app.use("/api/auth", authRouter);


app.get("/user", (req,res)=>{
    res.json({
        message: "you are doing very well"
    })
})

// app.post("/user", )

module.exports = app