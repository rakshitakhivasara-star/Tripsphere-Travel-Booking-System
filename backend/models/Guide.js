const mongoose = require("mongoose");

const GuideSchema = new mongoose.Schema({
  name: { type: String, required: true },
  bio: { type: String, required: true },
  languages: [String],
  experienceYears: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  hourlyRate: { type: Number, required: true },
  contactEmail: { type: String, required: true },
  profileImage: { type: String }
});

module.exports = mongoose.model("Guide", GuideSchema);
