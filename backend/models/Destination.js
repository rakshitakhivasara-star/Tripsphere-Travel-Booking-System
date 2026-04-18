const mongoose = require("mongoose");

const destinationSchema = new mongoose.Schema({
  name: String,
  country: String,
  description: String,
  image: String,
  fallbackColor: String,
  price: Number,
  rating: Number,
  bestTime: String,
  highlights: [String],
  quickInfo: String
}, { timestamps: true });

module.exports = mongoose.model("Destination", destinationSchema);
