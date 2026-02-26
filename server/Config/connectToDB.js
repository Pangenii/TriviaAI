const mongoose = require("mongoose");
const logger = require("../Utils/logger");
const connectDB = async (url) => {
    try {
        await mongoose.connect(url);
        logger.info("Connected to MONGO DB")
    } catch (error) {
        logger.error("Error connecting to DB!");
        process.exit(1);
    }
}

module.exports = { connectDB };