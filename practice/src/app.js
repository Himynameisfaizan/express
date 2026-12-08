const express = require('express')
const noteModel = require("./model/notes.model")

const app = express()
app.use(express.json())

app.post("/notes", (req, res)=>{
    const {title, description} = req.body

    
})

app.get("/", (req, res)=>{
    res.send("Hello this is Home page")
})

module.exports = app