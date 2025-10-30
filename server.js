const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

// Load env vars
dotenv.config();

// Initialize express app ✅
const app = express();

// Middleware
app.use(express.json());
// Enable CORS for browser requests (allow all origins during development)
app.use(cors());

// Serve static files ✅
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));

// Connect to MongoDB and start server after successful connection
const connectDB = require("./config/db");

const start = async () => {
  try {
    await connectDB();
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server due to DB connection error');
    process.exit(1);
  }
};

start();
