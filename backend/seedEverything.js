const mongoose = require("mongoose");
const connectDB = require("./config/db");

// Models
const User = require("./models/user");
const Destination = require("./models/Destination");
const Flight = require("./models/Flight");
const Hotel = require("./models/Hotel");
const TourPackage = require("./models/TourPackage");
const Guide = require("./models/Guide");
const Transport = require("./models/Transport");

const indiaDestinations = require("./data/indiaDestinations");

const seedEverything = async () => {
  await connectDB();

  try {
    // 1. Clear Collections
    await User.deleteMany();
    await Destination.deleteMany();
    await Flight.deleteMany();
    await Hotel.deleteMany();
    await TourPackage.deleteMany();
    await Guide.deleteMany();
    await Transport.deleteMany();
    console.log("🧹 Collections cleared.");

    // 2. Seed Admin & Users
    await User.create([
      {
        name: "Admin User",
        email: "admin@tripsphere.com",
        mobile: "9999999999",
        password: "AdminPassword123",
        isVerified: true,
        role: "admin",
        address: "TripSphere HQ",
        profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=60"
      },
      {
        name: "Test User",
        email: "user@test.com",
        mobile: "8888888888",
        password: "UserPassword123",
        isVerified: true,
        role: "user",
        address: "Bengaluru, India"
      }
    ]);
    console.log("👤 Users seeded.");

    // 3. Seed Destinations
    await Destination.insertMany(indiaDestinations);
    console.log("📍 Destinations seeded.");

    // 4. Seed Flights
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    await Flight.create([
      { airline: "IndiGo", flightNumber: "6E-101", source: "Delhi", destination: "Mumbai", departureTime: tomorrow, arrivalTime: new Date(tomorrow.getTime() + 2*3600000), price: 5500 },
      { airline: "Air India", flightNumber: "AI-202", source: "Mumbai", destination: "Goa", departureTime: tomorrow, arrivalTime: new Date(tomorrow.getTime() + 1.5*3600000), price: 4200 },
      { airline: "Vistara", flightNumber: "UK-303", source: "Bengaluru", destination: "Delhi", departureTime: tomorrow, arrivalTime: new Date(tomorrow.getTime() + 2.5*3600000), price: 6800 }
    ]);
    console.log("✈️ Flights seeded.");

    // 5. Seed Hotels
    await Hotel.create([
      {
        name: "The Oberoi Amarvilas",
        location: "Agra, Uttar Pradesh",
        description: "Taj Mahal view from every room.",
        pricePerNight: 45000,
        rating: 4.9,
        amenities: ["Spa", "Pool", "Taj View"],
        image: "https://images.unsplash.com/photo-1548013146-72479768bbaa?q=80&w=2070"
      },
      {
        name: "Taj Lake Palace",
        location: "Udaipur, Rajasthan",
        description: "Floating marble palace.",
        pricePerNight: 55000,
        rating: 5.0,
        amenities: ["Lake View", "Heritage"],
        image: "https://images.unsplash.com/photo-1590050752117-23a9d7fc6f9d?q=80&w=1974"
      }
    ]);
    console.log("🏨 Hotels seeded.");

    // 6. Seed Tour Packages
    const dests = await Destination.find().limit(2);
    await TourPackage.create([
      {
        title: "Golden Triangle Special",
        destination: dests[0]._id,
        durationDays: 5,
        price: 25000,
        description: "Heritage tour of Delhi, Agra, Jaipur.",
        highlights: ["Taj Mahal", "Amer Fort"],
        includes: ["Hotel", "Guide"],
        image: "https://images.unsplash.com/photo-1564507595616-b309f905085e?q=80&w=2070"
      }
    ]);
    console.log("🏝️ Packages seeded.");

    // 7. Seed Guides
    await Guide.create([
      {
        name: "Ananya Mehta",
        bio: "Culture & Food expert.",
        languages: ["English", "Hindi"],
        experienceYears: 8,
        rating: 4.9,
        hourlyRate: 1500,
        contactEmail: "ananya@guide.com",
        profileImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
      }
    ]);
    console.log("👨‍🏫 Guides seeded.");

    // 8. Seed Transports
    await Transport.create([
      { type: 'Bus', name: 'Volvo AC Sleeper', source: 'Delhi', destination: 'Manali', departureTime: '09:00 PM', arrivalTime: '07:00 AM', price: 1200, availableSeats: 25 },
      { type: 'Train', name: 'Rajdhani Express', source: 'Mumbai', destination: 'Delhi', departureTime: '04:00 PM', arrivalTime: '08:00 AM', price: 3500, availableSeats: 15 },
      { type: 'Cab', name: 'Swift Dezire', city: 'Delhi', vehicleType: 'Sedan', price: 15, description: 'Reliable local cab' },
      { type: 'Rental', name: 'Mahindra Thar', city: 'Goa', vehicleType: 'SUV', price: 3500, description: 'Perfect for Goa roads' }
    ]);
    console.log("🚗 Transports seeded.");

    console.log("\n✅ ALL MODULES SEEDED PROPERLY!");
    process.exit();
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
};

seedEverything();
