const statusOptions = ["All", "Open", "Under Review", "Resolved"];

export default function FilterBar({
  issueTypes,
  filters,
  onFilterChange,
  resultCount,
  isLoading
}) {
  return (
    <section className="filter-panel" id="road-hazards">
      <div>
        <span className="eyebrow">Road hazards</span>
        <h2>Filter issues by hazard type and review status</h2>
      </div>
      <div className="filter-controls">
        <label>
          Issue type
          <select
            value={filters.issueType}
            onChange={(event) => onFilterChange("issueType", event.target.value)}
          >
            <option value="All">All</option>
            {issueTypes.map((issueType) => (
              <option key={issueType} value={issueType}>
                {issueType}
              </option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select value={filters.status} onChange={(event) => onFilterChange("status", event.target.value)}>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="filter-summary">
        {isLoading ? "Refreshing hazard list..." : `${resultCount} report${resultCount === 1 ? "" : "s"} shown on the map.`}
      </p>
    </section>
  );
}
