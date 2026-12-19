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
      slug: "livelm",
      title: "LiveLM / Break The Web",
      disposition: "flagship",
      kicker: "flagship \xB7 jwalin-shah/livelm",
      problem: "Live web knowledge benchmarks need reproducible cost, latency, and accuracy measurements across routing tiers.",
      works: "3-Pillar Competitive Benchmark (600-Q Pillar 1, 50-Q live prospective hybrid router, 100-dossier Knowledge Density), Streamable HTTP ChatGPT MCP Gateway, and clean-room BTW Knowledge Measurement Lab.",
      outcomes: [
        "Updated Dec 18, 2026: 50-Q live prospective hybrid router achieved 98.7%\u201399.0% accuracy at 45%\u201379% lower cost; 100-dossier Knowledge Density reached 2,191\u20132,295 verified facts/$1.",
        "Deep Research runs in 16.0s at $0.0611; Stateful Delta Newsletter costs $0.003/bundle; warm /api/flash responds in 263ms.",
        "1,099 retrieval tests pass across the LiveLM retrieval stack."
      ],
      evidenceHref: "https://github.com/jwalin-shah/livelm",
      evidenceLabel: "Dec 18, 2026 benchmark update",
      stack: ["Python", "TypeScript", "MCP"],
      repo: "jwalin-shah/livelm"
    },
    {
      slug: "linktrail",
      title: "LinkTrail",
      disposition: "flagship",
      kicker: "flagship \xB7 jwalin-shah/linktrail",
      problem: "ChatGPT MCP research readers need SSRF-safe fetching, local full-text search, and structured interview rubric handoff.",
      works: "Node 24 / TypeScript 5.9 MCP server with a bundled React 19 single-file MCP UI, SQLite FTS5 indexing, pinned-public-DNS SSRF guard, and interview_session.v1 rubric handoff.",
      outcomes: [
        "26/26 tests pass covering pinned-public-DNS SSRF protection, SQLite FTS5 indexing, and interview_session.v1 rubric handoff."
      ],
      evidenceHref: "https://github.com/jwalin-shah/linktrail",
      evidenceLabel: "Dec 2026 MCP reader & studio",
      stack: ["Node 24", "TypeScript 5.9", "React 19", "SQLite FTS5"],
      repo: "jwalin-shah/linktrail"
    },
    {
      slug: "learning-os",
      title: "Learning OS",
      disposition: "flagship",
      kicker: "flagship \xB7 jwalin-shah/learning-os",
      problem: "Interactive coding tutors need capability-free execution sandboxes and tamper-evident receipts.",
      works: "Python 3.13 practice runtime with a capability-free wasi_python WASI CPython sandbox (128MB / 8s / 1.5B fuel), SHA-256 runner_receipt.v1, and strict_lock FastMCP tutor across 17 drills.",
      outcomes: [
        "25/25 WASI sandbox tests pass across 17 drills with SHA-256 runner_receipt.v1 verification."
      ],
      evidenceHref: "https://github.com/jwalin-shah/learning-os",
      evidenceLabel: "Dec 2026 WASI tutor",
      stack: ["Python 3.13", "WASI", "FastMCP"],
      repo: "jwalin-shah/learning-os"
    },
    {
      slug: "lifeops",
      title: "LifeOps",
      disposition: "flagship",
      kicker: "flagship \xB7 jwalin-shah/lifeops",
      problem: "Long-running personal automation across Mac and OCI needs cryptographic signing, single-use leases, and low memory overhead.",
      works: "Mac<->OCI Ed25519 signing broker with single-use SQLite WAL CAS leases and compacted local state.",
      outcomes: [
        "1,457+ tests pass with -84% SQLite compaction and -97.5% dispatcher RSS."
      ],
      evidenceHref: "https://github.com/jwalin-shah/lifeops",
      evidenceLabel: "Dec 2026 broker & compaction refresh",
      stack: ["Python", "SQLite WAL", "Ed25519"],
      repo: "jwalin-shah/lifeops"
    },
    {
      slug: "mintmux",
      title: "MintMux",
      disposition: "supporting",
      kicker: "supporting \xB7 jwalin-shah/mintmux",
      problem: "Terminal multiplexing for agent workflows needs scriptable PTY orchestration.",
      works: "Go 1.26 PTY multiplexer with embedded gopher-lua scripting.",
      outcomes: [
        "Go 1.26 PTY multiplexer with gopher-lua extensibility."
      ],
      evidenceHref: "https://github.com/jwalin-shah/mintmux",
      evidenceLabel: "Dec 2026 PTY multiplexer",
      stack: ["Go 1.26", "Lua"],
      repo: "jwalin-shah/mintmux"
    },
    {
      slug: "worldloop",
      title: "WorldLoop",
      disposition: "flagship",
      kicker: "flagship \xB7 jwalin-shah/worldloop",
      problem: "WorldLoop is a self-improving context, resource, and execution compiler built for CoreWeave Hacks: Agent Loops (September 12-13, 2026).",
      works: "It learns what an intelligent workflow should know, which resources it should use, and\u2014crucially\u2014how to turn successful open-ended agent behavior into a smaller typed program with explicit transitions and bounded semantic decisions.",
      outcomes: [
        "The hackathon loop diagnoses failures and proposes better context/resource/workflow policies.",
        "The public demo remains fully reproducible on sanitized fixtures."
      ],
      evidenceHref: "https://github.com/jwalin-shah/worldloop/blob/e2244b69d624894c25f80582ccf34a7b17de91f0/README.md",
      evidenceLabel: "README @ e2244b69d624894c25f80582ccf34a7b17de91f0",
      stack: ["Python"],
      repo: "jwalin-shah/worldloop"
    },
    {
      slug: "homebase",
      title: "HomeBase",
      disposition: "flagship",
      kicker: "flagship \xB7 jwalin-shah/homebase",
      problem: "Admission and receipts need a record the worker cannot mint for itself.",
      works: "The README describes an append-only ledger, loopback binding, owner-signed contract and grant admission, and routes that accept Bridge verification receipts.",
      outcomes: [
        "HomeBase's public README describes a loopback authority ledger and does not establish a production deployment.",
        "Refreshed Dec 2026: Go 1.26 runtime with 8 TLA+ & 2 Dafny specs and Seatbelt (deny default) isolation."
      ],
      evidenceHref: "https://github.com/jwalin-shah/homebase/blob/85d08f1b748b5ca94b5a2a064a737de605b4ae61/README.md",
      evidenceLabel: "README @ 85d08f1b748b5ca94b5a2a064a737de605b4ae61",
      stack: ["Go"],
      repo: "jwalin-shah/homebase"
    },
    {
      slug: "inbox",
      title: "Inbox",
      disposition: "flagship",
      kicker: "flagship \xB7 jwalin-shah/inbox",
      problem: "A privacy-first terminal UI that consolidates iMessage, Gmail, Google Calendar, Google Sheets, Apple Notes, Apple Reminders, GitHub notifications, and Google Drive into a single keyboard-driven interface.",
      works: "FastAPI backend handles all data access; TUI and agents are thin HTTP clients",
      outcomes: [
        "Local-first ML \u2014 Qwen 3.5 0.8B (MLX 4-bit), MLX Whisper, no cloud dependencies",
        "Refreshed Dec 2026: 2,034 tests pass."
      ],
      evidenceHref: "https://github.com/jwalin-shah/inbox/blob/6ae6a4c557a173d5e1dd0e5d2edfb2e7714d81a3/README.md",
      evidenceLabel: "README @ 6ae6a4c557a173d5e1dd0e5d2edfb2e7714d81a3",
      stack: ["Python"],
      repo: "jwalin-shah/inbox"
    },
    {
      slug: "personal-assistant",
      title: "Personal Assistant",
      disposition: "flagship",
      kicker: "flagship \xB7 jwalin-shah/personal-assistant",
      problem: "Most assistant demos optimize for chat quality. This project optimizes for execution quality:",
      works: "Local-first assistant runtime for turning natural-language requests into reliable tool execution.",
      outcomes: [
        "Deterministic-first routing with LLM fallback",
        "This repository does not implement multi-agent orchestration/handoff systems."
      ],
      evidenceHref: "https://github.com/jwalin-shah/personal-assistant/blob/eeb7002e8d5a26fa6bde0ef3ce8a974c36c921a3/README.md",
      evidenceLabel: "README @ eeb7002e8d5a26fa6bde0ef3ce8a974c36c921a3",
      stack: ["TypeScript"],
      repo: "jwalin-shah/personal-assistant"
    },
    {
      slug: "voice-engine",
      title: "Voice Engine",
      disposition: "flagship",
      kicker: "flagship \xB7 jwalin-shah/voice-engine-swift",
      problem: "Dictation that leaves the machine, or that quotes a benchmark the repository does not contain, is the wrong artifact to show.",
      works: "The README describes one Swift menubar process, CoreML Moonshine, and no network at inference time. Rates that are not in that README are left out.",
      outcomes: [
        "Voice Engine's public README describes a fully local Swift/CoreML dictation app with no network at inference time.",
        "tests pass (`./bin/test` \u2014 62/62)."
      ],
      evidenceHref: "https://github.com/jwalin-shah/voice-engine-swift/blob/34dd2a8f2915dce24b7ec801bd80e9c0f0859ffa/README.md",
      evidenceLabel: "README @ 34dd2a8f2915dce24b7ec801bd80e9c0f0859ffa",
      stack: ["Swift", "CoreML"],
      repo: "jwalin-shah/voice-engine-swift"
    },
    {
      slug: "bridge",
      title: "Bridge",
      disposition: "flagship",
      kicker: "flagship \xB7 jwalin-shah/bridge-architecture",
      problem: "A worker that grades its own run can report success without an independent check.",
      works: "The public repository documents spawn, a deny-default sandbox, fresh-checkout verification, and a runnable lease-exclusivity slice (TLA+ model and Go tests).",
      outcomes: [
        "Bridge's public repository documents fresh-checkout verification and a runnable lease-exclusivity slice. The worker does not certify its own output.",
        "The public README states a private catalog of 77 invariants, 52 checked or proved at last audit.",
        "Refreshed Dec 2026: Go 1.26, 8 TLA+ & 2 Dafny specs, Seatbelt (deny default).",
        "Implementation remains private."
      ],
      evidenceHref: "https://github.com/jwalin-shah/bridge-architecture/blob/558dade7aa004a7aaf8390451a2138e9cd87b6ed/README.md",
      evidenceLabel: "README @ 558dade7aa004a7aaf8390451a2138e9cd87b6ed",
      stack: ["Go", "TLA+"],
      repo: "jwalin-shah/bridge-architecture"
    },
    {
      slug: "officeqa-arena",
      title: "OfficeQA Arena",
      disposition: "research_prototype",
      kicker: "research_prototype \xB7 jwalin-shah/officeqa-arena",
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
      slug: "trajectory",
      title: "Trajectory",
      disposition: "supporting",
      kicker: "supporting \xB7 jwalin-shah/trajectory",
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
      slug: "axioms",
      title: "Axioms",
      disposition: "supporting",
      kicker: "supporting \xB7 jwalin-shah/axioms",
      outcomes: [
        "Universal engineering invariants extracted from battle-tested production systems (TCP, PostgreSQL, Redis, Linux, TLS, etc.) and formal textbooks (CLRS, TAPL, PFPL, etc.)."
      ],
      evidenceHref: "https://github.com/jwalin-shah/axioms/blob/347b483387a55d6cb578cad92cf867324a456cd0/README.md",
      evidenceLabel: "README @ 347b483387a55d6cb578cad92cf867324a456cd0",
      stack: ["Python"],
      repo: "jwalin-shah/axioms"
    },
    {
      slug: "m5tools",
      title: "M5 Tools",
      disposition: "supporting",
      kicker: "supporting \xB7 jwalin-shah/m5tools",
      outcomes: [
        "One-line system description coming soon."
      ],
      evidenceHref: "https://github.com/jwalin-shah/m5tools/blob/2cffb126c8584da48604bbd0c10e0fed79588ecc/README.md",
      evidenceLabel: "README @ 2cffb126c8584da48604bbd0c10e0fed79588ecc",
      stack: ["C", "Go"],
      repo: "jwalin-shah/m5tools"
    },
    {
      slug: "data-connect-framework",
      title: "Data Connect Framework",
      disposition: "consolidate",
      kicker: "consolidate \xB7 jwalin-shah/data-connect-framework",
      outcomes: [
        "This repository contains the public, privacy-safe framework for the Personal Data Engine: schema-driven ingestion, normalization, canonical entity modeling, and export lanes across heterogeneous personal datasets."
      ],
      evidenceHref: "https://github.com/jwalin-shah/data-connect-framework/blob/bcbe13aa79825a1d9767efcb8a560e11ee04114f/README.md",
      evidenceLabel: "README @ bcbe13aa79825a1d9767efcb8a560e11ee04114f",
      stack: ["Python"],
      repo: "jwalin-shah/data-connect-framework"
    },
    {
      slug: "openhuman",
      title: "OpenHuman",
      disposition: "historical",
      kicker: "historical \xB7 tinyhumansai/openhuman \xB7 archived fork",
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
    "upstream_fork \xB7 jwalin-shah/firstmate is a fork of kunchenguid/firstmate and is not original work."
  ];
  window.NOTES = {
    privateWork: "One knowledge-measurement effort is private unpublished work.",
    selection: "Dispositions were applied from g1-inventory/inventory.json sha256 b6e56f99d82cabaacc6eb2a417b64197a596a04b1917c29b2a9c8266b87618f6."
  };
  window.STATS = {
    omitted: "Synthetic activity and an unevidenced repository census are omitted."
  };

  // dir-editorial.jsx
  var GROUP_ORDER = ["flagship", "research_prototype", "supporting", "consolidate", "historical"];
  var CaseStudy = ({ project, i }) => /* @__PURE__ */ React.createElement("article", { className: "ed-case" }, /* @__PURE__ */ React.createElement("div", { className: "ed-feat-no" }, String(i + 1).padStart(2, "0")), /* @__PURE__ */ React.createElement("div", { className: "ed-feat-kicker" }, project.kicker), /* @__PURE__ */ React.createElement("h3", { className: "ed-feat-title" }, project.title), project.problem ? /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("span", { className: "ed-case-label" }, "Problem \xB7 "), project.problem) : null, project.works ? /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("span", { className: "ed-case-label" }, "What works \xB7 "), project.works) : null, /* @__PURE__ */ React.createElement("ul", { className: "ed-outcomes" }, project.outcomes.map((outcome) => /* @__PURE__ */ React.createElement("li", { key: outcome }, outcome))), /* @__PURE__ */ React.createElement("div", { className: "ed-case-foot" }, (project.evidenceLinks || [{ href: project.evidenceHref, label: project.evidenceLabel }]).map((link) => /* @__PURE__ */ React.createElement("a", { key: link.href, href: link.href, target: "_blank", rel: "noopener" }, link.label)), /* @__PURE__ */ React.createElement("a", { href: `https://github.com/${project.repo}`, target: "_blank", rel: "noopener" }, "github.com/", project.repo), /* @__PURE__ */ React.createElement("span", null, project.stack.join(" \xB7 "))));
  var EditorialDir2 = () => {
    const { focus, email, oneliner } = window.PROFILE;
    const projects = window.PROJECTS;
    return /* @__PURE__ */ React.createElement("div", { className: "ed-root" }, /* @__PURE__ */ React.createElement("div", { className: "ed-paper" }, /* @__PURE__ */ React.createElement("header", { className: "ed-masthead" }, /* @__PURE__ */ React.createElement("div", { className: "ed-mast-row" }, /* @__PURE__ */ React.createElement("span", { className: "ed-mast-vol" }, "PUBLISHED 2026-12-19"), /* @__PURE__ */ React.createElement("span", { className: "ed-mast-loc" }, "FILED FROM SF BAY")), /* @__PURE__ */ React.createElement("h1", { className: "ed-mast-title" }, "Jwalin Shah"), /* @__PURE__ */ React.createElement("div", { className: "ed-mast-rule" }), /* @__PURE__ */ React.createElement("div", { className: "ed-mast-sub" }, "Public case studies, each tied to a repository commit.")), /* @__PURE__ */ React.createElement("section", { className: "ed-lede" }, /* @__PURE__ */ React.createElement("div", { className: "ed-lede-kicker" }, "SELECTED ENGINEERING \xB7 OPEN TO ROLES & COLLABS"), /* @__PURE__ */ React.createElement("h2", { className: "ed-lede-h" }, "Systems that ", /* @__PURE__ */ React.createElement("em", null, "constrain, observe,"), " and ", /* @__PURE__ */ React.createElement("em", null, "verify"), " probabilistic agents \u2014 where a public commit is the measurement."), /* @__PURE__ */ React.createElement("p", { className: "ed-lede-p" }, /* @__PURE__ */ React.createElement("span", { className: "ed-dropcap" }, "I"), oneliner, " Decorative activity charts and unevidenced repository totals are omitted. Private work is one line, with no contents."), /* @__PURE__ */ React.createElement("div", { className: "ed-lede-meta" }, /* @__PURE__ */ React.createElement("a", { href: `mailto:${email}` }, email), /* @__PURE__ */ React.createElement("span", null, "\xB7"), /* @__PURE__ */ React.createElement("a", { href: "https://github.com/jwalin-shah", target: "_blank", rel: "noopener" }, "github.com/jwalin-shah"), /* @__PURE__ */ React.createElement("span", null, "\xB7"), /* @__PURE__ */ React.createElement("a", { href: "https://linkedin.com/in/jwalin-shah", target: "_blank", rel: "noopener" }, "linkedin/jwalin-shah"))), GROUP_ORDER.map((disposition, groupIndex) => {
      const group = projects.filter((project) => project.disposition === disposition);
      if (!group.length) return null;
      return /* @__PURE__ */ React.createElement("section", { className: "ed-cases", key: disposition }, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, disposition), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "NO. ", String(groupIndex + 1).padStart(2, "0"))), group.map((project, i) => /* @__PURE__ */ React.createElement(CaseStudy, { key: project.slug, project, i })));
    }), /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "HOW THE PROJECTS RELATE"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "NO. 06")), /* @__PURE__ */ React.createElement("ul", { className: "ed-outcomes" }, window.RELATIONSHIPS.map((line) => /* @__PURE__ */ React.createElement("li", { key: line }, line)))), /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "upstream_fork"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "NO. 07")), /* @__PURE__ */ React.createElement("ul", { className: "ed-outcomes" }, window.DISTINCTIONS.map((line) => /* @__PURE__ */ React.createElement("li", { key: line }, line)))), /* @__PURE__ */ React.createElement("section", { className: "ed-twoup" }, /* @__PURE__ */ React.createElement("div", { className: "ed-twoup-col" }, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "FOCUS"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "NO. 08")), /* @__PURE__ */ React.createElement("ul", { className: "ed-focus-list" }, focus.map((item, i) => /* @__PURE__ */ React.createElement("li", { key: item }, /* @__PURE__ */ React.createElement("span", { className: "ed-focus-no" }, String(i + 1).padStart(2, "0")), item)))), /* @__PURE__ */ React.createElement("div", { className: "ed-twoup-col" }, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "OMITTED"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "NO. 09")), /* @__PURE__ */ React.createElement("p", { className: "ed-omit" }, window.NOTES.privateWork), /* @__PURE__ */ React.createElement("p", { className: "ed-omit" }, window.NOTES.selection), /* @__PURE__ */ React.createElement("p", { className: "ed-omit" }, window.STATS.omitted))), /* @__PURE__ */ React.createElement("section", { className: "ed-cta" }, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "COLLABORATE"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "NO. 10")), /* @__PURE__ */ React.createElement("div", { className: "ed-cta-grid" }, /* @__PURE__ */ React.createElement("div", { className: "ed-cta-text" }, /* @__PURE__ */ React.createElement("h3", { className: "ed-cta-h" }, "What I\u2019m looking for"), /* @__PURE__ */ React.createElement("ul", { className: "ed-cta-list" }, /* @__PURE__ */ React.createElement("li", null, "Agent infrastructure, sandboxing, and verification roles."), /* @__PURE__ */ React.createElement("li", null, "Evaluation work for teams shipping tool-using models."), /* @__PURE__ */ React.createElement("li", null, "Local-first inference on Apple Silicon."))), /* @__PURE__ */ React.createElement("div", { className: "ed-cta-actions" }, /* @__PURE__ */ React.createElement("a", { className: "ed-cta-btn ed-cta-btn-primary", href: `mailto:${email}?subject=Hi%20Jwalin` }, "Email me"), /* @__PURE__ */ React.createElement("a", { className: "ed-cta-btn", href: "https://linkedin.com/in/jwalin-shah", target: "_blank", rel: "noopener" }, "LinkedIn"), /* @__PURE__ */ React.createElement("a", { className: "ed-cta-btn", href: "https://github.com/jwalin-shah", target: "_blank", rel: "noopener" }, "GitHub"), /* @__PURE__ */ React.createElement("div", { className: "ed-cta-meta" }, email)))), /* @__PURE__ */ React.createElement("footer", { className: "ed-colophon" }, /* @__PURE__ */ React.createElement("div", { className: "ed-colophon-row" }, /* @__PURE__ */ React.createElement("span", null, "SET IN PLAYFAIR + SOURCE SERIF"), /* @__PURE__ */ React.createElement("span", null, "\xA9 ", (/* @__PURE__ */ new Date()).getFullYear(), " JWALIN SHAH")))));
  };
  window.EditorialDir = EditorialDir2;

  // app-entry.jsx
  var App = () => /* @__PURE__ */ React.createElement(EditorialDir, null);
  ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
})();
