const express = require("express");
const router = express.Router();
const Review = require("../models/Review");

// Get reviews for a specific target
router.get("/:targetType/:targetId", async (req, res) => {
  try {
    const reviews = await Review.find({ 
      targetType: req.params.targetType, 
      targetId: req.params.targetId 
    }).populate('user', 'name');
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create review
router.post("/", async (req, res) => {
  try {
    const newReview = new Review(req.body);
    const savedReview = await newReview.save();

    const allTargetReviews = await Review.find({ targetType: req.body.targetType, targetId: req.body.targetId });
    const avgRating = allTargetReviews.reduce((acc, curr) => acc + curr.rating, 0) / allTargetReviews.length;

    let TargetModel;
    if (req.body.targetType === 'Hotel') TargetModel = require('../models/Hotel');
    else if (req.body.targetType === 'TourPackage') TargetModel = require('../models/TourPackage');
    else if (req.body.targetType === 'Destination') TargetModel = require('../models/Destination');

    if (TargetModel) {
       await TargetModel.findByIdAndUpdate(req.body.targetId, { rating: Number(avgRating.toFixed(1)) });
    }

    res.status(201).json(savedReview);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
