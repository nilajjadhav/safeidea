import { Volunteer } from "../models/Volunteer.js";

export async function createVolunteer(req, res) {
  try {
    const { name, phone, email, city, availability, motivation } = req.body;

    if (!name || !phone || !email || !city || !availability || !motivation) {
      return res.status(400).json({
        message: "All volunteer fields are required."
      });
    }

    const volunteer = await Volunteer.create({
      name,
      phone,
      email,
      city,
      availability,
      motivation
    });

    res.status(201).json(volunteer);
  } catch (error) {
    res.status(400).json({
      message: "Unable to create volunteer application",
      error: error.message
    });
  }
}

export async function listVolunteers(_req, res) {
  const volunteers = await Volunteer.find().sort({ createdAt: -1 }).lean();
  res.json(volunteers);
}
