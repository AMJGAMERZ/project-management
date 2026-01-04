const express = require("express");
const router = express.Router();

/* TEMP TASK DATA */
let tasks = [];

/* GET ALL TASKS */
router.get("/", (req, res) => {
  res.json(tasks);
});

/* CREATE TASK */
router.post("/", (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title required" });
  }

  const newTask = {
    id: Date.now(),
    title,
    description: description || "",
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

/* DELETE TASK */
router.delete("/:id", (req, res) => {
  tasks = tasks.filter(t => t.id !== Number(req.params.id));
  res.json({ message: "Task deleted" });
});

module.exports = router;
