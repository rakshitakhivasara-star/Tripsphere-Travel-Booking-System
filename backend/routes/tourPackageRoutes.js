const express = require("express");
const router = express.Router();
const TourPackage = require("../models/TourPackage");

// Get all tour packages
router.get("/", async (req, res) => {
  try {
    const packages = await TourPackage.find().populate('destination');
    res.json(packages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create tour package
router.post("/", async (req, res) => {
  try {
    const newPackage = new TourPackage(req.body);
    const savedPackage = await newPackage.save();
    res.status(201).json(savedPackage);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
