const express = require("express");
const router = express.Router();
const Transport = require("../models/Transport");

// Get all transport options (with filters)
router.get("/", async (req, res) => {
  try {
    const { type, source, destination, city } = req.query;
    let query = {};
    if (type) query.type = type;
    if (source) query.source = new RegExp(source, 'i');
    if (destination) query.destination = new RegExp(destination, 'i');
    if (city) query.city = new RegExp(city, 'i');

    const transports = await Transport.find(query);
    res.json(transports);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create transport (Admin only potentially, but public for now for seeding)
router.post("/", async (req, res) => {
  try {
    const transport = new Transport(req.body);
    await transport.save();
    res.status(201).json(transport);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
