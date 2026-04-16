const connectDB = require("./config/db");
const Destination = require("./models/Destination");
const indiaDestinations = require("./data/indiaDestinations");

const seedDestinations = async () => {
  await connectDB();

  try {
    await Destination.deleteMany();
    await Destination.insertMany(indiaDestinations);

    console.log(`Seeded ${indiaDestinations.length} India destinations successfully.`);
    process.exit();
  } catch (err) {
    console.error("Error seeding destinations:", err);
    process.exit(1);
  }
};

seedDestinations();
