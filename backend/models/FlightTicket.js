const mongoose = require("mongoose");

const FlightTicketSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  flight: { type: mongoose.Schema.Types.ObjectId, ref: 'Flight', required: true },
  seatNumber: { type: String, required: true },
  ticketNumber: { type: String, required: true, unique: true },
  totalFare: { type: Number, required: true },
  bookingDate: { type: Date, default: Date.now },
  status: { type: String, enum: ['Confirmed', 'Cancelled'], default: 'Confirmed' }
});

module.exports = mongoose.model("FlightTicket", FlightTicketSchema);
