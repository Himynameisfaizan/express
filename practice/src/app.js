const express = require("express")
const authRouter = require("./routes/auth.routes")
const noteModel = require("./models/note.model")
const cookieParser = require("cookie-parser")

const app = express()
app.use(express.json())
app.use(cookieParser())

app.use("/api", authRouter)

module.exports = app