const mongoose = require("mongoose");

const TourPackageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination' },
  durationDays: { type: Number, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  highlights: [String],
  includes: [String],
  excludes: [String],
  offer: String,
  itinerary: [{
    day: Number,
    title: String,
    activities: String
  }],
  image: String
});

module.exports = mongoose.model("TourPackage", TourPackageSchema);
