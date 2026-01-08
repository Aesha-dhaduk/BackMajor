const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require('dotenv').config();

const app = express();

// Enhanced CORS configuration
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:3001'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route to verify server is working
app.get('/test', (req, res) => {
  res.json({
    message: 'Backend server is running!',
    timestamp: new Date().toISOString(),
    port: process.env.PORT || 9090
  });
});

// Routes
const UserRoute = require("./Routes/User");
const ProductRoute = require("./Routes/Product");
const CartRoute = require("./Routes/Cart");
const ReservationRoute = require("./Routes/Reservation");
const ContactRoute = require("./Routes/Contact");

app.use("/user", UserRoute);
app.use("/product", ProductRoute);
app.use("/cart", CartRoute);
app.use("/reservation", ReservationRoute);
app.use("/contact", ContactRoute);

// MongoDB connection with better error handling
mongoose.connect(process.env.DB_CONNECTION_STRING)
  .then(() => {
    console.log("✅ DB CONNECTED SUCCESSFULLY");
    console.log(`🚀 Server running on port ${process.env.PORT || 9090}`);
    console.log(`🌐 Test endpoint: http://localhost:${process.env.PORT || 9090}/test`);
  })
  .catch((err) => {
    console.error("❌ DB CONNECTION FAILED:", err.message);
    console.log("🔧 Check your MongoDB connection string in .env file");
    console.log("🔧 Make sure MongoDB is running");
    process.exit(1);
  });

const PORT = process.env.PORT || 9090;
app.listen(PORT, () => {
  console.log(`🚀 Server started successfully on port ${PORT}`);
  console.log(`🌐 Available endpoints:`);
  console.log(`   POST http://localhost:${PORT}/user/register`);
  console.log(`   POST http://localhost:${PORT}/user/login`);
  console.log(`   GET  http://localhost:${PORT}/test`);
});
