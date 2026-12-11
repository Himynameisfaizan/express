const express = require("express")
const noteModel = require("./model/note.model")
const authRouter = require("./routes/auth.routes")

const app = express()
app.use(express.json())

app.use("/api/auth", authRouter);

app.post("/notes", async (req, res)=>{
    const { title, description } = req.body

    const note = await noteModel.create({
        title, description
    })

    res.status(201).json({
        message: "note created successfully",
        note
    })
})

module.exports = app