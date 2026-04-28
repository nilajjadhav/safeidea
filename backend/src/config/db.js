import mongoose from "mongoose";

export async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error("MONGODB_URI is missing in environment variables.");
  }

  console.log("Using Mongo URI:", process.env.MONGODB_URI);

  mongoose.set("strictQuery", true);
  await mongoose.connect(mongoUri, {
    dbName: process.env.MONGODB_DB || "saferoads_india"
  });

  console.log("MongoDB connected successfully");
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
}
