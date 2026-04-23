import { useEffect, useState } from "react";
import { createReport, fetchReports } from "./api/reports";
import { createVolunteer, fetchVolunteers } from "./api/volunteers";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MapSection from "./components/MapSection";
import ReportForm from "./components/ReportForm";
import FilterBar from "./components/FilterBar";
import VolunteerSection from "./components/VolunteerSection";

const issueTypes = [
  "Pothole",
  "Road Crack",
  "Waterlogging",
  "Broken Divider",
  "Faded Marking",
  "Accident Risk",
  "Other"
];

function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported in this browser."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve([position.coords.latitude, position.coords.longitude]);
      },
      () => {
        reject(new Error("Unable to access your location. Please allow location access and try again."));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000
      }
    );
  });
}

export default function App() {
  const [reports, setReports] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [mapStatus, setMapStatus] = useState(
    "Map ready. Use live location or click the map to choose an exact report position."
  );
  const [filters, setFilters] = useState({ issueType: "All", status: "All" });
  const [isReportsLoading, setIsReportsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVolunteerSubmitting, setIsVolunteerSubmitting] = useState(false);
  const [volunteerCount, setVolunteerCount] = useState(0);

  useEffect(() => {
    let active = true;
    setIsReportsLoading(true);

    fetchReports(filters)
      .then((data) => {
        if (active) {
          setReports(data);
          setMapStatus(
            data.length
              ? "Hazard map updated. Use the filters to narrow down issue type and status."
              : "No hazards match the current filters yet."
          );
        }
      })
      .catch(() => {
        if (active) {
          setMapStatus("Map ready. Reports will load once the backend is available.");
        }
      })
      .finally(() => {
        if (active) {
          setIsReportsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [filters]);

  useEffect(() => {
    let active = true;

    fetchVolunteers()
      .then((data) => {
        if (active) {
          setVolunteerCount(data.length);
        }
      })
      .catch(() => {
        if (active) {
          setVolunteerCount(0);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleUseLiveLocation() {
    try {
      const coords = await getCurrentPosition();
      setUserLocation(coords);
      setSelectedLocation(coords);
      setMapStatus("Live location detected successfully and set as the current report point.");
      return coords;
    } catch (error) {
      setMapStatus(error.message || "Unable to access your location right now.");
      throw error;
    }
  }

  function handleSelectLocation(coords) {
    setSelectedLocation(coords);
    setMapStatus("Map pin updated. The report form now uses the selected coordinates.");
  }

  async function handleSubmitReport(formData) {
    setIsSubmitting(true);

    try {
      const savedReport = await createReport(formData);
      const matchesIssueType =
        filters.issueType === "All" || filters.issueType === savedReport.issueType;
      const matchesStatus = filters.status === "All" || filters.status === savedReport.status;

      if (matchesIssueType && matchesStatus) {
        setReports((current) => [savedReport, ...current]);
      }

      setSelectedLocation([savedReport.location.latitude, savedReport.location.longitude]);
      setMapStatus("Report saved successfully. The new hazard marker is now visible on the map.");
      return savedReport;
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleFilterChange(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmitVolunteer(payload) {
    setIsVolunteerSubmitting(true);

    try {
      await createVolunteer(payload);
      setVolunteerCount((current) => current + 1);
    } finally {
      setIsVolunteerSubmitting(false);
    }
  }

  const openReports = reports.filter((report) => report.status === "Open").length;

  return (
    <div className="page-shell" id="top">
      <Navbar />
      <main>
        <Hero
          totalReports={reports.length}
          openReports={openReports}
          volunteerCount={volunteerCount}
        />
        <FilterBar
          issueTypes={issueTypes}
          filters={filters}
          onFilterChange={handleFilterChange}
          resultCount={reports.length}
          isLoading={isReportsLoading}
        />
        <MapSection
          reports={reports}
          userLocation={userLocation}
          selectedLocation={selectedLocation}
          onUseLiveLocation={handleUseLiveLocation}
          onSelectLocation={handleSelectLocation}
          mapStatus={mapStatus}
          isLoading={isReportsLoading}
        />
        <ReportForm
          userLocation={userLocation}
          selectedLocation={selectedLocation}
          onUseLiveLocation={handleUseLiveLocation}
          onSubmitReport={handleSubmitReport}
          isSubmitting={isSubmitting}
        />
        <VolunteerSection
          onSubmitVolunteer={handleSubmitVolunteer}
          isSubmitting={isVolunteerSubmitting}
        />
      </main>
    </div>
  );
}
