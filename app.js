const express = require("express");
const app = express();
const PORT = 3000;

// Middleware for parsing JSON
app.use(express.json());

// Import profile routes
const profileRoutes = require("./routes/profileRoutes");

// Main route
app.get("/", (req, res) => {
    res.json({
        message: "Portfolio Management API is running"
    });
});

// Use profile routes
app.use("/api/profiles", profileRoutes);

// Handle unknown routes (404)
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Centralized error handling middleware (500)
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        message: "Internal server error"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
