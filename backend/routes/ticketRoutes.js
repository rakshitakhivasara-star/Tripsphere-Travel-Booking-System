const express = require("express");
const router = express.Router();
const Flight = require("../models/Flight");
const FlightTicket = require("../models/FlightTicket");
const { protect } = require("../middleware/authMiddleware");

// Book a flight and generate e-ticket
router.post("/book", protect, async (req, res) => {
  try {
    const { flightId, seatNumber } = req.body;

    const flight = await Flight.findById(flightId);
    if (!flight) return res.status(404).json({ message: "Flight not found" });

    if (flight.bookedSeats.includes(seatNumber)) {
      return res.status(400).json({ message: "Seat already booked. Please refresh and select another seat." });
    }

    // Generate unique ticket number
    const ticketNumber = "TRP-FL-" + Math.floor(1000000 + Math.random() * 9000000);

    const ticket = new FlightTicket({
      user: req.user.id,
      flight: flightId,
      seatNumber,
      ticketNumber,
      totalFare: flight.price
    });

    await ticket.save();

    // Mark seat as booked in Flight schema
    flight.bookedSeats.push(seatNumber);
    await flight.save();

    // Re-fetch ticket with populated flight details for E-Ticket generation
    const populatedTicket = await FlightTicket.findById(ticket._id).populate("flight").populate("user", "name email");

    res.status(201).json({
      message: "Flight booked successfully!",
      ticket: populatedTicket
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user tickets
router.get("/my-tickets", protect, async (req, res) => {
  try {
    const tickets = await FlightTicket.find({ user: req.user.id }).populate("flight");
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Reschedule ticket (Wait list process/change seat)
router.put("/:id/reschedule", protect, async (req, res) => {
  try {
    const { seatNumber } = req.body;
    const ticket = await FlightTicket.findById(req.params.id).populate("flight");
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    if (ticket.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Release old seat
    ticket.flight.bookedSeats = ticket.flight.bookedSeats.filter(s => s !== ticket.seatNumber);
    // Bind new seat
    ticket.flight.bookedSeats.push(seatNumber);
    await ticket.flight.save();

    ticket.seatNumber = seatNumber;
    await ticket.save();

    res.json({ message: "Flight rescheduled/seat changed successfully", ticket });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Cancel Ticket
router.delete("/:id/cancel", protect, async (req, res) => {
  try {
    const ticket = await FlightTicket.findById(req.params.id).populate("flight");
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    if (ticket.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Release seat
    ticket.flight.bookedSeats = ticket.flight.bookedSeats.filter(s => s !== ticket.seatNumber);
    await ticket.flight.save();

    await FlightTicket.deleteOne({ _id: req.params.id });
    res.json({ message: "Flight ticket cancelled successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
