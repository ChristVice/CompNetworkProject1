const profile = {
  name: "Avery Park",
  role: "Software Engineer",
  headline: "Designing calm, high-performance digital products.",
  summary:
    "I build thoughtful web experiences that pair clean UI with resilient systems. My work blends product strategy, front-end architecture, and reliable back-end integrations to turn complex ideas into clear interfaces.",
  location: "Seattle, WA",
  email: "hello@averypark.dev",
};

const metrics = [
  { value: "6+", label: "Years shipping production apps" },
  { value: "18", label: "Product launches supported" },
  { value: "40%", label: "Avg. performance lift delivered" },
];

const projects = [
  {
    title: "SignalScope Platform",
    description:
      "Realtime observability workspace that streams service metrics, traces, and alerts into a single command center.",
    stack: ["Next.js", "TypeScript", "WebSockets"],
  },
  {
    title: "Atlas Fintech Console",
    description:
      "A secure analytics hub that turns financial data into decision-ready dashboards and forecasting snapshots.",
    stack: ["React", "Node.js", "PostgreSQL"],
  },
  {
    title: "Wayfinder Mobile Web",
    description:
      "Travel discovery experience focused on personalized itineraries, offline-first caching, and instant booking.",
    stack: ["PWA", "GraphQL", "Redis"],
  },
];

const languages = [
  {
    name: "TypeScript",
    level: "Advanced",
    detail: "UI systems, typed APIs, scalable component libraries.",
    strength: 92,
  },
  {
    name: "JavaScript",
    level: "Advanced",
    detail: "Full-stack product development and animation tooling.",
    strength: 88,
  },
  {
    name: "Python",
    level: "Proficient",
    detail: "Data processing pipelines, automation, and services.",
    strength: 78,
  },
  {
    name: "Go",
    level: "Proficient",
    detail: "High-throughput services, background workers.",
    strength: 72,
  },
  {
    name: "SQL",
    level: "Proficient",
    detail: "Analytics queries, data modeling, optimization.",
    strength: 75,
  },
  {
    name: "C++",
    level: "Familiar",
    detail: "Systems projects, performance-sensitive modules.",
    strength: 60,
  },
];

export default function Home() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="logo">
          <span className="logo-mark">
            {profile.name
              .split(" ")
              .map((part) => part[0])
              .join("")}
          </span>
          <div>
            <div>{profile.name}</div>
            <small className="subtitle">{profile.role}</small>
          </div>
        </div>
        <nav className="nav">
          <a href="#projects">Projects</a>
          <a href="#languages">Languages</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="button button-primary" href="/resume.pdf" download>
          Download Resume
        </a>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-content">
            <span className="eyebrow">{profile.role}</span>
            <h1>{profile.headline}</h1>
            <p className="subtitle">{profile.summary}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="/resume.pdf" download>
                Download Resume
              </a>
              <a className="button button-ghost" href="#projects">
                View Projects
              </a>
            </div>
            <div className="hero-metrics">
              {metrics.map((metric) => (
                <div className="metric" key={metric.label}>
                  <span className="metric-number">{metric.value}</span>
                  <span className="metric-label">{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="orb" />
            <div className="hero-card primary">
              <span>Current focus</span>
              <strong>Design systems + platform tooling</strong>
            </div>
            <div className="hero-card secondary">
              <span>Location</span>
              <strong>{profile.location}</strong>
            </div>
            <div className="hero-card tertiary">
              <span>Available for</span>
              <strong>Staff &amp; senior roles</strong>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-header">
            <div>
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-subtitle">
                A selection of product builds that showcase my end-to-end
                ownership and engineering depth.
              </p>
            </div>
            <a className="button button-ghost" href="#contact">
              Collaborate
            </a>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <h3>{project.title}</h3>
                <p className="subtitle">{project.description}</p>
                <ul className="tag-list">
                  {project.stack.map((item) => (
                    <li className="tag" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-alt" id="languages">
          <div>
            <h2 className="section-title">Languages I have used</h2>
            <p className="section-subtitle">
              A snapshot of the stacks I feel most fluent in today.
            </p>
          </div>
          <div className="languages-grid">
            {languages.map((language) => (
              <div className="language-card" key={language.name}>
                <div className="language-head">
                  <strong>{language.name}</strong>
                  <span className="language-level">{language.level}</span>
                </div>
                <p className="subtitle">{language.detail}</p>
                <div className="meter">
                  <span style={{ width: `${language.strength}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="cta" id="contact">
          <div>
            <h2>Let&apos;s build something thoughtful.</h2>
            <p className="subtitle">
              I love collaborating with teams who care about craft, clarity, and
              impact.
            </p>
          </div>
          <a className="button button-primary" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </section>
      </main>

      <footer className="footer">
        <span>{profile.name} · {profile.role}</span>
        <span>Designed and built with Next.js + TypeScript</span>
      </footer>
    </div>
  );
}
