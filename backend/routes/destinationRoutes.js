const express = require("express");
const router = express.Router();
const Destination = require("../models/Destination");

const pexelsImage = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// Force city-accurate hero images for known destinations even if DB contains older values.
const DESTINATION_IMAGE_OVERRIDES = {
  srinagar: pexelsImage(15788879), // Dal Lake in Srinagar
  varanasi: pexelsImage(28556187), // Ganga Aarti at Varanasi ghats
};

const applyDestinationImageOverride = (destination) => {
  if (!destination || !destination.name) return destination;
  const key = String(destination.name).trim().toLowerCase();
  const override = DESTINATION_IMAGE_OVERRIDES[key];
  return override ? { ...destination, image: override } : destination;
};

// CREATE (Add Destination)
router.post("/", async (req, res) => {
  try {
    const dest = new Destination(req.body);
    await dest.save();
    res.json(dest);
  } catch (err) {
    res.status(500).json(err);
  }
});

// READ (Get All Destinations)
router.get("/", async (req, res) => {
  try {
    const { q, limit } = req.query;
    const query = {};

    if (q) {
      query.$or = [
        { name: { $regex: q, $options: "i" } },
        { country: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } }
      ];
    }

    const parsedLimit = Number(limit);
    const data = await Destination.find(query)
      .sort({ createdAt: 1 })
      .lean()
      .limit(Number.isFinite(parsedLimit) && parsedLimit > 0 ? parsedLimit : 50);

    res.json(data.map(applyDestinationImageOverride));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ (Get Single Destination)
router.get("/:id", async (req, res) => {
  try {
    const data = await Destination.findById(req.params.id).lean();
    if (!data) {
      return res.status(404).json({ error: "Destination not found" });
    }
    res.json(applyDestinationImageOverride(data));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const updated = await Destination.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Destination.findByIdAndDelete(req.params.id);
    res.json("Deleted successfully");
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
