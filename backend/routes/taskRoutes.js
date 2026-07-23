const express = require("express");
const Board = require("../models/Board");
const Task = require("../models/Task");
const protect = require("../middleware/auth");

const router = express.Router();
router.use(protect);

async function assertBoardOwnership(boardId, userId) {
  const board = await Board.findOne({ _id: boardId, owner: userId });
  return board;
}

// @route  GET /api/tasks/board/:boardId
router.get("/board/:boardId", async (req, res) => {
  const board = await assertBoardOwnership(req.params.boardId, req.userId);
  if (!board) return res.status(404).json({ message: "Board not found" });

  const { status, priority, search } = req.query;
  const filter = { board: board._id };
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (search) filter.title = { $regex: search, $options: "i" };

  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.json(tasks);
});

// @route  POST /api/tasks
router.post("/", async (req, res) => {
  try {
    const { boardId, title, description, priority, dueDate } = req.body;
    if (!boardId || !title) {
      return res.status(400).json({ message: "boardId and title are required" });
    }

    const board = await assertBoardOwnership(boardId, req.userId);
    if (!board) return res.status(404).json({ message: "Board not found" });

    const task = await Task.create({
      board: boardId,
      title,
      description,
      priority,
      dueDate,
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: "Could not create task", error: err.message });
  }
});

// @route  PATCH /api/tasks/:id
// Used both for edits and for drag-and-drop status changes
router.patch("/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    const board = await assertBoardOwnership(task.board, req.userId);
    if (!board) return res.status(404).json({ message: "Task not found" });

    const allowed = ["title", "description", "status", "priority", "dueDate"];
    for (const key of allowed) {
      if (key in req.body) task[key] = req.body[key];
    }
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Could not update task", error: err.message });
  }
});

// @route  DELETE /api/tasks/:id
router.delete("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });

  const board = await assertBoardOwnership(task.board, req.userId);
  if (!board) return res.status(404).json({ message: "Task not found" });

  await task.deleteOne();
  res.json({ message: "Task deleted" });
});

module.exports = router;
