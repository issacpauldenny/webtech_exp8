const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Notice = require("../models/Notice");

// Middleware to verify token
const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");
    const token =
      authHeader && authHeader.startsWith("Bearer ")
        ? authHeader.slice(7)
        : null;
    if (!token) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

// Create new notice
router.post("/", authMiddleware, async (req, res) => {
  try {
    const notice = new Notice({
      ...req.body,
      author: req.userId,
    });
    await notice.save();
    res.status(201).json(notice);
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error creating notice", error: error.message });
  }
});

// Get all notices
router.get("/", async (req, res) => {
  try {
    const notices = await Notice.find()
      .sort({ createdAt: -1 })
      .populate("author", "username");
    res.json(notices);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching notices", error: error.message });
  }
});

// Get single notice
router.get("/:id", async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id).populate(
      "author",
      "username",
    );
    if (!notice) {
      return res.status(404).json({ message: "Notice not found" });
    }
    res.json(notice);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching notice", error: error.message });
  }
});

// Update notice
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const notice = await Notice.findOneAndUpdate(
      { _id: req.params.id, author: req.userId },
      req.body,
      { new: true },
    );
    if (!notice) {
      return res
        .status(404)
        .json({ message: "Notice not found or unauthorized" });
    }
    res.json(notice);
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error updating notice", error: error.message });
  }
});

// Delete notice
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const notice = await Notice.findOneAndDelete({
      _id: req.params.id,
      author: req.userId,
    });
    if (!notice) {
      return res
        .status(404)
        .json({ message: "Notice not found or unauthorized" });
    }
    res.json({ message: "Notice deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting notice", error: error.message });
  }
});

module.exports = router;
