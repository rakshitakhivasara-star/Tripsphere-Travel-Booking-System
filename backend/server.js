const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");

const app = express();

connectDB();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "tripsphere-api" });
});

// Import routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/destinations", require("./routes/destinationRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/hotels", require("./routes/hotelRoutes"));
app.use("/api/tour-packages", require("./routes/tourPackageRoutes"));
app.use("/api/reviews", require("./routes/reviewRoutes"));
app.use("/api/guides", require("./routes/guideRoutes"));
app.use("/api/payments", require("./routes/paymentRoutes"));
app.use("/api/flights", require("./routes/flightRoutes"));
app.use("/api/tickets", require("./routes/ticketRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/transports", require("./routes/transportRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
