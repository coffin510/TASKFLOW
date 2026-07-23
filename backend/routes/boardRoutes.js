const express = require("express");
const Board = require("../models/Board");
const Task = require("../models/Task");
const protect = require("../middleware/auth");

const router = express.Router();
router.use(protect);

// @route  GET /api/boards
router.get("/", async (req, res) => {
  const boards = await Board.find({ owner: req.userId }).sort({ createdAt: -1 });
  res.json(boards);
});

// @route  POST /api/boards
router.post("/", async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });

    const board = await Board.create({ title, description, owner: req.userId });
    res.status(201).json(board);
  } catch (err) {
    res.status(500).json({ message: "Could not create board", error: err.message });
  }
});

// @route  GET /api/boards/:id
router.get("/:id", async (req, res) => {
  const board = await Board.findOne({ _id: req.params.id, owner: req.userId });
  if (!board) return res.status(404).json({ message: "Board not found" });
  res.json(board);
});

// @route  DELETE /api/boards/:id
router.delete("/:id", async (req, res) => {
  const board = await Board.findOneAndDelete({ _id: req.params.id, owner: req.userId });
  if (!board) return res.status(404).json({ message: "Board not found" });

  await Task.deleteMany({ board: board._id });
  res.json({ message: "Board deleted" });
});

module.exports = router;
