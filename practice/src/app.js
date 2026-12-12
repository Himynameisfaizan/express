const express = require("express")
const authRouter = require("./routes/auth.route");
const noteModel = require("./models/note.model")
const cookieParser = require("cookie-parser")

const app = express()
app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", authRouter)

app.post("/notes", async (req, res)=>{
    const { title, description } = req.body

    const note = await noteModel.create({
        title, description
    })

    res.status(201).json({
        message: "Note created successfully",
        note
    })
})

module.exports = app