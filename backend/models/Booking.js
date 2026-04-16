const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  destinationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Destination"
  },
  hotelId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Hotel"
  },
  tourPackageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "TourPackage"
  },
  guideId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Guide"
  },
  bookingType: {
    type: String,
    enum: ["destination", "hotel", "tour-package", "guide", "transport"],
    default: "hotel"
  },
  date: String,
  checkIn: String,
  checkOut: String,
  persons: Number,
  totalPrice: Number,
  transactionId: String,
  status: {
    type: String,
    enum: ["Pending", "Confirmed", "Cancelled", "Completed"],
    default: "Confirmed"
  }
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);
