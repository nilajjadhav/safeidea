import { useEffect, useState } from "react";

const issueTypes = [
  "Pothole",
  "Road Crack",
  "Waterlogging",
  "Broken Divider",
  "Faded Marking",
  "Accident Risk",
  "Other"
];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  issueType: issueTypes[0],
  description: "",
  latitude: "",
  longitude: "",
  image: null
};

function validateReport(form) {
  if (!/^\d{10}$/.test(form.phone)) {
    return "Enter a valid 10-digit mobile number.";
  }

  if (form.description.trim().length < 20) {
    return "Description should be at least 20 characters for a useful report.";
  }

  if (!form.latitude || !form.longitude) {
    return "Select a location on the map or use live detection before submitting.";
  }

  return "";
}

export default function ReportForm({
  userLocation,
  selectedLocation,
  onUseLiveLocation,
  onSubmitReport,
  isSubmitting
}) {
  const [form, setForm] = useState(initialForm);
  const [locationMode, setLocationMode] = useState("live");
  const [status, setStatus] = useState(
    "Use live location or enter coordinates manually. You can also click the map to set a pin."
  );

  useEffect(() => {
    const source = locationMode === "live" ? userLocation : selectedLocation;

    if (source) {
      setForm((current) => ({
        ...current,
        latitude: source[0].toFixed(6),
        longitude: source[1].toFixed(6)
      }));
    }
  }, [locationMode, selectedLocation, userLocation]);

  function handleChange(event) {
    const { name, value, files } = event.target;

    if (name === "image") {
      const file = files?.[0] || null;

      if (file && file.size > 10 * 1024 * 1024) {
        setStatus("Image must be 10MB or smaller.");
        event.target.value = "";
        return;
      }

      setForm((current) => ({ ...current, image: file }));
      setStatus(file ? "Image attached successfully." : "Image removed.");
      return;
    }

    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationMessage = validateReport(form);

    if (validationMessage) {
      setStatus(validationMessage);
      return;
    }

    const payload = new FormData();
    payload.append("name", form.name);
    payload.append("phone", form.phone);
    payload.append("email", form.email);
    payload.append("issueType", form.issueType);
    payload.append("description", form.description);
    payload.append("latitude", form.latitude);
    payload.append("longitude", form.longitude);

    if (form.image) {
      payload.append("image", form.image);
    }

    try {
      const savedReport = await onSubmitReport(payload);
      setStatus("Report submitted successfully and pinned on the map.");
      setForm((current) => ({
        ...initialForm,
        latitude: savedReport.location.latitude.toFixed(6),
        longitude: savedReport.location.longitude.toFixed(6)
      }));
    } catch (error) {
      setStatus(error.message || "Unable to submit report right now.");
    }
  }

  async function handleLiveLocation() {
    try {
      setStatus("Detecting live location...");
      const coords = await onUseLiveLocation();
      setLocationMode("live");
      setForm((current) => ({
        ...current,
        latitude: coords[0].toFixed(6),
        longitude: coords[1].toFixed(6)
      }));
      setStatus("Live location added to the report.");
    } catch (error) {
      setStatus(error.message || "Unable to access live location.");
    }
  }

  function handleLocationMode(mode) {
    setLocationMode(mode);
    if (mode === "manual") {
      setStatus("Manual mode active. Enter coordinates or click the map to place a pin.");
    } else {
      setStatus("Live mode active. Use the button to detect your current location.");
    }
  }

  return (
    <section className="report-panel" id="report-issue">
      <div className="section-heading form-heading">
        <div>
          <span className="eyebrow">Report issue</span>
          <h2>Send a hazard report with exact coordinates</h2>
        </div>
      </div>
      <form className="report-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Name
            <input
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </label>
          <label>
            Mobile
            <input
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="10-digit mobile number"
            />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Issue type
            <select name="issueType" value={form.issueType} onChange={handleChange}>
              {issueTypes.map((issue) => (
                <option key={issue} value={issue}>
                  {issue}
                </option>
              ))}
            </select>
          </label>
          <label className="field-span">
            Description
            <textarea
              name="description"
              required
              rows="4"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the issue, nearby landmark, and why it is unsafe."
            />
          </label>
          <label>
            Status
            <input type="text" value="Open" readOnly disabled />
            <span className="input-hint">New reports are marked as Open automatically.</span>
          </label>
        </div>

        <div className="location-mode">
          <button
            type="button"
            className={locationMode === "live" ? "mode-button active" : "mode-button"}
            onClick={() => handleLocationMode("live")}
          >
            Live detection
          </button>
          <button
            type="button"
            className={locationMode === "manual" ? "mode-button active" : "mode-button"}
            onClick={() => handleLocationMode("manual")}
          >
            Manual input
          </button>
          <button type="button" className="location-button subtle" onClick={handleLiveLocation}>
            Use Live Location
          </button>
        </div>

        <div className="form-grid compact">
          <label>
            Latitude
            <input
              name="latitude"
              type="number"
              step="any"
              required
              value={form.latitude}
              onChange={handleChange}
              placeholder="Latitude"
            />
          </label>
          <label>
            Longitude
            <input
              name="longitude"
              type="number"
              step="any"
              required
              value={form.longitude}
              onChange={handleChange}
              placeholder="Longitude"
            />
          </label>
          <label className="field-span">
            Hazard image
            <input name="image" type="file" accept="image/*" onChange={handleChange} />
            <span className="input-hint">Optional. Maximum file size: 10MB.</span>
          </label>
        </div>

        <div className="form-footer">
          <p className="map-status">{status}</p>
          <button type="submit" className="report-button" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Report"}
          </button>
        </div>
      </form>
    </section>
  );
}
