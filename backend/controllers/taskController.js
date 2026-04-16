const Task = require("../models/taskModels");


// ✅ CREATE TASK
const createTask = async (req, res) => {
  const { title, description } = req.body;

  const task = await Task.create({
    title,
    description,
    user: req.user._id
  });

  res.status(201).json(task);
};


// ✅ GET TASKS
const getTasks = async (req, res) => {
  let tasks;

  if (req.user.role === "admin") {
    // Admin → all tasks
    tasks = await Task.find().populate("user", "name email");
  } else {
    // User → only their tasks
    tasks = await Task.find({ user: req.user._id });
  }

  res.json(tasks);
};


// ✅ UPDATE TASK
const updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  // Only owner or admin
  if (
    task.user.toString() !== req.user._id.toString() &&
    req.user.role !== "admin"
  ) {
    return res.status(403).json({ message: "Not allowed" });
  }

  task.title = req.body.title || task.title;
  task.description = req.body.description || task.description;

  const updated = await task.save();
  res.json(updated);
};


// ✅ DELETE TASK
const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  if (
    task.user.toString() !== req.user._id.toString() &&
    req.user.role !== "admin"
  ) {
    return res.status(403).json({ message: "Not allowed" });
  }

  await task.deleteOne();

  res.json({ message: "Task deleted" });
};

module.exports={
    createTask,
    getTasks,
    updateTask,
    deleteTask
}