import mongoose from "mongoose";

const mongooseConnection = async (url) => {
  try {
    const connection = await mongoose.connect(url);
    console.log("Mongo connected successfully");
    return connection;
  } catch (error) {
    console.error("MongoDB connection error:", error);
    // Exit process with failure if connection fails on startup
    process.exit(1); 
  }
};

export default mongooseConnection;
