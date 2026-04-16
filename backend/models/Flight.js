const mongoose = require("mongoose");

const FlightSchema = new mongoose.Schema({
  airline: { type: String, required: true },
  flightNumber: { type: String, required: true, unique: true },
  source: { type: String, required: true },
  destination: { type: String, required: true },
  departureTime: { type: Date, required: true },
  arrivalTime: { type: Date, required: true },
  price: { type: Number, required: true },
  // Seat map: simple array of seat numbers that are booked
  bookedSeats: { type: [String], default: [] },
  totalSeats: { type: Number, default: 60 }
});

module.exports = mongoose.model("Flight", FlightSchema);
