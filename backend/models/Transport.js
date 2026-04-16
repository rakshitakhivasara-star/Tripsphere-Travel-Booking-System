const mongoose = require("mongoose");

const TransportSchema = new mongoose.Schema({
  type: { type: String, enum: ['Cab', 'Bus', 'Train', 'Rental'], required: true },
  name: { type: String, required: true },
  source: { type: String },
  destination: { type: String },
  departureTime: { type: String },
  arrivalTime: { type: String },
  price: { type: Number, required: true },
  availableSeats: { type: Number },
  city: { type: String }, // For Local Cab/Rental
  vehicleType: { type: String }, // Sedan, SUV, etc.
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("Transport", TransportSchema);
