const mongoose = require("mongoose");
const dns = require("dns");

// Programmatically set public DNS servers only outside Vercel to resolve SRV records
if (!process.env.VERCEL) {
    try {
        dns.setServers(["8.8.8.8", "8.8.4.4"]);
    } catch (err) {
        console.warn("Unable to set DNS servers:", err.message);
    }
}

let cachedPromise = globalThis.__mongooseConnPromise || null;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI environment variable is not defined");
    }

    if (!cachedPromise) {
        cachedPromise = mongoose.connect(process.env.MONGO_URI, {
            bufferCommands: false,
        });
        globalThis.__mongooseConnPromise = cachedPromise;
    }

    try {
        await cachedPromise;
        console.log("MongoDB Connected");
        return mongoose.connection;
    } catch (error) {
        cachedPromise = null;
        globalThis.__mongooseConnPromise = null;
        console.error("Error connecting to MongoDB:", error.message);
        throw error;
    }
};

module.exports = connectDB;