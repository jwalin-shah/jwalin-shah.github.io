// Editorial case studies. Renders PROFILE, PROJECTS, RELATIONSHIPS, and NOTES.
// Does not render a contribution graphic or a repository census.

const GROUP_ORDER = ["flagship", "research_prototype", "supporting", "consolidate", "historical"];

const CaseStudy = ({ project, i }) => (
  <article className="ed-case">
    <div className="ed-feat-no">{String(i + 1).padStart(2, "0")}</div>
    <div className="ed-feat-kicker">{project.kicker}</div>
    <h3 className="ed-feat-title">{project.title}</h3>
    {project.problem ? <p><span className="ed-case-label">Problem · </span>{project.problem}</p> : null}
    {project.works ? <p><span className="ed-case-label">What works · </span>{project.works}</p> : null}
    <ul className="ed-outcomes">
      {project.outcomes.map((outcome) => (
        <li key={outcome}>{outcome}</li>
      ))}
    </ul>
    <div className="ed-case-foot">
      {(project.evidenceLinks || [{ href: project.evidenceHref, label: project.evidenceLabel }]).map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noopener">{link.label}</a>
      ))}
      <a href={`https://github.com/${project.repo}`} target="_blank" rel="noopener">github.com/{project.repo}</a>
      <span>{project.stack.join(" · ")}</span>
    </div>
  </article>
);

const EditorialDir = () => {
  const { focus, email, oneliner } = window.PROFILE;
  const projects = window.PROJECTS;

  return (
    <div className="ed-root">
      <div className="ed-paper">
        <header className="ed-masthead">
          <div className="ed-mast-row">
            <span className="ed-mast-vol">EST. 2024 · UPDATED AUG 2026</span>
            <span className="ed-mast-loc">FILED FROM SF BAY</span>
          </div>
          <h1 className="ed-mast-title">Jwalin Shah</h1>
          <div className="ed-mast-rule" />
          <div className="ed-mast-sub">
            Public case studies, each tied to a repository commit.
          </div>
        </header>

        <section className="ed-lede">
          <div className="ed-lede-kicker">SELECTED ENGINEERING · OPEN TO ROLES &amp; COLLABS</div>
          <h2 className="ed-lede-h">
            Systems that <em>constrain, observe,</em> and <em>verify</em> probabilistic agents
            — where a public commit is the measurement.
          </h2>
          <p className="ed-lede-p">
            <span className="ed-dropcap">I</span>
            {oneliner} Decorative activity charts and unevidenced repository totals are omitted.
            Private work is one line, with no contents.
          </p>
          <div className="ed-lede-meta">
            <a href={`mailto:${email}`}>{email}</a>
            <span>·</span>
            <a href="https://github.com/jwalin-shah" target="_blank" rel="noopener">github.com/jwalin-shah</a>
            <span>·</span>
            <a href="https://linkedin.com/in/jwalin-shah" target="_blank" rel="noopener">linkedin/jwalin-shah</a>
          </div>
        </section>

        {GROUP_ORDER.map((disposition, groupIndex) => {
          const group = projects.filter((project) => project.disposition === disposition);
          if (!group.length) return null;
          return (
            <section className="ed-cases" key={disposition}>
              <div className="ed-section-rule">
                <span>{disposition}</span>
                <span className="ed-section-no">NO. {String(groupIndex + 1).padStart(2, "0")}</span>
              </div>
              {group.map((project, i) => (
                <CaseStudy key={project.slug} project={project} i={i} />
              ))}
            </section>
          );
        })}

        <section>
          <div className="ed-section-rule">
            <span>HOW THE PROJECTS RELATE</span>
            <span className="ed-section-no">NO. 06</span>
          </div>
          <ul className="ed-outcomes">
            {window.RELATIONSHIPS.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <section>
          <div className="ed-section-rule">
            <span>upstream_fork</span>
            <span className="ed-section-no">NO. 07</span>
          </div>
          <ul className="ed-outcomes">
            {window.DISTINCTIONS.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <section className="ed-twoup">
          <div className="ed-twoup-col">
            <div className="ed-section-rule">
              <span>FOCUS</span>
              <span className="ed-section-no">NO. 08</span>
            </div>
            <ul className="ed-focus-list">
              {focus.map((item, i) => (
                <li key={item}>
                  <span className="ed-focus-no">{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="ed-twoup-col">
            <div className="ed-section-rule">
              <span>OMITTED</span>
              <span className="ed-section-no">NO. 09</span>
            </div>
            <p className="ed-omit">{window.NOTES.privateWork}</p>
            <p className="ed-omit">{window.NOTES.selection}</p>
            <p className="ed-omit">{window.STATS.omitted}</p>
          </div>
        </section>

        <section className="ed-cta">
          <div className="ed-section-rule">
            <span>COLLABORATE</span>
            <span className="ed-section-no">NO. 10</span>
          </div>
          <div className="ed-cta-grid">
            <div className="ed-cta-text">
              <h3 className="ed-cta-h">What I&rsquo;m looking for</h3>
              <ul className="ed-cta-list">
                <li>Agent infrastructure, sandboxing, and verification roles.</li>
                <li>Evaluation work for teams shipping tool-using models.</li>
                <li>Local-first inference on Apple Silicon.</li>
              </ul>
            </div>
            <div className="ed-cta-actions">
              <a className="ed-cta-btn ed-cta-btn-primary" href={`mailto:${email}?subject=Hi%20Jwalin`}>
                Email me
              </a>
              <a className="ed-cta-btn" href="https://linkedin.com/in/jwalin-shah" target="_blank" rel="noopener">
                LinkedIn
              </a>
              <a className="ed-cta-btn" href="https://github.com/jwalin-shah" target="_blank" rel="noopener">
                GitHub
              </a>
              <div className="ed-cta-meta">{email}</div>
            </div>
          </div>
        </section>

        <footer className="ed-colophon">
          <div className="ed-colophon-row">
            <span>SET IN PLAYFAIR + SOURCE SERIF</span>
            <span>&copy; {new Date().getFullYear()} JWALIN SHAH</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

window.EditorialDir = EditorialDir;
