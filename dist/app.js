(() => {
  // data.jsx
  window.PROFILE = {
    name: "Jwalin Shah",
    handle: "jwalin-shah",
    email: "jwalinshah13@gmail.com",
    linkedin: "linkedin.com/in/jwalin-shah",
    tagline: "Reliable agent systems, measured end to end",
    oneliner: "The thesis is reliable agent systems, measured end to end. This page prints a measurement only when the linked commit states it.",
    location: "San Francisco Bay Area",
    status: "open to roles & research collabs",
    focus: [
      "Grounded evaluation",
      "Local inference",
      "Independent verification",
      "Admission records kept apart from the worker"
    ]
  };
  window.PROJECTS = [
    {
      slug: "officeqa-arena",
      title: "OfficeQA Arena",
      kicker: "Public case study \xB7 jwalin-shah/officeqa-arena \xB7 not a fork",
      problem: "Grounded numerical questions over U.S. Treasury Bulletins fail when the system picks the wrong table, row, or column.",
      works: "The public README records a shell-grep pipeline over the text corpus, a local eval script, and a trace classification that treats evidence selection as the bottleneck.",
      outcomes: [
        "OfficeQA Arena is a public grounded numerical QA case study over U.S. Treasury Bulletins.",
        "Best recorded score: 184.5 / 246 (75.0%) at $1.71 across 12 architectural rounds and ~4,400 task evaluations.",
        "48% of failures came from wrong table, row, or column picks. 0% of correctly grounded Python answers had arithmetic errors."
      ],
      evidenceHref: "https://github.com/jwalin-shah/officeqa-arena/blob/2471ed0ce97e03bfc2ed8ad9f8587faab79853cd/README.md",
      evidenceLabel: "README @ 2471ed0ce97e03bfc2ed8ad9f8587faab79853cd",
      stack: ["Python", "retrieval", "eval harness"],
      repo: "jwalin-shah/officeqa-arena"
    },
    {
      slug: "voice-engine",
      title: "Voice Engine",
      kicker: "Public original repository \xB7 jwalin-shah/voice-engine-swift \xB7 not archived",
      problem: "Dictation that leaves the machine, or that quotes a benchmark the repository does not contain, is the wrong artifact to show.",
      works: "The README describes one Swift menubar process, CoreML Moonshine, and no network at inference time. Rates that are not in that README are left out.",
      outcomes: [
        "Voice Engine's public README describes a fully local Swift/CoreML dictation app with no network at inference time.",
        "v0.1 tests pass 62/62 (`./bin/test`)."
      ],
      evidenceHref: "https://github.com/jwalin-shah/voice-engine-swift/blob/34dd2a8f2915dce24b7ec801bd80e9c0f0859ffa/README.md",
      evidenceLabel: "README @ 34dd2a8f2915dce24b7ec801bd80e9c0f0859ffa",
      stack: ["Swift", "CoreML"],
      repo: "jwalin-shah/voice-engine-swift"
    },
    {
      slug: "bridge",
      title: "Bridge",
      kicker: "Public architecture case study \xB7 jwalin-shah/bridge-architecture \xB7 runtime private",
      problem: "A worker that grades its own run can report success without an independent check.",
      works: "The public repository documents spawn, a deny-default sandbox, fresh-checkout verification, and a runnable lease-exclusivity slice (TLA+ model and Go tests).",
      outcomes: [
        "Bridge's public repository documents fresh-checkout verification and a runnable lease-exclusivity slice. The worker does not certify its own output.",
        "The public README states a private catalog of 77 invariants, 52 checked or proved at last audit.",
        "Implementation remains private."
      ],
      evidenceHref: "https://github.com/jwalin-shah/bridge-architecture/blob/558dade7aa004a7aaf8390451a2138e9cd87b6ed/README.md",
      evidenceLabel: "README @ 558dade7aa004a7aaf8390451a2138e9cd87b6ed",
      stack: ["Go", "TLA+"],
      repo: "jwalin-shah/bridge-architecture"
    },
    {
      slug: "homebase",
      title: "HomeBase",
      kicker: "Public original repository \xB7 jwalin-shah/homebase \xB7 not archived",
      problem: "Admission and receipts need a record the worker cannot mint for itself.",
      works: "The README describes an append-only ledger, loopback binding, owner-signed contract and grant admission, and routes that accept Bridge verification receipts.",
      outcomes: [
        "HomeBase's public README describes a loopback authority ledger and does not establish a production deployment."
      ],
      evidenceHref: "https://github.com/jwalin-shah/homebase/blob/85d08f1b748b5ca94b5a2a064a737de605b4ae61/README.md",
      evidenceLabel: "README @ 85d08f1b748b5ca94b5a2a064a737de605b4ae61",
      stack: ["Go"],
      repo: "jwalin-shah/homebase"
    },
    {
      slug: "trajectory",
      title: "Trajectory",
      kicker: "Public original repository \xB7 jwalin-shah/trajectory \xB7 not archived",
      problem: "Agent transcripts from different runtimes do not share one record format.",
      works: "The README describes a TypeScript API that takes a transcript string and a source name and returns validated records plus diagnostics.",
      outcomes: [
        "Trajectory's public README describes a TypeScript transcript normalizer published as @letta-ai/trajectory."
      ],
      evidenceHref: "https://github.com/jwalin-shah/trajectory/blob/18b860739033e322da1bccd738710026fe009344/README.md",
      evidenceLabel: "README @ 18b860739033e322da1bccd738710026fe009344",
      stack: ["TypeScript"],
      repo: "jwalin-shah/trajectory"
    },
    {
      slug: "openhuman",
      title: "OpenHuman",
      kicker: "Upstream contribution \xB7 tinyhumansai/openhuman \xB7 personal fork archived",
      problem: "Upstream pull requests are easy to confuse with the archived personal fork.",
      works: "The live upstream repository is tinyhumansai/openhuman. The personal fork jwalin-shah/openhuman is archived. The merged changes below are specific pull requests, not a pull-request census.",
      outcomes: [
        "Merged upstream pull request #1259 adds contact resolution and scoring.",
        "Merged upstream pull request #803 adds memory namespaces, recall citations, and provider_surfaces RPC.",
        "Merged upstream pull request #760 adds capability privacy metadata and a PrivacyPanel backed by that metadata.",
        "Merged upstream pull request #1469 preserves segmented assistant responses during reconciliation.",
        "The personal fork jwalin-shah/openhuman is archived and is not current work."
      ],
      evidenceHref: "https://github.com/tinyhumansai/openhuman/pull/1259",
      evidenceLabel: "PR #1259 @ b1b82f4202936ad745a433a48425f6830817a26e",
      evidenceLinks: [
        { href: "https://github.com/tinyhumansai/openhuman/commit/b1b82f4202936ad745a433a48425f6830817a26e", label: "PR #1259 @ b1b82f4202936ad745a433a48425f6830817a26e" },
        { href: "https://github.com/tinyhumansai/openhuman/commit/5e660f2fe83b7c2cea70d1e298687ca3c9d43d12", label: "PR #803 @ 5e660f2fe83b7c2cea70d1e298687ca3c9d43d12" },
        { href: "https://github.com/tinyhumansai/openhuman/commit/bc9e223306441ad2e02ab476ec4e449057742bdf", label: "PR #760 @ bc9e223306441ad2e02ab476ec4e449057742bdf" },
        { href: "https://github.com/tinyhumansai/openhuman/commit/87ea53c1a8ff928980aba06715e06e1e3c494a3a", label: "PR #1469 @ 87ea53c1a8ff928980aba06715e06e1e3c494a3a" },
        { href: "https://github.com/jwalin-shah/openhuman/commit/b537c1ad6790cf37bbf5d65e3de75cc429191227", label: "archived fork @ b537c1ad6790cf37bbf5d65e3de75cc429191227" }
      ],
      stack: ["Rust", "TypeScript"],
      repo: "tinyhumansai/openhuman"
    }
  ];
  window.RELATIONSHIPS = [
    "HomeBase's public README documents a Trajectory ingress route and Bridge verification-receipt routes. That is not a production integration claim.",
    "OfficeQA Arena, Voice Engine, and the OpenHuman pull requests are separate public records. This page does not tie them together with a deploy claim."
  ];
  window.DISTINCTIONS = [
    "jwalin-shah/firstmate is a fork of kunchenguid/firstmate and is not original work.",
    "The personal fork jwalin-shah/openhuman is archived and is not current work."
  ];
  window.NOTES = {
    privateWork: "One knowledge-measurement effort is private unpublished work.",
    selection: "g1-inventory/inventory.json was absent, so this list uses public repositories checked with gh repo view for this revision. No inventory disposition was applied."
  };
  window.STATS = {
    omitted: "Synthetic activity and an unevidenced repository census are omitted."
  };

  // dir-editorial.jsx
  var EditorialDir2 = () => {
    const { focus, email, oneliner } = window.PROFILE;
    const projects = window.PROJECTS;
    return /* @__PURE__ */ React.createElement("div", { className: "ed-root" }, /* @__PURE__ */ React.createElement("div", { className: "ed-paper" }, /* @__PURE__ */ React.createElement("header", { className: "ed-masthead" }, /* @__PURE__ */ React.createElement("div", { className: "ed-mast-row" }, /* @__PURE__ */ React.createElement("span", { className: "ed-mast-vol" }, "EST. 2024 \xB7 UPDATED AUG 2026"), /* @__PURE__ */ React.createElement("span", { className: "ed-mast-loc" }, "FILED FROM SF BAY")), /* @__PURE__ */ React.createElement("h1", { className: "ed-mast-title" }, "Jwalin Shah"), /* @__PURE__ */ React.createElement("div", { className: "ed-mast-rule" }), /* @__PURE__ */ React.createElement("div", { className: "ed-mast-sub" }, "Public case studies, each tied to a repository commit.")), /* @__PURE__ */ React.createElement("section", { className: "ed-lede" }, /* @__PURE__ */ React.createElement("div", { className: "ed-lede-kicker" }, "SELECTED ENGINEERING \xB7 OPEN TO ROLES & COLLABS"), /* @__PURE__ */ React.createElement("h2", { className: "ed-lede-h" }, "Systems that ", /* @__PURE__ */ React.createElement("em", null, "constrain, observe,"), " and ", /* @__PURE__ */ React.createElement("em", null, "verify"), " probabilistic agents \u2014 where a public commit is the measurement."), /* @__PURE__ */ React.createElement("p", { className: "ed-lede-p" }, /* @__PURE__ */ React.createElement("span", { className: "ed-dropcap" }, "I"), oneliner, " Decorative activity charts and unevidenced repository totals are omitted. Private work is one line, with no contents."), /* @__PURE__ */ React.createElement("div", { className: "ed-lede-meta" }, /* @__PURE__ */ React.createElement("a", { href: `mailto:${email}` }, email), /* @__PURE__ */ React.createElement("span", null, "\xB7"), /* @__PURE__ */ React.createElement("a", { href: "https://github.com/jwalin-shah", target: "_blank", rel: "noopener" }, "github.com/jwalin-shah"), /* @__PURE__ */ React.createElement("span", null, "\xB7"), /* @__PURE__ */ React.createElement("a", { href: "https://linkedin.com/in/jwalin-shah", target: "_blank", rel: "noopener" }, "linkedin/jwalin-shah"))), /* @__PURE__ */ React.createElement("section", { className: "ed-cases" }, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "SELECTED PROJECTS"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "NO. 01")), projects.map((project, i) => /* @__PURE__ */ React.createElement("article", { key: project.slug, className: "ed-case" }, /* @__PURE__ */ React.createElement("div", { className: "ed-feat-no" }, String(i + 1).padStart(2, "0")), /* @__PURE__ */ React.createElement("div", { className: "ed-feat-kicker" }, project.kicker), /* @__PURE__ */ React.createElement("h3", { className: "ed-feat-title" }, project.title), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("span", { className: "ed-case-label" }, "Problem \xB7 "), project.problem), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("span", { className: "ed-case-label" }, "What works \xB7 "), project.works), /* @__PURE__ */ React.createElement("ul", { className: "ed-outcomes" }, project.outcomes.map((outcome) => /* @__PURE__ */ React.createElement("li", { key: outcome }, outcome))), /* @__PURE__ */ React.createElement("div", { className: "ed-case-foot" }, (project.evidenceLinks || [{ href: project.evidenceHref, label: project.evidenceLabel }]).map((link) => /* @__PURE__ */ React.createElement("a", { key: link.href, href: link.href, target: "_blank", rel: "noopener" }, link.label)), /* @__PURE__ */ React.createElement("a", { href: `https://github.com/${project.repo}`, target: "_blank", rel: "noopener" }, "github.com/", project.repo), /* @__PURE__ */ React.createElement("span", null, project.stack.join(" \xB7 ")))))), /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "HOW THE PROJECTS RELATE"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "NO. 02")), /* @__PURE__ */ React.createElement("ul", { className: "ed-outcomes" }, window.RELATIONSHIPS.map((line) => /* @__PURE__ */ React.createElement("li", { key: line }, line)))), /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "FORKS, NOT ORIGINAL WORK"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "NO. 03")), /* @__PURE__ */ React.createElement("ul", { className: "ed-outcomes" }, window.DISTINCTIONS.map((line) => /* @__PURE__ */ React.createElement("li", { key: line }, line)))), /* @__PURE__ */ React.createElement("section", { className: "ed-twoup" }, /* @__PURE__ */ React.createElement("div", { className: "ed-twoup-col" }, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "FOCUS"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "NO. 04")), /* @__PURE__ */ React.createElement("ul", { className: "ed-focus-list" }, focus.map((item, i) => /* @__PURE__ */ React.createElement("li", { key: item }, /* @__PURE__ */ React.createElement("span", { className: "ed-focus-no" }, String(i + 1).padStart(2, "0")), item)))), /* @__PURE__ */ React.createElement("div", { className: "ed-twoup-col" }, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "OMITTED"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "NO. 05")), /* @__PURE__ */ React.createElement("p", { className: "ed-omit" }, window.NOTES.privateWork), /* @__PURE__ */ React.createElement("p", { className: "ed-omit" }, window.NOTES.selection), /* @__PURE__ */ React.createElement("p", { className: "ed-omit" }, window.STATS.omitted))), /* @__PURE__ */ React.createElement("section", { className: "ed-cta" }, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "COLLABORATE"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "NO. 06")), /* @__PURE__ */ React.createElement("div", { className: "ed-cta-grid" }, /* @__PURE__ */ React.createElement("div", { className: "ed-cta-text" }, /* @__PURE__ */ React.createElement("h3", { className: "ed-cta-h" }, "What I\u2019m looking for"), /* @__PURE__ */ React.createElement("ul", { className: "ed-cta-list" }, /* @__PURE__ */ React.createElement("li", null, "Agent infrastructure, sandboxing, and verification roles."), /* @__PURE__ */ React.createElement("li", null, "Evaluation work for teams shipping tool-using models."), /* @__PURE__ */ React.createElement("li", null, "Local-first inference on Apple Silicon."))), /* @__PURE__ */ React.createElement("div", { className: "ed-cta-actions" }, /* @__PURE__ */ React.createElement("a", { className: "ed-cta-btn ed-cta-btn-primary", href: `mailto:${email}?subject=Hi%20Jwalin` }, "Email me"), /* @__PURE__ */ React.createElement("a", { className: "ed-cta-btn", href: "https://linkedin.com/in/jwalin-shah", target: "_blank", rel: "noopener" }, "LinkedIn"), /* @__PURE__ */ React.createElement("a", { className: "ed-cta-btn", href: "https://github.com/jwalin-shah", target: "_blank", rel: "noopener" }, "GitHub"), /* @__PURE__ */ React.createElement("div", { className: "ed-cta-meta" }, email)))), /* @__PURE__ */ React.createElement("footer", { className: "ed-colophon" }, /* @__PURE__ */ React.createElement("div", { className: "ed-colophon-row" }, /* @__PURE__ */ React.createElement("span", null, "SET IN PLAYFAIR + SOURCE SERIF"), /* @__PURE__ */ React.createElement("span", null, "\xA9 ", (/* @__PURE__ */ new Date()).getFullYear(), " JWALIN SHAH")))));
  };
  window.EditorialDir = EditorialDir2;

  // app-entry.jsx
  var App = () => /* @__PURE__ */ React.createElement(EditorialDir, null);
  ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
})();
