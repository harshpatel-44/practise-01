import mongoose from "mongoose";

const mongooseConnection = async (url) => {
  try {
    const connection = await mongoose.connect(url, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 10_000,
    });
    console.log("Mongo connected successfully");
    return connection;
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected");
});

export default mongooseConnection;
