const connectDB = require("./config/db");
const User = require("./models/user");

const seedAdminUser = async () => {
  await connectDB();

  try {
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: "admin@tripsphere.com" });
    
    if (existingAdmin) {
      console.log("✅ Admin user already exists!");
      console.log("   Email: admin@tripsphere.com");
      console.log("   Password: AdminPassword123");
      process.exit();
    }

    // Create new admin user
    const adminUser = await User.create({
      name: "Admin User",
      email: "admin@tripsphere.com",
      mobile: "9999999999",
      password: "AdminPassword123",
      isVerified: true,
      role: "admin",
      address: "TripSphere HQ",
      profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=60"
    });

    console.log("✅ Admin user created successfully!");
    console.log("   Email: admin@tripsphere.com");
    console.log("   Password: AdminPassword123");
    console.log("   Role: admin");
    process.exit();
  } catch (err) {
    console.error("Error seeding admin user:", err);
    process.exit(1);
  }
};

seedAdminUser();
