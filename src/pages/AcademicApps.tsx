import { Link } from "react-router-dom";

// `path` is a page in this app. `href` is a self-contained app that lives as plain files under
// public/stand-alone-apps/<name>/. Those are separate pages, not routes, so they need a normal link
// (full page load); a router <Link> would send the visitor to this app's catch-all route instead.
type AcademicApp = { title: string; description: string } & ({ path: string } | { href: string });

const APPS: AcademicApp[] = [
  {
    title: "Social Studies Diagnostic",
    description:
      "24-question conceptual diagnostic with automatic S/P/M/U evaluation, per-question detail, and cross-administration comparison. Each student's results are private to their own access code.",
    path: "/social-studies",
  },
  {
    title: "Correlation Lab",
    description:
      "What does a correlation number actually look like? Move a slider, watch the dots change, then test your eye for patterns. No formulas needed.",
    href: "/stand-alone-apps/correlation-lab/",
  },
];

export default function AcademicApps() {
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <Link to="/" className="back-link">
            ← OrangeTee Labs
          </Link>
          <h1>Academic Apps</h1>
        </div>
      </header>

      <div className="app-grid">
        {APPS.map((app) => (
          <div key={app.title} className="app-card">
            <h2>{app.title}</h2>
            <p className="muted">{app.description}</p>
            {"path" in app ? (
              <Link to={app.path} className="button">
                Open
              </Link>
            ) : (
              <a href={app.href} className="button">
                Open
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
