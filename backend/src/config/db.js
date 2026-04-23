import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let memoryServer;

export async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI;
  const uri = mongoUri || (await startMemoryMongo());

  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, {
    dbName: process.env.MONGODB_DB || "saferoads_india"
  });

  return {
    uri,
    usingMemoryServer: !mongoUri
  };
}

async function startMemoryMongo() {
  if (!memoryServer) {
    memoryServer = await MongoMemoryServer.create({
      instance: {
        dbName: "saferoads_india"
      }
    });
  }

  return memoryServer.getUri();
}

export async function disconnectDatabase() {
  await mongoose.disconnect();

  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = undefined;
  }
}
