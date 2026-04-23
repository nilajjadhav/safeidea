export default function Hero({ totalReports, openReports, volunteerCount }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow">Citizen-first road safety platform</span>
        <h1>Report Road Hazards Easily with SafeRoads India</h1>
        <p>
          Help make Indian roads safer by spotting hazards, sharing exact locations, and
          building a clearer national picture of road issues.
        </p>
      </div>
      <div className="hero-card">
        <div className="stat">
          <strong>{totalReports} hazards tracked</strong>
          <span>Interactive mapping keeps local hazard visibility live and actionable.</span>
        </div>
        <div className="stat">
          <strong>{openReports} open issues</strong>
          <span>Filtering by status helps communities focus on the most urgent reports.</span>
        </div>
        <div className="stat">
          <strong>{volunteerCount} volunteer signups</strong>
          <span>Residents can now join the platform and support on-ground verification.</span>
        </div>
      </div>
    </section>
  );
}
