(() => {
  // data.jsx
  window.PROFILE = {
    name: "Jwalin Shah",
    handle: "jwalin-shah",
    email: "jwalinshah13@gmail.com",
    linkedin: "linkedin.com/in/jwalin-shah",
    tagline: "AI Systems Engineer \xB7 Agent Infrastructure, Grounded Evaluation & Local Inference",
    oneliner: "I build verifiable agent infrastructure, post-cutoff evaluation harnesses, sandboxed MCP tools, and local Apple Silicon inference\u2014where every claim is tied to a measurable run or commit.",
    location: "San Francisco Bay Area",
    status: "Open to roles & research collaborations",
    focus: ["Grounded evaluation", "Local inference", "Independent verification", "Sandboxed agent infrastructure"]
  };
  window.HEADLINE_METRICS = [
    { value: "98.7%\u201399.0%", label: "LiveLM Hybrid Router", sub: "45%\u201379% cost cut \xB7 2,191\u20132,295 facts/$1" },
    { value: "184.5 / 246", label: "OfficeQA Arena (75.0%)", sub: "$1.71 full run \xB7 0% grounded math error" },
    { value: "77 Invariants", label: "Formal & Kernel Sandboxes", sub: "8 TLA+ & 2 Dafny specs \xB7 Seatbelt deny-default" },
    { value: "69 PRs Merged", label: "OpenHuman (Rust / TS)", sub: "43k+\u2605 agent harness \xB7 memory, privacy & RPC" },
    { value: "62/62 & 25/25", label: "On-Device & WASI Runtimes", sub: "CoreML Moonshine ANE \xB7 WASI CPython tutor" },
    { value: "1,457+ & 2,034", label: "LifeOps & Inbox Suites", sub: "-84% SQLite compaction \xB7 local MLX" }
  ];
  window.EXPERIENCE = [
    { org: "Break the Web \u2014 LiveLM", role: "AI Systems & Evaluation Engineer", period: "2026 \u2013 Present", summary: "Built the 3-Pillar live web benchmark (600-Q Pillar 1, 50-Q prospective hybrid router, 100-dossier Knowledge Density), a Streamable HTTP ChatGPT MCP Gateway at 263ms warm latency, and 1,099 retrieval tests." },
    { org: "tinyhumansai \u2014 OpenHuman", role: "Open-Source Contributor (Rust & TypeScript)", period: "2026", summary: "Landed 69 merged PRs across memory namespaces and recall citations (#803), contact resolution and scoring (#1259), capability privacy metadata (#760), and segmented chat reconciliation (#1469)." },
    { org: "Skild AI", role: "Data Operations Lead", period: "2025", summary: "Led multi-platform robotics data collection, quality triage, and evaluation operations across distributed hardware workflows." }
  ];
  window.CATEGORY_TABS = [
    { id: "all", label: "All Systems (17)" },
    { id: "governance", label: "Agent Governance & Infra" },
    { id: "evaluation", label: "Evaluation & Retrieval" },
    { id: "mcp", label: "ChatGPT MCP & Local Apps" },
    { id: "systems", label: "On-Device, Rust & Hardware" }
  ];
  window.ARCHITECTURE_STAGES = [
    { step: "01", title: "Sources & Indexing", desc: "Local-first ingestion, SQLite FTS5 indexing, schema normalization, and transcript parsing.", tags: "LinkTrail \xB7 Trajectory \xB7 Data Connect" },
    { step: "02", title: "Owner Admission", desc: "Append-only loopback authority ledgers, Ed25519 signed leases, and single-use grants kept outside workers.", tags: "HomeBase \xB7 LifeOps" },
    { step: "03", title: "Sandboxed Execution", desc: "Deny-default macOS Seatbelt isolation, capability-free WASI CPython sandboxes, and scriptable PTY orchestration.", tags: "Bridge \xB7 Learning OS \xB7 MintMux" },
    { step: "04", title: "Independent Verification", desc: "Fresh-checkout checks, TLA+ and Dafny formal specs, and SHA-256 tamper-evident receipts.", tags: "Bridge \xB7 HomeBase \xB7 Axioms" },
    { step: "05", title: "Receipts & Evals", desc: "Post-cutoff live web benchmarks, grounded numerical QA harnesses, and hybrid cost/accuracy routing.", tags: "LiveLM \xB7 OfficeQA Arena \xB7 WorldLoop" }
  ];
  window.PROJECTS = [
    {
      slug: "livelm",
      title: "LiveLM / Break The Web",
      category: "evaluation",
      isPrivate: true,
      refSha: "b578a70",
      kicker: "Evaluation & MCP \xB7 Private Repo",
      problem: "Live web knowledge benchmarks need reproducible cost, latency, and accuracy measurements across routing tiers.",
      works: "3-Pillar Competitive Benchmark (600-Q Pillar 1, 50-Q live prospective hybrid router, 100-dossier Knowledge Density), Streamable HTTP ChatGPT MCP Gateway, and clean-room BTW Knowledge Measurement Lab.",
      outcomes: [
        "Updated Dec 18, 2026: 50-Q live prospective hybrid router achieved 98.7%\u201399.0% accuracy at 45%\u201379% lower cost; 100-dossier Knowledge Density reached 2,191\u20132,295 verified facts/$1.",
        "Deep Research runs in 16.0s at $0.0611; Stateful Delta Newsletter costs $0.003/bundle; warm /api/flash responds in 263ms.",
        "1,099 retrieval tests pass across the LiveLM retrieval stack."
      ],
      evidenceHref: "https://github.com/jwalin-shah/livelm-competitive-benchmark#dec-2026-refresh-b578a70",
      evidenceLabel: "Dec 18, 2026 benchmark update",
      stack: ["Python", "TypeScript", "MCP"],
      repo: "jwalin-shah/livelm"
    },
    {
      slug: "officeqa-arena",
      title: "OfficeQA Arena",
      category: "evaluation",
      isPrivate: false,
      kicker: "Grounded Eval \xB7 Public Case Study",
      problem: "Grounded numerical questions over U.S. Treasury Bulletins fail when the system picks the wrong table, row, or column.",
      works: "Shell-grep retrieval pipeline over the full text corpus, local evaluation harness, and trace classification isolating evidence selection as the primary bottleneck.",
      outcomes: [
        "184.5 / 246 (75.0%) best recorded score at $1.71 across 12 architectural rounds and ~4,400 task evaluations.",
        "48% of failures came from wrong table, row, or column picks, while 0% of correctly grounded Python answers had arithmetic errors."
      ],
      evidenceHref: "https://github.com/jwalin-shah/officeqa-arena/blob/2471ed0ce97e03bfc2ed8ad9f8587faab79853cd/README.md",
      evidenceLabel: "Verified @ 2471ed0",
      stack: ["Python", "Retrieval", "Eval Harness"],
      repo: "jwalin-shah/officeqa-arena"
    },
    {
      slug: "lifeops",
      title: "LifeOps",
      category: "governance",
      isPrivate: true,
      refSha: "0a46169",
      kicker: "Agent Governance \xB7 Private Repo",
      problem: "Long-running personal automation across Mac and OCI needs cryptographic signing, single-use leases, and low memory overhead.",
      works: "Mac<->OCI Ed25519 signing broker with single-use SQLite WAL CAS leases and compacted local state.",
      outcomes: [
        "1,457+ tests pass with -84% SQLite compaction and -97.5% dispatcher RSS."
      ],
      evidenceHref: "https://github.com/jwalin-shah/lifeops-service#dec-2026-refresh-0a46169",
      evidenceLabel: "Dec 2026 broker & compaction refresh",
      stack: ["Python", "SQLite WAL", "Ed25519"],
      repo: "jwalin-shah/lifeops"
    },
    {
      slug: "bridge",
      title: "Bridge",
      category: "governance",
      isPrivate: false,
      kicker: "Verification & Sandboxing \xB7 Public Architecture",
      problem: "A worker that grades its own run can report success without an independent check.",
      works: "Documents spawn, a deny-default sandbox, fresh-checkout verification, and a runnable lease-exclusivity slice with a TLA+ model and Go tests.",
      outcomes: [
        "77 invariants cataloged (52 checked or proved at last audit), with the worker separated from certification.",
        "Refreshed Dec 2026: Go 1.26 runtime, 8 TLA+ & 2 Dafny specs, and macOS Seatbelt (deny default) isolation."
      ],
      evidenceHref: "https://github.com/jwalin-shah/bridge-architecture/blob/558dade7aa004a7aaf8390451a2138e9cd87b6ed/README.md",
      evidenceLabel: "Architecture @ 558dade",
      stack: ["Go 1.26", "TLA+", "Dafny", "Seatbelt"],
      repo: "jwalin-shah/bridge-architecture"
    },
    {
      slug: "homebase",
      title: "HomeBase",
      category: "governance",
      isPrivate: false,
      kicker: "Authority Ledger \xB7 Public Architecture",
      problem: "Admission and receipts need a record the worker cannot mint for itself.",
      works: "Append-only loopback authority ledger with owner-signed contract and grant admission plus routes accepting Bridge verification receipts.",
      outcomes: [
        "Go 1.26 runtime with 8 TLA+ & 2 Dafny specs and Seatbelt (deny default) isolation."
      ],
      evidenceHref: "https://github.com/jwalin-shah/homebase/blob/85d08f1b748b5ca94b5a2a064a737de605b4ae61/README.md",
      evidenceLabel: "Verified @ 85d08f1",
      stack: ["Go 1.26", "TLA+", "Dafny"],
      repo: "jwalin-shah/homebase"
    },
    {
      slug: "worldloop",
      title: "WorldLoop",
      category: "governance",
      isPrivate: false,
      kicker: "Execution Compiler \xB7 CoreWeave Hacks",
      problem: "Open-ended agent loops are expensive to repeat without turning successful trajectories into typed, bounded programs.",
      works: "Self-improving context, resource, and execution compiler that compiles successful agent behavior into smaller typed programs with explicit transitions and bounded semantic decisions.",
      outcomes: [
        "Built for CoreWeave Hacks: Agent Loops (September 12-13, 2026) to diagnose failures and propose improved context, resource, and workflow policies.",
        "Public demo remains fully reproducible on sanitized fixtures."
      ],
      evidenceHref: "https://github.com/jwalin-shah/worldloop/blob/e2244b69d624894c25f80582ccf34a7b17de91f0/README.md",
      evidenceLabel: "Verified @ e2244b6",
      stack: ["Python", "Workflow Compiler"],
      repo: "jwalin-shah/worldloop"
    },
    {
      slug: "linktrail",
      title: "LinkTrail",
      category: "mcp",
      isPrivate: true,
      refSha: "a4f8961",
      kicker: "ChatGPT MCP \xB7 Private Repo",
      problem: "ChatGPT MCP research readers need SSRF-safe fetching, local full-text search, and structured interview rubric handoff.",
      works: "Node 24 / TypeScript 5.9 MCP server with a bundled React 19 single-file MCP UI, SQLite FTS5 indexing, pinned-public-DNS SSRF guard, and interview_session.v1 rubric handoff.",
      outcomes: [
        "26/26 tests pass covering pinned-public-DNS SSRF protection, SQLite FTS5 indexing, and interview_session.v1 rubric handoff."
      ],
      evidenceHref: "https://github.com/jwalin-shah/linktrail/commit/a4f8961",
      evidenceLabel: "Dec 2026 MCP reader & studio",
      stack: ["Node 24", "TypeScript 5.9", "React 19", "SQLite FTS5"],
      repo: "jwalin-shah/linktrail"
    },
    {
      slug: "learning-os",
      title: "Learning OS",
      category: "mcp",
      isPrivate: true,
      refSha: "33b590c",
      kicker: "WASI Sandbox & MCP \xB7 Private Repo",
      problem: "Interactive coding tutors need capability-free execution sandboxes and tamper-evident receipts.",
      works: "Python 3.13 practice runtime with a capability-free wasi_python WASI CPython sandbox (128MB / 8s / 1.5B fuel), SHA-256 runner_receipt.v1, and strict_lock FastMCP tutor across 17 drills.",
      outcomes: [
        "25/25 WASI sandbox tests pass across 17 drills with SHA-256 runner_receipt.v1 verification."
      ],
      evidenceHref: "https://github.com/jwalin-shah/learning-os/commit/33b590c",
      evidenceLabel: "Dec 2026 WASI tutor",
      stack: ["Python 3.13", "WASI", "FastMCP"],
      repo: "jwalin-shah/learning-os"
    },
    {
      slug: "inbox",
      title: "Inbox",
      category: "mcp",
      isPrivate: false,
      kicker: "Local-First Workspace \xB7 Public Repo",
      problem: "A privacy-first terminal UI that consolidates iMessage, Gmail, Google Calendar, Google Sheets, Apple Notes, Apple Reminders, GitHub notifications, and Google Drive into a single keyboard-driven interface.",
      works: "FastAPI backend owns all data access while TUI and agents remain thin HTTP clients.",
      outcomes: [
        "Local-first ML via Qwen 3.5 0.8B (MLX 4-bit) and MLX Whisper with zero cloud dependencies.",
        "2,034 tests pass across the refreshed Dec 2026 stack."
      ],
      evidenceHref: "https://github.com/jwalin-shah/inbox/blob/6ae6a4c557a173d5e1dd0e5d2edfb2e7714d81a3/README.md",
      evidenceLabel: "Verified @ 6ae6a4c",
      stack: ["Python", "FastAPI", "MLX"],
      repo: "jwalin-shah/inbox"
    },
    {
      slug: "personal-assistant",
      title: "Personal Assistant",
      category: "mcp",
      isPrivate: false,
      kicker: "Tool Execution \xB7 Public Repo",
      problem: "Most assistant demos optimize for chat quality instead of deterministic tool execution.",
      works: "Local-first assistant runtime turning natural-language requests into reliable tool execution with deterministic-first routing and LLM fallback.",
      outcomes: [
        "Deterministic-first routing with scoped LLM fallback for reliable local execution."
      ],
      evidenceHref: "https://github.com/jwalin-shah/personal-assistant/blob/eeb7002e8d5a26fa6bde0ef3ce8a974c36c921a3/README.md",
      evidenceLabel: "Verified @ eeb7002",
      stack: ["TypeScript", "Local Routing"],
      repo: "jwalin-shah/personal-assistant"
    },
    {
      slug: "voice-engine",
      title: "Voice Engine",
      category: "systems",
      isPrivate: false,
      kicker: "On-Device Inference \xB7 Public Repo",
      problem: "Local dictation should never stream microphone audio off the machine.",
      works: "Single Swift menubar process running CoreML Moonshine on Apple Silicon with zero network calls at inference time.",
      outcomes: [
        "62/62 tests pass via `./bin/test` with fully local CoreML inference."
      ],
      evidenceHref: "https://github.com/jwalin-shah/voice-engine-swift/blob/34dd2a8f2915dce24b7ec801bd80e9c0f0859ffa/README.md",
      evidenceLabel: "Verified @ 34dd2a8",
      stack: ["Swift", "CoreML", "ANE"],
      repo: "jwalin-shah/voice-engine-swift"
    },
    {
      slug: "openhuman",
      title: "OpenHuman",
      category: "systems",
      isPrivate: false,
      kicker: "Open-Source Rust / TS \xB7 Upstream PRs",
      problem: "Production open-source agent harnesses require safe memory namespaces, explicit privacy metadata, and resilient chat reconciliation.",
      works: "Upstream contributions to tinyhumansai/openhuman spanning Rust core RPCs, privacy controls, and reconciliation logic.",
      outcomes: [
        "Merged PR #1259 adds contact resolution and scoring.",
        "Merged PR #803 adds memory namespaces, recall citations, and provider_surfaces RPC.",
        "Merged PR #760 adds capability privacy metadata and a PrivacyPanel backed by that metadata.",
        "Merged PR #1469 preserves segmented assistant responses during reconciliation."
      ],
      evidenceHref: "https://github.com/tinyhumansai/openhuman/commit/b1b82f4202936ad745a433a48425f6830817a26e",
      evidenceLabel: "PR #1259 @ b1b82f4",
      evidenceLinks: [
        { href: "https://github.com/tinyhumansai/openhuman/commit/b1b82f4202936ad745a433a48425f6830817a26e", label: "PR #1259" },
        { href: "https://github.com/tinyhumansai/openhuman/commit/5e660f2fe83b7c2cea70d1e298687ca3c9d43d12", label: "PR #803" },
        { href: "https://github.com/tinyhumansai/openhuman/commit/bc9e223306441ad2e02ab476ec4e449057742bdf", label: "PR #760" },
        { href: "https://github.com/tinyhumansai/openhuman/commit/87ea53c1a8ff928980aba06715e06e1e3c494a3a", label: "PR #1469" }
      ],
      stack: ["Rust", "TypeScript", "RPC"],
      repo: "tinyhumansai/openhuman"
    },
    {
      slug: "m5tools",
      title: "M5 Tools",
      category: "systems",
      isPrivate: false,
      kicker: "Hardware Telemetry \xB7 Public Repo",
      problem: "Apple Silicon thermal control and telemetry logging need minimal runtime overhead and compact binary formats.",
      works: "C99 m5fand/m5logd daemons with M5LOGv2 binary-delta logging paired with a Go m5mon CLI reading IOKit AppleSMC sensors.",
      outcomes: [
        "Low-overhead C99 and Go AppleSMC thermal and telemetry suite for Apple Silicon."
      ],
      evidenceHref: "https://github.com/jwalin-shah/m5tools/blob/c6e776bd8e6c7383422afa1b9a43214d05a5a8ec/README.md",
      evidenceLabel: "Verified @ c6e776b",
      stack: ["C99", "Go", "IOKit"],
      repo: "jwalin-shah/m5tools"
    },
    {
      slug: "mintmux",
      title: "MintMux",
      category: "governance",
      isPrivate: true,
      refSha: "42005c4",
      kicker: "PTY Orchestration \xB7 Private Repo",
      problem: "Terminal multiplexing for agent workflows needs scriptable PTY orchestration.",
      works: "Go 1.26 PTY multiplexer with embedded gopher-lua scripting.",
      outcomes: [
        "Go 1.26 PTY multiplexer with gopher-lua extensibility."
      ],
      evidenceHref: "https://github.com/jwalin-shah/mintmux/commit/42005c4",
      evidenceLabel: "Dec 2026 PTY multiplexer",
      stack: ["Go 1.26", "Lua"],
      repo: "jwalin-shah/mintmux"
    },
    {
      slug: "trajectory",
      title: "Trajectory",
      category: "evaluation",
      isPrivate: false,
      kicker: "Transcript Normalizer \xB7 Public Repo",
      problem: "Agent transcripts from different runtimes do not share one record format.",
      works: "TypeScript API taking a transcript string and source name and returning validated records with diagnostics.",
      outcomes: [
        "Published as @letta-ai/trajectory for cross-runtime transcript normalization."
      ],
      evidenceHref: "https://github.com/jwalin-shah/trajectory/blob/18b860739033e322da1bccd738710026fe009344/README.md",
      evidenceLabel: "Verified @ 18b8607",
      stack: ["TypeScript", "Validation"],
      repo: "jwalin-shah/trajectory"
    },
    {
      slug: "axioms",
      title: "Axioms",
      category: "governance",
      isPrivate: false,
      kicker: "Engineering Invariants \xB7 Public Repo",
      problem: "Hard-won invariants from systems engineering and formal CS texts are rarely collected in a machine-usable catalog.",
      works: "Curated repository of universal engineering invariants grounded in production systems and foundational textbooks.",
      outcomes: [
        "Universal engineering invariants extracted from TCP, PostgreSQL, Redis, Linux, TLS, CLRS, TAPL, and PFPL."
      ],
      evidenceHref: "https://github.com/jwalin-shah/axioms/blob/347b483387a55d6cb578cad92cf867324a456cd0/README.md",
      evidenceLabel: "Verified @ 347b483",
      stack: ["Python", "Systems"],
      repo: "jwalin-shah/axioms"
    },
    {
      slug: "data-connect-framework",
      title: "Data Connect Framework",
      category: "mcp",
      isPrivate: false,
      kicker: "Data Pipeline \xB7 Public Repo",
      problem: "Personal datasets across heterogeneous providers need schema-driven ingestion and privacy-safe export lanes.",
      works: "Public, privacy-safe framework for schema-driven ingestion, normalization, canonical entity modeling, and export lanes.",
      outcomes: [
        "Reusable schema-driven ingestion and canonical entity modeling framework for heterogeneous personal datasets."
      ],
      evidenceHref: "https://github.com/jwalin-shah/data-connect-framework/blob/bcbe13aa79825a1d9767efcb8a560e11ee04114f/README.md",
      evidenceLabel: "Verified @ bcbe13a",
      stack: ["Python", "Schemas"],
      repo: "jwalin-shah/data-connect-framework"
    }
  ];
  window.RELATIONSHIPS = [
    "HomeBase documents a Trajectory ingress route and Bridge verification-receipt routes as a standalone target architecture.",
    "LiveLM, OfficeQA Arena, Voice Engine, and OpenHuman PRs are independent systems rather than a single deployed monolith."
  ];
  window.DISTINCTIONS = [
    "jwalin-shah/firstmate is a fork of kunchenguid/firstmate and is attributed to upstream."
  ];
  window.NOTES = {
    privateWork: "Five active systems (LiveLM, LinkTrail, Learning OS, LifeOps, MintMux) live in private repositories; their cards display verified December 2026 commit references instead of public repo links.",
    selection: "Upstream OpenHuman work points directly to merged PRs in tinyhumansai/openhuman; the personal fork jwalin-shah/openhuman is archived."
  };
  window.STATS = {
    omitted: "Portfolio metrics reflect recorded benchmark runs, test suites, and merged commits."
  };

  // dir-editorial.jsx
  var { useState, useEffect, useMemo } = React;
  var CaseStudyCard = ({ project, index }) => {
    const links = project.evidenceLinks || [
      { href: project.evidenceHref, label: project.evidenceLabel }
    ];
    return /* @__PURE__ */ React.createElement("article", { className: "ed-case" }, /* @__PURE__ */ React.createElement("div", { className: "ed-case-head" }, /* @__PURE__ */ React.createElement("span", { className: "ed-case-kicker" }, project.kicker), /* @__PURE__ */ React.createElement("span", { className: "ed-case-no" }, String(index + 1).padStart(2, "0"))), /* @__PURE__ */ React.createElement("div", { className: "ed-case-title-row" }, /* @__PURE__ */ React.createElement("h3", { className: "ed-case-title" }, project.title), /* @__PURE__ */ React.createElement("span", { className: `ed-vis-badge ${project.isPrivate ? "ed-vis-private" : "ed-vis-public"}` }, project.isPrivate ? "Private Repo" : "Public Repo")), project.problem ? /* @__PURE__ */ React.createElement("p", { className: "ed-case-p" }, /* @__PURE__ */ React.createElement("span", { className: "ed-case-label" }, "Problem \xB7 "), project.problem) : null, project.works ? /* @__PURE__ */ React.createElement("p", { className: "ed-case-p" }, /* @__PURE__ */ React.createElement("span", { className: "ed-case-label" }, "System \xB7 "), project.works) : null, /* @__PURE__ */ React.createElement("ul", { className: "ed-outcomes" }, project.outcomes.map((outcome) => /* @__PURE__ */ React.createElement("li", { key: outcome }, outcome))), /* @__PURE__ */ React.createElement("div", { className: "ed-case-foot" }, /* @__PURE__ */ React.createElement("div", { className: "ed-case-links" }, project.isPrivate ? /* @__PURE__ */ React.createElement("span", { className: "ed-private-note" }, "Private Repository \xB7 Verified Dec 2026", project.refSha ? ` \xB7 ref ${project.refSha}` : "") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("a", { href: `https://github.com/${project.repo}`, target: "_blank", rel: "noopener noreferrer" }, "Repository \u2197"), links.map((link) => /* @__PURE__ */ React.createElement("a", { key: link.href, href: link.href, target: "_blank", rel: "noopener noreferrer" }, link.label, " \u2197")))), /* @__PURE__ */ React.createElement("div", { className: "ed-stack-list" }, project.stack.map((tech) => /* @__PURE__ */ React.createElement("span", { className: "ed-stack-pill", key: tech }, tech)))));
  };
  var EditorialDir2 = () => {
    const { name, email, tagline, oneliner, location, focus } = window.PROFILE;
    const projects = window.PROJECTS;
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
      } catch (e) {
      }
    }, [theme]);
    const toggleTheme = () => setTheme((prev) => prev === "dark" ? "light" : "dark");
    const filteredProjects = useMemo(() => {
      const q = query.trim().toLowerCase();
      return projects.filter((project) => {
        const catMatch = activeCategory === "all" || project.category === activeCategory;
        if (!catMatch) return false;
        if (!q) return true;
        const haystack = [
          project.title,
          project.kicker,
          project.problem || "",
          project.works || "",
          ...project.outcomes || [],
          ...project.stack || []
        ].join(" ").toLowerCase();
        return haystack.includes(q);
      });
    }, [projects, activeCategory, query]);
    return /* @__PURE__ */ React.createElement("div", { className: "ed-root" }, /* @__PURE__ */ React.createElement("div", { className: "ed-paper" }, /* @__PURE__ */ React.createElement("header", { className: "ed-masthead" }, /* @__PURE__ */ React.createElement("div", { className: "ed-mast-row" }, /* @__PURE__ */ React.createElement("div", { className: "ed-mast-left" }, /* @__PURE__ */ React.createElement("span", null, "PUBLISHED 2026-12-19"), /* @__PURE__ */ React.createElement("span", { className: "ed-mast-dot" }, "\xB7"), /* @__PURE__ */ React.createElement("span", null, location.toUpperCase())), /* @__PURE__ */ React.createElement("button", { type: "button", className: "ed-theme-btn", onClick: toggleTheme, "aria-label": "Toggle color theme" }, theme === "dark" ? "PAPER MODE" : "INK MODE")), /* @__PURE__ */ React.createElement("div", { className: "ed-mast-brand" }, /* @__PURE__ */ React.createElement("h1", { className: "ed-mast-title" }, name), /* @__PURE__ */ React.createElement("div", { className: "ed-mast-subtitle" }, tagline)), /* @__PURE__ */ React.createElement("div", { className: "ed-mast-double-rule" })), /* @__PURE__ */ React.createElement("section", { className: "ed-hero" }, /* @__PURE__ */ React.createElement("h2", { className: "ed-hero-h" }, "Building ", /* @__PURE__ */ React.createElement("em", null, "verifiable, sandboxed,"), " and ", /* @__PURE__ */ React.createElement("em", null, "measured"), " AI systems \u2014 from kernel isolation to post-cutoff evals."), /* @__PURE__ */ React.createElement("p", { className: "ed-hero-p" }, oneliner), /* @__PURE__ */ React.createElement("div", { className: "ed-actions" }, /* @__PURE__ */ React.createElement("a", { className: "ed-btn ed-btn-primary", href: "Jwalin_Shah_Resume.pdf", target: "_blank", rel: "noopener noreferrer" }, "1-Page R\xE9sum\xE9 (PDF)"), /* @__PURE__ */ React.createElement("a", { className: "ed-btn", href: "https://github.com/jwalin-shah", target: "_blank", rel: "noopener noreferrer" }, "GitHub \u2197"), /* @__PURE__ */ React.createElement("a", { className: "ed-btn", href: "https://linkedin.com/in/jwalin-shah", target: "_blank", rel: "noopener noreferrer" }, "LinkedIn \u2197"), /* @__PURE__ */ React.createElement("a", { className: "ed-btn", href: `mailto:${email}` }, email))), /* @__PURE__ */ React.createElement("section", { className: "ed-proof-grid", "aria-label": "Verified highlights" }, metrics.map((m) => /* @__PURE__ */ React.createElement("div", { className: "ed-proof-card", key: m.label }, /* @__PURE__ */ React.createElement("div", { className: "ed-proof-val" }, m.value), /* @__PURE__ */ React.createElement("div", { className: "ed-proof-label" }, m.label), /* @__PURE__ */ React.createElement("div", { className: "ed-proof-sub" }, m.sub)))), /* @__PURE__ */ React.createElement("section", { className: "ed-section" }, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "EXPERIENCE & OPEN-SOURCE"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "01")), /* @__PURE__ */ React.createElement("div", { className: "ed-exp-list" }, experience.map((item) => /* @__PURE__ */ React.createElement("article", { className: "ed-exp-card", key: item.org }, /* @__PURE__ */ React.createElement("div", { className: "ed-exp-top" }, /* @__PURE__ */ React.createElement("h3", { className: "ed-exp-org" }, item.org), /* @__PURE__ */ React.createElement("span", { className: "ed-exp-period" }, item.period)), /* @__PURE__ */ React.createElement("div", { className: "ed-exp-role" }, item.role), /* @__PURE__ */ React.createElement("p", { className: "ed-exp-summary" }, item.summary))))), /* @__PURE__ */ React.createElement("section", { className: "ed-section" }, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "SELECTED SYSTEMS & CASE STUDIES"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "02")), /* @__PURE__ */ React.createElement("div", { className: "ed-filter-bar" }, /* @__PURE__ */ React.createElement("div", { className: "ed-tabs", role: "tablist", "aria-label": "Filter projects by domain" }, tabs.map((tab) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: tab.id,
        type: "button",
        role: "tab",
        "aria-selected": activeCategory === tab.id,
        className: `ed-tab ${activeCategory === tab.id ? "is-active" : ""}`,
        onClick: () => setActiveCategory(tab.id)
      },
      tab.label
    ))), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "search",
        className: "ed-search",
        placeholder: "Search systems or stack...",
        value: query,
        onChange: (e) => setQuery(e.target.value),
        "aria-label": "Search systems"
      }
    )), /* @__PURE__ */ React.createElement("div", { className: "ed-projects-grid" }, filteredProjects.length > 0 ? filteredProjects.map((project, idx) => /* @__PURE__ */ React.createElement(CaseStudyCard, { key: project.slug, project, index: idx })) : /* @__PURE__ */ React.createElement("div", { className: "ed-empty" }, "No systems match \u201C", query, "\u201D. Clear the filter to view all ", projects.length, " systems."))), /* @__PURE__ */ React.createElement("section", { className: "ed-section" }, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "SYSTEM ARCHITECTURE & BOUNDARIES"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "03")), /* @__PURE__ */ React.createElement("div", { className: "ed-arch-grid" }, archStages.map((stage) => /* @__PURE__ */ React.createElement("div", { className: "ed-arch-card", key: stage.step }, /* @__PURE__ */ React.createElement("div", { className: "ed-arch-step" }, "STAGE ", stage.step), /* @__PURE__ */ React.createElement("h3", { className: "ed-arch-title" }, stage.title), /* @__PURE__ */ React.createElement("p", { className: "ed-arch-desc" }, stage.desc), /* @__PURE__ */ React.createElement("div", { className: "ed-arch-tags" }, stage.tags))))), /* @__PURE__ */ React.createElement("section", { className: "ed-section ed-twoup" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "SCOPE & ATTRIBUTION NOTES"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "04")), /* @__PURE__ */ React.createElement("div", { className: "ed-notes-box" }, /* @__PURE__ */ React.createElement("ul", { className: "ed-notes-list" }, window.RELATIONSHIPS.map((line) => /* @__PURE__ */ React.createElement("li", { key: line }, line)), window.DISTINCTIONS.map((line) => /* @__PURE__ */ React.createElement("li", { key: line }, line)), /* @__PURE__ */ React.createElement("li", null, window.NOTES.privateWork), /* @__PURE__ */ React.createElement("li", null, window.NOTES.selection)))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "CORE FOCUS"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "05")), /* @__PURE__ */ React.createElement("div", { className: "ed-focus-grid" }, focus.map((item, i) => /* @__PURE__ */ React.createElement("div", { className: "ed-focus-item", key: item }, /* @__PURE__ */ React.createElement("span", { className: "ed-focus-no" }, String(i + 1).padStart(2, "0")), /* @__PURE__ */ React.createElement("span", null, item)))))), /* @__PURE__ */ React.createElement("section", { className: "ed-section" }, /* @__PURE__ */ React.createElement("div", { className: "ed-cta-box" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", { className: "ed-cta-h" }, "Open to engineering roles & research collaborations"), /* @__PURE__ */ React.createElement("p", { className: "ed-cta-p" }, "Especially interested in agent infrastructure, sandboxing and verification, grounded evaluation harnesses, and local-first Apple Silicon inference.")), /* @__PURE__ */ React.createElement("div", { className: "ed-cta-actions" }, /* @__PURE__ */ React.createElement("a", { className: "ed-btn ed-btn-primary", href: `mailto:${email}?subject=Hi%20Jwalin` }, "Email me"), /* @__PURE__ */ React.createElement("a", { className: "ed-btn", href: "Jwalin_Shah_Resume.pdf", target: "_blank", rel: "noopener noreferrer" }, "R\xE9sum\xE9 PDF")))), /* @__PURE__ */ React.createElement("footer", { className: "ed-colophon" }, /* @__PURE__ */ React.createElement("span", null, window.STATS.omitted), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("a", { href: "https://jwalin-shah.github.io" }, "jwalin-shah.github.io"), " \xB7 \xA9 ", (/* @__PURE__ */ new Date()).getFullYear(), " JWALIN SHAH"))));
  };
  window.EditorialDir = EditorialDir2;

  // app-entry.jsx
  var App = () => /* @__PURE__ */ React.createElement(EditorialDir, null);
  ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
})();
