const links = [
  "Home",
  "Road Hazards",
  "Volunteer",
  "Support",
  "National Highways",
  "Blog"
];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">SafeRoads India</div>
      <nav className="nav-links" aria-label="Primary">
        {links.map((link) => (
          <a
            key={link}
            href={
              link === "Home"
                ? "#top"
                : link === "Road Hazards"
                  ? "#road-hazards"
                  : link === "Volunteer"
                    ? "#volunteer"
                    : "#"
            }
            className="nav-link"
          >
            {link}
          </a>
        ))}
      </nav>
      <a href="#report-issue" className="report-button">
        Report Issue
      </a>
    </header>
  );
}
