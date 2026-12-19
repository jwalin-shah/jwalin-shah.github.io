import { CurrentWork, experiments } from "./current.jsx";
import { Notes } from "./notes.jsx";
import { Stories, Walkthrough } from "./stories.jsx";
// Editorial engineering portfolio.
// Renders verified metrics, experience, filterable systems, architecture pipeline, and attribution notes.

const { useState, useEffect, useMemo } = React;

const CaseStudyCard = ({ project, index }) => {
  const links = project.evidenceLinks || (project.evidenceHref ? [
    { href: project.evidenceHref, label: project.evidenceLabel },
  ] : []);

  return (
    <article className="ed-case" id={"project-"+project.slug}>
      <div className="ed-case-head">
        <span className="ed-case-kicker">{project.kicker}</span>
        <span className="ed-case-no">{String(index + 1).padStart(2, "0")}</span>
      </div>

      <div className="ed-case-title-row">
        <h3 className="ed-case-title">{project.title}</h3>

      </div>

      {project.problem ? (
        <p className="ed-case-p">
          <span className="ed-case-label">Problem · </span>
          {project.problem}
        </p>
      ) : null}

      {project.works ? (
        <p className="ed-case-p">
          <span className="ed-case-label">System · </span>
          {project.works}
        </p>
      ) : null}

      <ul className="ed-outcomes">
        {(project.outcomes || []).map((outcome) => (
          <li key={outcome}>{outcome}</li>
        ))}
      </ul>

      <Walkthrough slug={project.slug}/>
      <div className="ed-case-foot">
        <div className="ed-case-links">
          {!project.isPrivate && (
            <>
              <a href={`https://github.com/${project.repo}`} target="_blank" rel="noopener noreferrer">
                Repository ↗
              </a>
              {links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label} ↗
                </a>
              ))}
            </>
          )}
        </div>
        <div className="ed-stack-list">
          {project.stack.map((tech) => (
            <span className="ed-stack-pill" key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </article>
  );
};

const EditorialDir = () => {
  const { name, email, tagline, oneliner, location, focus } = window.PROFILE;
  const projects = useMemo(() => [...window.PROJECTS, ...experiments], []);
  const metrics = window.HEADLINE_METRICS || [];
  const experience = window.EXPERIENCE || [];
  const tabs = window.CATEGORY_TABS || [];
  const archStages = window.ARCHITECTURE_STAGES || [];

  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState(() => {
    try {
      return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    } catch (e) {
      return "light";
    }
  });

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("js_portfolio_theme", theme);
    } catch (e) {}
  }, [theme]);

  // Jump links should still open a project after a reader filters the archive.
  useEffect(() => {
    const jump = () => {
      const id = window.location.hash.slice(1);
      if (!id.startsWith("project-")) return;
      setQuery("");
      setActiveCategory("all");
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    };
    const repeatJump = event => {
      const link = event.target.closest("a");
      if (link && link.hash === window.location.hash) jump();
    };
    document.addEventListener("click", repeatJump);
    window.addEventListener("hashchange", jump);
    jump();
    return () => {
      document.removeEventListener("click", repeatJump);
      window.removeEventListener("hashchange", jump);
    };
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const catMatch = activeCategory === "all" || project.category === activeCategory ||
        (activeCategory === "mcp" && project.slug === "livelm");
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        ["linktrail", "livelm", "learning-os"].includes(project.slug) ? "ChatGPT plugins MCP" : "",
        ["worldloop", "agihouse", "robo-replan", "gemma-inbox", "gemmabot", "linktrail", "trueconsent", "proof-of-action"].includes(project.slug) ? "hackathon" : "",
        project.kicker,
        project.problem || "",
        project.works || "",
        ...(project.outcomes || []),
        ...(project.stack || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, activeCategory, query]);

  return (
    <div className="ed-root">
      <div className="ed-paper">
        <header className="ed-masthead">
          <div className="ed-mast-row">
            <div className="ed-mast-left">
              <span>PUBLISHED 2026-12-19</span>
              <span className="ed-mast-dot">·</span>
              <span>{location.toUpperCase()}</span>
            </div>
            <button type="button" className="ed-theme-btn" onClick={toggleTheme} aria-label="Toggle color theme">
              {theme === "dark" ? "PAPER MODE" : "INK MODE"}
            </button>
          </div>
          <div className="ed-mast-brand">
            <h1 className="ed-mast-title">{name}</h1>
            <div className="ed-mast-subtitle">{tagline}</div>
          </div>
          <div className="ed-mast-double-rule" />
        </header>

        <section className="ed-hero">
          <h2 className="ed-hero-h">
            I build AI tools and <em>test where they fail.</em>
          </h2>
          <p className="ed-hero-p">{oneliner}</p>
          <div className="ed-actions">
            <a className="ed-btn ed-btn-primary" href="#building">Current work ↓</a>
            <a className="ed-btn" href="#work">Case studies ↓</a>
            <a className="ed-btn" href="#notes">Postmortems ↓</a>
            <a className="ed-btn" href={window.PROFILE.resumeUrl} download="Jwalin_Shah_Resume_General.pdf">
              Download résumé (PDF)
            </a>
            <a className="ed-btn" href="https://github.com/jwalin-shah" target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a className="ed-btn" href="https://linkedin.com/in/jwalin-shah" target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a className="ed-btn" href={`mailto:${email}`}>
              {email}
            </a>
          </div>
        </section>

        <section className="ed-proof-grid" aria-label="Selected accomplishments">
          {metrics.map((m) => (
            <a href={m.href} className="ed-proof-card" key={m.label}>
              <div className="ed-proof-val">{m.value}</div>
              <div className="ed-proof-label">{m.label}</div>
              <div className="ed-proof-sub">{m.sub}</div>
            </a>
          ))}
        </section>

        <CurrentWork/>
        <Stories/>
        <section className="ed-section">
          <div className="ed-section-rule">
            <span>EXPERIENCE &amp; OPEN-SOURCE</span>
            <span className="ed-section-no">01</span>
          </div>
          <div className="ed-exp-list">
            {experience.map((item) => (
              <article className="ed-exp-card" key={item.org}>
                <div className="ed-exp-top">
                  <h3 className="ed-exp-org">{item.org}</h3>
                  <span className="ed-exp-period">{item.period}</span>
                </div>
                <div className="ed-exp-role">{item.role}</div>
                <p className="ed-exp-summary">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="ed-section">
          <div className="ed-section-rule">
            <span>PROJECT EXPLORER</span>
            <span className="ed-section-no">02</span>
          </div>

          <div className="ed-filter-bar">
            <div className="ed-tabs" role="tablist" aria-label="Filter projects by domain">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === tab.id}
                  className={`ed-tab ${activeCategory === tab.id ? "is-active" : ""}`}
                  onClick={() => setActiveCategory(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <input
              type="search"
              className="ed-search"
              placeholder="Search systems or stack..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search systems"
            />
          </div>

          <div className="ed-projects-grid">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, idx) => (
                <CaseStudyCard key={project.slug} project={project} index={idx} />
              ))
            ) : (
              <div className="ed-empty">No systems match &ldquo;{query}&rdquo;. Clear the filter to view all {projects.length} systems.</div>
            )}
          </div>
        </section>

        <section className="ed-section">
          <div className="ed-section-rule">
            <span>SYSTEM ARCHITECTURE &amp; BOUNDARIES</span>
            <span className="ed-section-no">03</span>
          </div>
          <div className="ed-arch-grid">
            {archStages.map((stage) => (
              <div className="ed-arch-card" key={stage.step}>
                <div className="ed-arch-step">STAGE {stage.step}</div>
                <h3 className="ed-arch-title">{stage.title}</h3>
                <p className="ed-arch-desc">{stage.desc}</p>
                <div className="ed-arch-tags">{stage.tags}</div>
              </div>
            ))}
          </div>
        </section>

        <Notes />

        <section className="ed-section ed-twoup">
          <div>
            <div className="ed-section-rule">
              <span>SCOPE &amp; ATTRIBUTION NOTES</span>
              <span className="ed-section-no">05</span>
            </div>
            <div className="ed-notes-box">
              <ul className="ed-notes-list">
                {window.RELATIONSHIPS.map((line) => (
                  <li key={line}>{line}</li>
                ))}
                {window.DISTINCTIONS.map((line) => (
                  <li key={line}>{line}</li>
                ))}
                <li>{window.NOTES.privateWork}</li>
                <li>{window.NOTES.selection}</li>
              </ul>
            </div>
          </div>

          <div>
            <div className="ed-section-rule">
              <span>CORE FOCUS</span>
              <span className="ed-section-no">06</span>
            </div>
            <div className="ed-focus-grid">
              {focus.map((item, i) => (
                <div className="ed-focus-item" key={item}>
                  <span className="ed-focus-no">{String(i + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ed-section">
          <div className="ed-cta-box">
            <div>
              <h3 className="ed-cta-h">Open to engineering roles &amp; research collaborations</h3>
              <p className="ed-cta-p">
                Especially interested in agent infrastructure, sandboxing and verification, grounded evaluation harnesses, and local-first Apple Silicon inference.
              </p>
            </div>
            <div className="ed-cta-actions">
              <a className="ed-btn ed-btn-primary" href={`mailto:${email}?subject=Hi%20Jwalin`}>
                Email me
              </a>
              <a className="ed-btn" href={window.PROFILE.resumeUrl} download="Jwalin_Shah_Resume_General.pdf">
                Download résumé (PDF)
              </a>
            </div>
          </div>
        </section>

        <footer className="ed-colophon">
          <span>{window.STATS.omitted}</span>
          <span>
            <a href="https://jwalin-shah.github.io">jwalin-shah.github.io</a> · &copy; {new Date().getFullYear()} JWALIN SHAH
          </span>
        </footer>
      </div>
    </div>
  );
};

window.EditorialDir = EditorialDir;
