import { useState } from "react";

const initialVolunteer = {
  name: "",
  phone: "",
  email: "",
  city: "",
  availability: "",
  motivation: ""
};

function validateVolunteer(form) {
  if (!/^\d{10}$/.test(form.phone)) {
    return "Enter a valid 10-digit mobile number.";
  }

  if (form.motivation.trim().length < 20) {
    return "Tell us a bit more about how you want to help in at least 20 characters.";
  }

  return "";
}

export default function VolunteerSection({ onSubmitVolunteer, isSubmitting }) {
  const [form, setForm] = useState(initialVolunteer);
  const [status, setStatus] = useState("Join local verification efforts and support safer roads.");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const errorMessage = validateVolunteer(form);

    if (errorMessage) {
      setStatus(errorMessage);
      return;
    }

    try {
      await onSubmitVolunteer(form);
      setForm(initialVolunteer);
      setStatus("Volunteer application submitted successfully.");
    } catch (error) {
      setStatus(error.message || "Unable to submit volunteer application right now.");
    }
  }

  return (
    <section className="volunteer-panel" id="volunteer">
      <div className="section-heading form-heading">
        <div>
          <span className="eyebrow">Volunteer</span>
          <h2>Join the SafeRoads India community network</h2>
        </div>
      </div>
      <form className="report-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Name
            <input name="name" type="text" required value={form.name} onChange={handleChange} />
          </label>
          <label>
            Mobile
            <input name="phone" type="tel" required value={form.phone} onChange={handleChange} />
          </label>
          <label>
            Email
            <input name="email" type="email" required value={form.email} onChange={handleChange} />
          </label>
          <label>
            City
            <input name="city" type="text" required value={form.city} onChange={handleChange} />
          </label>
          <label>
            Availability
            <input
              name="availability"
              type="text"
              required
              value={form.availability}
              onChange={handleChange}
              placeholder="Weekends, evenings, remote support..."
            />
          </label>
          <label className="field-span">
            Why do you want to volunteer?
            <textarea
              name="motivation"
              rows="4"
              required
              value={form.motivation}
              onChange={handleChange}
              placeholder="Tell us how you would like to support road safety in your area."
            />
          </label>
        </div>
        <div className="form-footer">
          <p className="map-status">{status}</p>
          <button type="submit" className="report-button" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Become a Volunteer"}
          </button>
        </div>
      </form>
    </section>
  );
}
