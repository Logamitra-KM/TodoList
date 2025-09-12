const express = require('express');
const Task = require('../models/Task');
const router = express.Router();

// GET /api/tasks/:userId → fetch tasks for a user
router.get('/:userId', async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.params.userId });
    res.json(tasks);
  } catch (err) {
    console.error("❌ Fetch tasks error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// POST /api/tasks → add new task
router.post('/', async (req, res) => {
  try {
    const { text, userId } = req.body;
    const task = await Task.create({ text, userId });
    res.json(task);
  } catch (err) {
    console.error("❌ Create task error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE /api/tasks/:id → delete task
router.delete('/:id', async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error("❌ Delete task error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;   // ✅ important
