/**
 * Main Express Application Setup
 */

const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/", (req, res) => {
  res.json({ message: "SRM Full Stack Challenge API is running" });
});

// Import the bfhl route
const { processBFHL } = require("./bfhlRoute");

// Main endpoint
app.post("/bfhl", processBFHL);

module.exports = app;
