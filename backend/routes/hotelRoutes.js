const express = require("express");
const router = express.Router();
const Hotel = require("../models/Hotel");

// Get all hotels with optional location search
router.get("/", async (req, res) => {
  try {
    let query = {};
    if (req.query.location) {
      query = { location: { $regex: req.query.location, $options: 'i' } };
    }
    const hotels = await Hotel.find(query);
    res.json(hotels);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create hotel
router.post("/", async (req, res) => {
  try {
    const newHotel = new Hotel(req.body);
    const savedHotel = await newHotel.save();
    res.status(201).json(savedHotel);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
