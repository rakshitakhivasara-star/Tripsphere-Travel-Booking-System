const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: false },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'INR' },
  status: { type: String, enum: ['Pending', 'Completed', 'Failed', 'Refunded'], default: 'Pending' },
  transactionId: { type: String, unique: true },
  paymentMethod: { type: String, enum: ['CreditCard', 'PayPal', 'Crypto', 'BankTransfer', 'card', 'upi', 'netbanking', 'cod'] },
  processedAt: { type: Date }
});

module.exports = mongoose.model("Payment", PaymentSchema);
