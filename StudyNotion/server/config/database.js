const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, "..", ".env") });

exports.connect = async () => {
    try {
        if (!process.env.MONGODB_URL) {
            console.warn("⚠️  MONGODB_URL is not set. Skipping MongoDB connection.");
            return;
        }
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("✅ Connected to MongoDB Successfully");
    } catch (error) {
        console.error("Failed to connect to MongoDB");
        console.error(error);
        // Keep the server running so health checks and non-DB routes still work.
    }
};