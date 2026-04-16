const express = require("express");
const router = express.Router();
const User = require("../models/user");
const Booking = require("../models/Booking");
const TourPackage = require("../models/TourPackage");
const Destination = require("../models/Destination");
const { protect, admin } = require("../middleware/authMiddleware");

// =======================
// OVERVIEW & STATS
// =======================
router.get("/stats", protect, admin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalPackages = await TourPackage.countDocuments();
    
    // Revenue mock calculation: in a real app would sum up completed payment amounts
    const bookings = await Booking.find();
    let totalRevenue = 0;
    bookings.forEach(b => {
      totalRevenue += (b.totalPrice || 0);
    });

    res.json({
      totalUsers,
      totalBookings,
      totalPackages,
      totalRevenue
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// =======================
// MANAGE USERS
// =======================
router.get("/users", protect, admin, async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/users/:id/role", protect, admin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    
    user.role = req.body.role;
    await user.save();
    res.json({ message: "User role updated successfully", user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/users/:id", protect, admin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    await user.deleteOne();
    res.json({ message: "User removed" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// =======================
// MONITOR BOOKINGS
// =======================
router.get("/bookings", protect, admin, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("userId", "name email")
      .populate("destinationId", "name")
      .populate("hotelId", "name")
      .populate("tourPackageId", "title")
      .populate("guideId", "name")
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/bookings/:id/status", protect, admin, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    booking.status = req.body.status;
    await booking.save();
    res.json({ message: "Booking status updated", booking });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// =======================
// MANAGE PACKAGES
// =======================

// Add Tour Package
router.post("/packages", protect, admin, async (req, res) => {
  try {
    const newPackage = new TourPackage(req.body);
    const savedPackage = await newPackage.save();
    res.status(201).json(savedPackage);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update Tour Package Price & Offer
router.put("/packages/:id", protect, admin, async (req, res) => {
  try {
    const pkg = await TourPackage.findById(req.params.id);
    if (!pkg) return res.status(404).json({ message: "Package not found" });

    // Update dynamically requested fields
    const updates = Object.keys(req.body);
    updates.forEach((update) => (pkg[update] = req.body[update]));
    
    await pkg.save();
    res.json({ message: "Package updated successfully", package: pkg });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete("/packages/:id", protect, admin, async (req, res) => {
  try {
    const pkg = await TourPackage.findById(req.params.id);
    if (!pkg) return res.status(404).json({ message: "Package not found" });
    
    await pkg.deleteOne();
    res.json({ message: "Package removed" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
