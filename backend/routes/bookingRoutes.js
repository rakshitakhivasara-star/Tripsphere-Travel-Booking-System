const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const { protect } = require("../middleware/authMiddleware");

// Create Booking
router.post("/", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get All Bookings
router.get("/", async (req, res) => {
  const data = await Booking.find()
    .populate("userId")
    .populate("destinationId")
    .populate("hotelId")
    .populate("tourPackageId")
    .populate("guideId");
  res.json(data);
});

// Get My Bookings
router.get("/my-bookings", protect, async (req, res) => {
  try {
    const data = await Booking.find({ userId: req.user.id })
      .populate("destinationId")
      .populate("hotelId")
      .populate("tourPackageId")
      .populate("guideId");
    res.json(data);
  } catch(err) {
    res.status(500).json({ error: err.message });
  }
});

// Reschedule Booking
router.put("/:id/reschedule", protect, async (req, res) => {
  try {
    const { checkIn, checkOut, date } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    
    // Only owner can reschedule
    if (booking.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (checkIn) booking.checkIn = checkIn;
    if (checkOut) booking.checkOut = checkOut;
    if (date) booking.date = date;
    
    await booking.save();
    res.json({ message: "Booking rescheduled successfully", booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Cancel Booking
router.delete("/:id/cancel", protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    
    // Only owner can cancel
    if (booking.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    booking.status = 'Cancelled'; // Assuming we just set a status flag, or we delete it. Let's delete it for simplicity if no status field exists.
    await Booking.deleteOne({ _id: req.params.id });
    res.json({ message: "Booking cancelled successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
