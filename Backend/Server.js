
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home API
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to CarePoint Backend API"
    });
});

// Health check API
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "CarePoint server is running"
    });
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error.message);
    });

// Server port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`CarePoint server running on port ${PORT}`);
});
