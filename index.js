// index.js - Backend entry point
console.log("🔥 Backend script started");

const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

// Load .env variables from backend folder
dotenv.config({ path: path.resolve(__dirname, ".env") });

// Print Mongo URI for debugging
console.log("Mongo URI:", process.env.MONGO_URI);

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/auth"));


// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB connected"))
    .catch(err => console.log("❌ MongoDB error:", err));

// Test route
app.get("/", (req, res) => {
    res.send("Healthcare API running...");
});

// Routes - Make sure these files exist
app.use("/api/auth", require("./routes/auth"));
app.use("/api/patients", require("./routes/patients"));
app.use("/api/doctors", require("./routes/doctors"));
app.use("/api/appointments", require("./routes/appointments"));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
