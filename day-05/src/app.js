const express = require("express");
const noteModel = require("./model/note.model");
const app = express();
app.use(express.json());

app.post("/note", async (req, res) => {
  const { title, description } = req.body;

  const note = await noteModel.create({
    title,
    description,
  });

  res.status(201).json({
    message: "note sent successfully",
    note,
  });
});

app.get("/note", async (req, res) => {
  const note = await noteModel.find();

  res.status(200).json({
    message: "notes fetched successfully",
    note,
  });
});

app.delete("/note/:id", async (req, res) => {
  const id = req.params.id;
  await noteModel.findByIdAndDelete(id);

  res.status(200).json({
    message: "note deleted successfully",
  });
});

app.patch("/note/:id", async (req, res) => {
  const { description } = req.body;
  const id = req.params.id;

 await noteModel.findByIdAndUpdate(id, { description });

  res.status(200).json({
    message: 'description updated successfully'
  })
});


module.exports = app;
