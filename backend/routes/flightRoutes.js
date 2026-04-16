const express = require("express");
const router = express.Router();
const Flight = require("../models/Flight");

// Search flights
router.get("/search", async (req, res) => {
  try {
    const { source, destination, date } = req.query;
    
    let query = {};
    if (source) query.source = new RegExp(source, "i");
    if (destination) query.destination = new RegExp(destination, "i");

    // Optional date filtering (matches the day)
    if (date) {
      const searchDate = new Date(date);
      const nextDate = new Date(searchDate);
      nextDate.setDate(nextDate.getDate() + 1);
      
      query.departureTime = {
        $gte: searchDate,
        $lt: nextDate
      };
    }

    const flights = await Flight.find(query);
    res.json(flights);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// All flights
router.get("/", async (req, res) => {
  try {
    const flights = await Flight.find();
    res.json(flights);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
