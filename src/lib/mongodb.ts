import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

async function connectToDatabase() {
  // Prevent multiple connections
  if (mongoose.connection.readyState >= 1) {
    console.log("MongoDB is already connected.");
    return mongoose.connection;
  }

  try {
    console.log("Connecting to MongoDB Atlas...");
    const conn = await mongoose.connect(MONGODB_URI as string);
    console.log(`MongoDB connected: ${conn.connection.host}`);
    return conn.connection;
  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
}

export default connectToDatabase;
