require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { initDatabase } = require("./config/initDb");
const errorHandler = require("./middleware/errorHandler");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require("./routes/authRoutes");
const addressRoutes = require("./routes/addressRoutes");
const restaurantRoutes = require("./routes/restaurantRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const favoriteRoutes = require("./routes/favoriteRoutes");
const searchRoutes = require("./routes/searchRoutes");
const restaurantPartnerRoutes = require("./routes/restaurantPartnerRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/addresses", addressRoutes);
app.use("/api/restaurants", restaurantRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/restaurant", restaurantPartnerRoutes);

// Health check
app.get("/health", (req, res) => {
  res.send({ success: true, message: "Food Delivery API is running" });
});

// Error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  // Verify environment variables
  if (!process.env.JWT_SECRET) {
    console.error('❌ ERROR: JWT_SECRET is not defined in .env file');
    process.exit(1);
  }
  console.log('✅ JWT_SECRET loaded successfully');
  
  await initDatabase();
  app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
    console.log(`🔗 Health check: http://localhost:${PORT}/health`);
  });
};

startServer();
