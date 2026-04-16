const express = require("express");
const router = express.Router();
const Guide = require("../models/Guide");

// Get all guides
router.get("/", async (req, res) => {
  try {
    const guides = await Guide.find();
    res.json(guides);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create guide
router.post("/", async (req, res) => {
  try {
    const newGuide = new Guide(req.body);
    const savedGuide = await newGuide.save();
    res.status(201).json(savedGuide);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get specific guide
router.get("/:id", async (req, res) => {
  try {
    const guide = await Guide.findById(req.params.id);
    if (!guide) return res.status(404).json({ msg: "Guide not found" });
    res.json(guide);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
