const express = require("express");
const todoModel = require("./models/todo.model")
const cors = require("cors")

const app = express();
app.use(express.json());
app.use(cors())

app.post("/todo", async (req,res)=>{
    const {title} = req.body

    const todo = await todoModel.create({
        title
    });

    res.status(201).json({
        message: 'todo created successfully',
        todo
    });

})

app.get("/todo", async (req,res)=>{
    const todo = await todoModel.find();

    res.status(200).json({
        message: "todo fetched successfully",
        todo
    });

});

app.patch("/todo/:id", async  (req,res)=>{
    const {title} = req.body
    const id = req.params.id

    const todo = await todoModel.findByIdAndUpdate(id, {title});

    res.status(200).json({
        message: "todo modified successfully",
        todo
    });
});

app.delete("/todo/:id", async (req, res)=>{
    const id = req.params.id;

    const todo = await todoModel.findByIdAndDelete(id);

    res.status(200).json({
        message: "todo deleted successfully",
        todo
    });
});

module.exports = app