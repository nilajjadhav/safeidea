import { Report } from "../models/Report.js";

function serializeReport(report, req) {
  const imagePath = report.image || "";
  const imageUrl = imagePath ? `${req.protocol}://${req.get("host")}${imagePath}` : "";

  return {
    ...report,
    imageUrl
  };
}

export async function createReport(req, res) {
  try {
    const { name, phone, email, issueType, description, latitude, longitude } = req.body;
    const lat = Number(latitude);
    const lng = Number(longitude);

    if (
      !name ||
      !phone ||
      !email ||
      !issueType ||
      !description ||
      Number.isNaN(lat) ||
      Number.isNaN(lng)
    ) {
      return res.status(400).json({
        message: "All report fields and valid coordinates are required."
      });
    }

    const report = await Report.create({
      name,
      phone,
      email,
      issueType,
      description,
      location: {
        latitude: lat,
        longitude: lng
      },
      image: req.file ? `/uploads/${req.file.filename}` : ""
    });

    res.status(201).json(serializeReport(report.toObject(), req));
  } catch (error) {
    res.status(400).json({
      message: "Unable to create report",
      error: error.message
    });
  }
}

export async function listReports(req, res) {
  const filters = {};

  if (req.query.issueType && req.query.issueType !== "All") {
    filters.issueType = req.query.issueType;
  }

  if (req.query.status && req.query.status !== "All") {
    filters.status = req.query.status;
  }

  const reports = await Report.find(filters).sort({ createdAt: -1 }).lean();
  res.json(reports.map((report) => serializeReport(report, req)));
}
