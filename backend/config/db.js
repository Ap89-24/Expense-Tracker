const mongoose = require("mongoose");
const dns = require("dns");

// Programmatically set public DNS servers to resolve SRV records
try {
    dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch (err) {
    console.warn("Unable to set DNS servers:", err.message);
}

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {})
        console.log("MongoDB Connected")
    } catch (error) {
        console.log("Error connecting to MongoDB" , error);
    }
}

module.exports = connectDB;