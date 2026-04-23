import dotenv from "dotenv";
import { createApp } from "./app.js";
import { connectDatabase } from "./config/db.js";

dotenv.config();

const PORT = process.env.PORT || 5000;
const app = createApp();

try {
  const dbInfo = await connectDatabase();
  app.listen(PORT, () => {
    console.log(`SafeRoads backend listening on port ${PORT}`);
    console.log(
      dbInfo.usingMemoryServer
        ? "MongoDB memory server active for local development."
        : `MongoDB connected: ${dbInfo.uri}`
    );
  });
} catch (error) {
  console.error("Database connection failed", error);
  process.exit(1);
}
