const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser()); // Enable parsing of cookies
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173", // Allow frontend origin
  credentials: true // Crucial for sending httpOnly cookies
}));

// Global Mongoose Configuration
mongoose.set('bufferCommands', false); // Disable buffering globally

// Connect MongoDB & Start Server
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/taskdb";

console.log("Attempting to connect to MongoDB...");

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1);
  });

// Routes
app.get("/", (req, res) => res.json({ message: "Task API is running" }));
app.get("/health", (req, res) => res.json({ status: "UP" }));

// Register Authentication and Task Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));