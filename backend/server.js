require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const incomeRoutes = require("./routes/incomeRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const budgetRoutes = require("./routes/budgetRoutes");
const aiRoutes = require("./routes/aiRoutes");

const app = express();


//Middleware to handle CORS 
const allowedOrigins = [
    process.env.CLIENT_URL ? process.env.CLIENT_URL.replace(/\/$/, "") : null,
    "https://expense-tracker-mocha-eight-77.vercel.app",
    "https://managementtracker.netlify.app",
    "http://localhost:5173",
    "http://localhost:8080",
].filter(Boolean);

app.use(
    cors({
        origin: allowedOrigins,
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

app.use(express.json({ limit: "5mb" }));

// Ensure database connection is ready before handling API routes (serverless-safe)
app.use("/api", async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (err) {
        console.error("Database connection failed:", err.message);
        res.status(500).json({ message: "Database connection failed. Please try again later." });
    }
});

app.use("/api/v1/auth" , authRoutes);
app.use("/api/v1/income" , incomeRoutes);
app.use("/api/v1/expense" , expenseRoutes);
app.use("/api/v1/dashboard" , dashboardRoutes);
app.use("/api/v1/budget" , budgetRoutes);
app.use("/api/v1/ai" , aiRoutes);

//Server upload folder (local dev legacy uploads)
app.use("/uploads" , express.static(path.join(__dirname , "uploads")));

// Only bind to a port when run directly (e.g., local dev / Docker), not on Vercel serverless
if (!process.env.VERCEL && require.main === module) {
    const PORT = process.env.PORT || 5000;
    connectDB()
        .catch(() => {})
        .finally(() => {
            app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
        });
}

module.exports = app;