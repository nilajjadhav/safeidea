import { useEffect, useMemo, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";

const defaultCenter = [20.5937, 78.9629];

const userIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

const reportIcon = new L.DivIcon({
  className: "report-marker",
  html: '<span class="report-marker__dot"></span>',
  iconSize: [18, 18],
  iconAnchor: [9, 9]
});

function RecenterMap({ center, zoom = 14 }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, zoom);
  }, [center, map, zoom]);

  return null;
}

function MapLocationPicker({ onSelectLocation }) {
  useMapEvents({
    click(event) {
      onSelectLocation([event.latlng.lat, event.latlng.lng]);
    }
  });

  return null;
}

export default function MapSection({
  reports,
  userLocation,
  selectedLocation,
  onUseLiveLocation,
  onSelectLocation,
  mapStatus,
  isLoading
}) {
  const [focusPoint, setFocusPoint] = useState(null);
  const center = useMemo(
    () => focusPoint || selectedLocation || userLocation || defaultCenter,
    [focusPoint, selectedLocation, userLocation]
  );
  const zoom = focusPoint || selectedLocation || userLocation ? 14 : 5;

  return (
    <section className="map-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Live hazard map</span>
          <h2>Track road issues on a real interactive map</h2>
        </div>
        <button type="button" className="location-button" onClick={onUseLiveLocation}>
          Use Live Location
        </button>
      </div>
      <p className="map-status">{mapStatus}</p>
      {isLoading ? <div className="loading-chip">Loading hazard markers...</div> : null}
      <div className="map-shell">
        <MapContainer center={center} zoom={zoom} scrollWheelZoom className="map-canvas">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <RecenterMap center={center} zoom={zoom} />
          <MapLocationPicker onSelectLocation={onSelectLocation} />
          {userLocation && (
            <Marker position={userLocation} icon={userIcon}>
              <Popup>Your live location</Popup>
            </Marker>
          )}
          {selectedLocation && (
            <Marker position={selectedLocation} icon={reportIcon}>
              <Popup>Selected report location</Popup>
            </Marker>
          )}
          {reports.map((report) => (
            <Marker
              key={report._id}
              position={[report.location.latitude, report.location.longitude]}
              icon={reportIcon}
              eventHandlers={{
                click: () => setFocusPoint([report.location.latitude, report.location.longitude])
              }}
            >
              <Popup>
                <strong>{report.issueType}</strong>
                <br />
                Status: {report.status}
                <br />
                {report.description}
                <br />
                {report.name}
                <br />
                {report.location.latitude.toFixed(5)}, {report.location.longitude.toFixed(5)}
                {report.imageUrl ? (
                  <>
                    <br />
                    <a href={report.imageUrl} target="_blank" rel="noreferrer">
                      View image
                    </a>
                  </>
                ) : null}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </section>
  );
}
