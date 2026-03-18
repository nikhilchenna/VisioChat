import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import mongoose from "mongoose";

export async function GET() {
  try {
    const conn = await connectToDatabase();
    
    // Check if the connection is successful and get database info
    const dbName = conn.name;
    const host = conn.host;
    
    return NextResponse.json({
      status: "success",
      message: "Successfully connected to MongoDB Atlas!",
      database: dbName,
      host: host,
      readyState: mongoose.connection.readyState
    }, { status: 200 });
  } catch (error: unknown) {
    console.error("Test API MongoDB Error:", error);
    
    const errorMsg = error instanceof Error ? error.message : "Unknown database connection error";
    
    return NextResponse.json({ 
      status: "error", 
      message: "Failed to connect to MongoDB Atlas.",
      error: errorMsg,
      troubleshooting: [
        "Check if MONGODB_URI is set correctly in .env.local",
        "Ensure you replaced YOUR_PASSWORD with the actual database password",
        "Verify that your current IP address is whitelisted in MongoDB Atlas Network Access rules"
      ]
    }, { status: 500 });
  }
}
