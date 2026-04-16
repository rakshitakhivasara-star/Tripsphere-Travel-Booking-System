const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");

const formatCurrencyINR = (amount) => `Rs. ${Number(amount || 0).toLocaleString('en-IN')}`;

// Get all payments for an admin/general view
router.get("/", async (req, res) => {
  try {
    const payments = await Payment.find().populate('user', 'name email').populate('booking');
    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Process a payment
router.post("/process", async (req, res) => {
  try {
    const { user, booking, amount, paymentMethod } = req.body;
    
    // Simulate payment processing logic here...
    const transactionId = `txn_${Math.random().toString(36).substr(2, 9)}`;

    const newPayment = new Payment({
      user,
      booking,
      amount,
      paymentMethod,
      status: 'Completed',
      transactionId,
      processedAt: new Date()
    });

    const savedPayment = await newPayment.save();

    // Create a Booking Confirmation Notification
    const Notification = require('../models/Notification');
    if (user) {
      await Notification.create({
        user,
        type: 'Booking Confirmation',
        title: 'Booking Confirmed!',
        message: `Your payment of ${formatCurrencyINR(amount)} was successful. Transaction ID: ${transactionId}. Your booking is confirmed.`,
        relatedId: booking || null
      });
    }

    res.status(201).json(savedPayment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
