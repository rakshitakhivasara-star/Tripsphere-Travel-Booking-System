const mongoose = require("mongoose");

const HotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  description: { type: String },
  pricePerNight: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  amenities: [String],
  image: { type: String }
});

module.exports = mongoose.model("Hotel", HotelSchema);
