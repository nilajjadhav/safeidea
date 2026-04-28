import dotenv from "dotenv";
dotenv.config();
import { createApp } from "./app.js";
import { connectDatabase } from "./config/db.js";

const PORT = process.env.PORT || 5000;
const app = createApp();

try {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`SafeRoads backend listening on port ${PORT}`);
  });
} catch (error) {
  console.error("Database connection failed", error);
  process.exit(1);
}
