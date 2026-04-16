const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Hotel = require("./models/Hotel");
const TourPackage = require("./models/TourPackage");

const hotelsData = [
  {
    name: "The Oberoi Amarvilas",
    location: "Agra, Uttar Pradesh",
    description: "Experience royal splendor with a breathtaking view of the Taj Mahal from every room.",
    pricePerNight: 45000,
    rating: 4.9,
    amenities: ["Spa", "Pool", "Free WiFi", "Taj View", "Gym"],
    image: "https://images.unsplash.com/photo-1548013146-72479768bbaa?q=80&w=2070"
  },
  {
    name: "Taj Lake Palace",
    location: "Udaipur, Rajasthan",
    description: "An iconic floating marble palace in the middle of Lake Pichola.",
    pricePerNight: 55000,
    rating: 5.0,
    amenities: ["Lake View", "Heritage stay", "Boating", "Fine Dining", "Spa"],
    image: "https://images.unsplash.com/photo-1590050752117-23a9d7fc6f9d?q=80&w=1974"
  },
  {
    name: "The Leela Palace",
    location: "New Delhi",
    description: "Luxury hotel blending modern amenities with traditional Indian hospitality.",
    pricePerNight: 22000,
    rating: 4.8,
    amenities: ["Rooftop Pool", "Spa", "Business Center", "Gourmet Dining"],
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1780"
  },
  {
    name: "JW Marriott Marquis",
    location: "Dubai, UAE",
    description: "One of the tallest hotels in the world, offering unparalleled luxury in the heart of Dubai.",
    pricePerNight: 35000,
    rating: 4.7,
    amenities: ["Pool", "Penthouse Lounge", "Full Spa", "Valet Parking"],
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070"
  },
  {
    name: "Burj Al Arab",
    location: "Dubai, UAE",
    description: "The world's most luxurious hotel, known for its sail-shaped silhouette.",
    pricePerNight: 120000,
    rating: 5.0,
    amenities: ["Private Beach", "Personal Butler", "Underwater Dining", "Helipad"],
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070"
  },
  {
    name: "Aman-i-Khas",
    location: "Ranthambore, Rajasthan",
    description: "Luxury wilderness camp on the edge of Ranthambore National Park.",
    pricePerNight: 65000,
    rating: 4.9,
    amenities: ["Safari Tours", "Organic Dining", "Outdoor Firepit", "Guided Walks"],
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=2074"
  },
  {
    name: "Ri Kynjai",
    location: "Shillong, Meghalaya",
    description: "Serene lakeside resort overlooking Umiam Lake, inspired by traditional Khasi architecture.",
    pricePerNight: 15000,
    rating: 4.6,
    amenities: ["Lake View", "Trekking", "Local Cuisine", "Spa"],
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070"
  },
  {
    name: "Wildflower Hall",
    location: "Shimla, Himachal Pradesh",
    description: "Stay in nature's lap with views of the snow-clad Himalayas.",
    pricePerNight: 32000,
    rating: 4.8,
    amenities: ["Heated Pool", "Ice Rink", "Nature Trails", "Mountain View"],
    image: "https://images.unsplash.com/photo-1495365200479-c4ed1d392724?q=80&w=2070"
  },
  {
    name: "St. Regis Mumbai",
    location: "Mumbai, Maharashtra",
    description: "The highest hotel in India, offering timeless luxury and signature butler service.",
    pricePerNight: 18000,
    rating: 4.7,
    amenities: ["Nightclub", "Shopping Mall Access", "Sky Lounge", "24/7 Butler"],
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=1932"
  },
  {
    name: "Radisson Blu Resort",
    location: "Cavelossim, Goa",
    description: "Mediterranean-style resort just steps away from the Arabian Sea.",
    pricePerNight: 12000,
    rating: 4.5,
    amenities: ["Beach Access", "Poolside Bar", "Kids Club", "Water Sports"],
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=2049"
  },
  {
    name: "The Park Hyderabad",
    location: "Hyderabad, Telangana",
    description: "A contemporary luxury hotel with futuristic design and Hussain Sagar Lake views.",
    pricePerNight: 9500,
    rating: 4.4,
    amenities: ["Infinity Pool", "Lake View", "Bar", "Design Rooms"],
    image: "https://images.unsplash.com/photo-1551882547-ff43c61f3c33?q=80&w=2070"
  },
  {
    name: "The Ritz-Carlton",
    location: "Bangalore, Karnataka",
    description: "Modern luxury with a legendary legacy in the heart of the Garden City.",
    pricePerNight: 16000,
    rating: 4.8,
    amenities: ["Spa", "Fine Dining", "City View", "Club Level"],
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070"
  },
  {
    name: "ITC Grand Chola",
    location: "Chennai, Tamil Nadu",
    description: "A tribute to the Chola dynasty architecture, offering grand living and world-class dining.",
    pricePerNight: 14000,
    rating: 4.7,
    amenities: ["Luxury Spa", "Three Pools", "Largest Convention Center", "Organic Dining"],
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1974"
  },
  {
    name: "Novotel Kolkata Hotel and Residences",
    location: "Kolkata, West Bengal",
    description: "Conveniently located luxury hotel for business and leisure travelers in New Town.",
    pricePerNight: 8500,
    rating: 4.3,
    amenities: ["Gym", "Pool", "Bar", "Residences"],
    image: "https://images.unsplash.com/photo-1521783988139-89397d761dce?q=80&w=1925"
  },
  {
    name: "Grand Hyatt Kochi Bolgatty",
    location: "Kochi, Kerala",
    description: "Waterfront resort offering views of the Vembanad Lake and city skyline.",
    pricePerNight: 13000,
    rating: 4.8,
    amenities: ["Lake View", "Conference Rooms", "Pool", "Ayurvedic Spa"],
    image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070"
  },
  {
    name: "Vivanta Madikeri",
    location: "Coorg, Karnataka",
    description: "A retreat nestled in a rainforest, offering spiritual and physical rejuvenation.",
    pricePerNight: 20000,
    rating: 4.7,
    amenities: ["Rainforest View", "Nature Trails", "Infinity Pool", "Spa"],
    image: "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?q=80&w=2071"
  },
  {
    name: "Zuri White Sands Resort & Casino",
    location: "Varca, Goa",
    description: "One of the best beach resorts in Goa with a private beach and casino.",
    pricePerNight: 17500,
    rating: 4.6,
    amenities: ["Casino", "Beach Access", "Large Pool", "Spa"],
    image: "https://images.unsplash.com/photo-1535827848711-087b27562106?q=80&w=2076"
  },
  {
    name: "The Tamara Coorg",
    location: "Coorg, Karnataka",
    description: "A nature-centric luxury resort offering plantation tours and bird watching.",
    pricePerNight: 24000,
    rating: 4.9,
    amenities: ["Plantation Walk", "Falls View", "Trekking", "Peaceful"],
    image: "https://images.unsplash.com/photo-1469796466635-455ede028abb?q=80&w=2070"
  },
  {
    name: "Ananda in the Himalayas",
    location: "Rishikesh, Uttarakhand",
    description: "A world-renowned spiritual path to health and wellness with Ayurvedic practices.",
    pricePerNight: 50000,
    rating: 5.0,
    amenities: ["Yoga", "Meditation", "Ayurveda", "Ganges View"],
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=2070"
  },
  {
    name: "Evolve Back Kabini",
    location: "Kabini, Karnataka",
    description: "Spirit of the land resort inspired by the local Kadukuruba tribe.",
    pricePerNight: 42000,
    rating: 4.9,
    amenities: ["River Safari", "Wildlife", "Tribal Village Visit", "Pool"],
    image: "https://images.unsplash.com/photo-1470075801209-17f9ec0cada6?q=80&w=1974"
  }
];

const seedModules = async () => {
  await connectDB();

  try {
    // Drop collections to clear stale indexes
    try {
      await Hotel.collection.drop();
      console.log("Hotels collection dropped.");
    } catch (e) {
      console.log("Hotels collection not found or already dropped.");
    }

    try {
      await TourPackage.collection.drop();
      console.log("TourPackages collection dropped.");
    } catch (e) {
      console.log("TourPackages collection not found or already dropped.");
    }

    // Adding Hotels
    await Hotel.insertMany(hotelsData);

    // Adding dummy Tour Packages
    await TourPackage.create({
      title: "Golden Triangle Heritage Trail",
      durationDays: 5,
      price: 28500,
      image: "https://images.unsplash.com/photo-1548013146-72479768bbaa?q=80&w=2070",
      description: "Experience Delhi, Agra, and Jaipur with guided sightseeing and premium stays.",
      highlights: ["Fort tours", "Taj Mahal visit", "Local cuisine walk"],
      includes: ["Breakfast", "Guide", "Transport", "Hotel Stay"],
      excludes: ["Flights"],
    });

    console.log("Modules seeded successfully!");
    process.exit();
  } catch (err) {
    console.error("Error seeding modules:", err);
    process.exit(1);
  }
};

seedModules();
