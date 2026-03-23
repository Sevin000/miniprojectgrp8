const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/hostel';
        console.log(`Attempting to connect to MongoDB at ${uri}...`);
        
        const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.warn(`[WARNING] MongoDB connection failed: ${error.message}`);
        console.warn(`[WARNING] Falling back to in-memory mock for Auth Controller.`);
        // Do not process.exit(1) here so the server can start and use the mock.
    }
};

module.exports = connectDB;
