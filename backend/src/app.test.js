import assert from "node:assert/strict";
import request from "supertest";
import mongoose from "mongoose";
import { createApp } from "./app.js";
import { connectDatabase, disconnectDatabase } from "./config/db.js";

async function run() {
  await connectDatabase();
  const app = createApp();

  try {
    const healthResponse = await request(app).get("/api/health");
    assert.equal(healthResponse.status, 200);
    assert.equal(healthResponse.body.status, "ok");

    const reportResponse = await request(app).post("/api/reports").field({
      name: "Asha",
      phone: "9876543210",
      email: "asha@example.com",
      issueType: "Pothole",
      description: "Large pothole near the crossing",
      latitude: "28.6139",
      longitude: "77.2090"
    });

    assert.equal(reportResponse.status, 201);
    assert.equal(reportResponse.body.name, "Asha");
    assert.equal(reportResponse.body.location.latitude, 28.6139);
    assert.equal(reportResponse.body.location.longitude, 77.209);
    assert.equal(reportResponse.body.status, "Open");

    const count = await mongoose.connection.db.collection("reports").countDocuments();
    assert.equal(count, 1);

    const filteredResponse = await request(app).get("/api/reports").query({
      issueType: "Pothole",
      status: "Open"
    });
    assert.equal(filteredResponse.status, 200);
    assert.equal(filteredResponse.body.length, 1);

    const volunteerResponse = await request(app).post("/api/volunteers").send({
      name: "Rohan Singh",
      phone: "9123456780",
      email: "rohan@example.com",
      city: "Jaipur",
      availability: "Weekend field visits",
      motivation: "I want to help verify local road hazards."
    });
    assert.equal(volunteerResponse.status, 201);
    assert.equal(volunteerResponse.body.city, "Jaipur");

    console.log("Backend tests passed.");
  } finally {
    await disconnectDatabase();
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
