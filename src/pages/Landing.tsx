import { Link } from "react-router-dom";

// `path` is a page in this app. `href` is a separate site, so it needs a normal link (full page load).
type AppCard = { title: string; description: string } & ({ path: string } | { href: string });

const APPS: AppCard[] = [
  {
    title: "Academic Apps",
    description: "Learning tools, including the Social Studies Diagnostic and the Correlation Lab.",
    path: "/academic-apps",
  },
  {
    title: "Call Schedule",
    description: "Department call calendar. Request call days, no-call days and vacation. Sign-in required.",
    href: "https://call.orangeteelabs.com",
  },
];

export default function Landing() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>OrangeTee Labs</h1>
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
