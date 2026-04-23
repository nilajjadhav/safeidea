const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function fetchVolunteers() {
  const response = await fetch(`${API_BASE_URL}/volunteers`);

  if (!response.ok) {
    throw new Error("Failed to load volunteers");
  }

  return response.json();
}

export async function createVolunteer(payload) {
  const response = await fetch(`${API_BASE_URL}/volunteers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to submit volunteer form");
  }

  return data;
}
