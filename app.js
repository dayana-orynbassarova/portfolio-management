
const express = require("express");
const app = express();
const PORT = 3000;

const pool = require("./config/db");
const profileRoutes = require("./routes/profileRoutes");

// Middleware
app.use(express.json());

// Main route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Portfolio Management API is running"
    });
});

// Profile routes
app.use("/api/profiles", profileRoutes);

// Handle unknown routes (404)
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Centralized error handler
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(err.status || 500).json({
        message: err.message || "Internal server error"
    });
});

// Check database connection and start server
const startServer = async () => {
    try {
        const result = await pool.query(
            "SELECT current_database() AS db"
        );

        if (result.rows[0].db !== "portfolio_db") {
            throw new Error("Connected to the wrong database");
        }

        console.log(
            "Connected to database:",
            result.rows[0].db
        );

        app.listen(PORT, () => {
            console.log(
                `Server is running on port ${PORT}`
            );
        });

    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};

startServer();
