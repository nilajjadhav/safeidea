const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function fetchReports(filters = {}) {
  const params = new URLSearchParams();

  if (filters.issueType && filters.issueType !== "All") {
    params.set("issueType", filters.issueType);
  }

  if (filters.status && filters.status !== "All") {
    params.set("status", filters.status);
  }

  const query = params.toString();
  const response = await fetch(`${API_BASE_URL}/reports${query ? `?${query}` : ""}`);

  if (!response.ok) {
    throw new Error("Failed to load reports");
  }

  return response.json();
}

export async function createReport(formData) {
  const response = await fetch(`${API_BASE_URL}/reports`, {
    method: "POST",
    body: formData
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create report");
  }

  return data;
}
