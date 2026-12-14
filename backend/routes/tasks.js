const router = require("express").Router();
const Task = require("../models/Task");
const protect = require("../middleware/authMiddleware");

/* =========================
   ANALYTICS SUMMARY
========================= */
router.get("/analytics/summary", protect, async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user });

    const yet = tasks.filter((t) => t.status === "yet").length;
    const progress = tasks.filter((t) => t.status === "progress").length;
    const completed = tasks.filter((t) => t.status === "completed").length;

    res.json({
      yet,
      progress,
      completed,
    });
  } catch (err) {
    console.error("Analytics error:", err);
    res.status(500).json({ message: "Analytics failed" });
  }
});

/* =========================
   CREATE TASK
========================= */
router.post("/", protect, async (req, res) => {
  try {
    const { title, status, priority, dueDate } = req.body;

    const newTask = new Task({
      userId: req.user,
      title,
      status: status || "yet",
      priority: priority || "medium",
      dueDate: dueDate || null,
    });

    await newTask.save();
    res.json(newTask);
  } catch (err) {
    console.error("Create task error:", err);
    res.status(500).json({ message: "Task creation failed" });
  }
});

/* =========================
   GET ALL TASKS
========================= */
router.get("/", protect, async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user });
    res.json(tasks);
  } catch (err) {
    console.error("Fetch tasks error:", err);
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
});

/* =========================
   UPDATE TASK
========================= */
router.put("/:id", protect, async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedTask);
  } catch (err) {
    console.error("Update task error:", err);
    res.status(500).json({ message: "Update failed" });
  }
});

/* =========================
   DELETE TASK
========================= */
router.delete("/:id", protect, async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch (err) {
    console.error("Delete task error:", err);
    res.status(500).json({ message: "Delete failed" });
  }
});

module.exports = router;