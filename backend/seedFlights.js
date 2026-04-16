const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Flight = require("./models/Flight");

const seedFlights = async () => {
  await connectDB();

  try {
    await Flight.deleteMany();

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    await Flight.create([
      {
        airline: "IndiGo Connect",
        flightNumber: "6E-101",
        source: "Delhi",
        destination: "Mumbai",
        departureTime: tomorrow,
        arrivalTime: new Date(tomorrow.getTime() + 2.25 * 60 * 60 * 1000),
        price: 6200,
        totalSeats: 60,
        bookedSeats: ["1A", "2B"]
      },
      {
        airline: "Air India",
        flightNumber: "AI-404",
        source: "Bengaluru",
        destination: "Kolkata",
        departureTime: tomorrow,
        arrivalTime: new Date(tomorrow.getTime() + 2.75 * 60 * 60 * 1000),
        price: 7100,
        totalSeats: 120,
        bookedSeats: ["14C"]
      },
      {
        airline: "Vistara",
        flightNumber: "UK-202",
        source: "Hyderabad",
        destination: "Goa",
        departureTime: tomorrow,
        arrivalTime: new Date(tomorrow.getTime() + 1.5 * 60 * 60 * 1000),
        price: 4800,
        totalSeats: 60,
        bookedSeats: []
      }
    ]);

    console.log("✈️ Flights seeded successfully!");
    process.exit();
  } catch (err) {
    console.error("Error seeding flights:", err);
    process.exit(1);
  }
};

seedFlights();
