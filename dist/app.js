(() => {
  // data.jsx
  window.PROFILE = {
    name: "Jwalin Shah",
    resumeUrl: "https://raw.githubusercontent.com/jwalin-shah/jwalin-shah/main/Jwalin_Shah_Resume_General.pdf",
    handle: "jwalin-shah",
    email: "jwalinshah13@gmail.com",
    linkedin: "linkedin.com/in/jwalin-shah",
    tagline: "AI Systems Engineer \xB7 Agent Infrastructure, Grounded Evaluation & Local Inference",
    oneliner: "I evaluate live web search at Break the Web. I\u2019m also building LifeOps to track delegated work and ChatGPT plugins for research. My hackathon projects include a Gemma prototype that connects messages, photos and calendar events on my Mac.",
    location: "San Francisco Bay Area",
    status: "Open to roles & research collaborations",
    focus: ["Grounded evaluation", "Local inference", "Independent verification", "Sandboxed agent infrastructure"]
  };
  window.HEADLINE_METRICS = [
    { value: "$1.71", label: "OfficeQA Arena", sub: "75% score across 246 Treasury questions", href: "#story-officeqa-arena" },
    { value: "78.8%", label: "Lower estimated cost", sub: "LiveLM replay vs. Exa Lite alone \xB7 300 questions", href: "#story-livelm" },
    { value: "83", label: "Merged OpenHuman PRs", sub: "Memory, privacy and chat reliability", href: "#story-openhuman" },
    { value: "5", label: "HomeBase Dafny modules", sub: "How an agent decides whether to retry", href: "#story-homebase" }
  ];
  window.EXPERIENCE = [
    { org: "Break the Web \u2014 LiveLM", role: "AI Systems & Research Engineer", period: "2026 \u2013 Present", summary: "I built evaluation tools for live web answers and a gateway that brings LiveLM search into ChatGPT." },
    { org: "tinyhumansai \u2014 OpenHuman", role: "Open-Source Contributor (Rust & TypeScript)", period: "2026", summary: "My 83 merged PRs include memory namespaces and recall citations (#803), contact resolution and scoring (#1259), capability privacy metadata (#760), and segmented chat reconciliation (#1469)." },
    { org: "Skild AI", role: "Data Operations Lead", period: "2025", summary: "Led multi-platform robotics data collection, quality triage, and evaluation operations across distributed hardware workflows." }
  ];
  window.CATEGORY_TABS = [
    { id: "all", label: "All projects (24)" },
    { id: "governance", label: "Agent Governance & Infra" },
    { id: "evaluation", label: "Evaluation & Retrieval" },
    { id: "mcp", label: "ChatGPT plugins & local apps" },
    { id: "systems", label: "Robotics, hardware & local ML" }
  ];
  window.ARCHITECTURE_STAGES = [
    { step: "01", title: "Sources & Indexing", desc: "Local-first ingestion, SQLite FTS5 indexing, schema normalization, and transcript parsing.", tags: "LinkTrail \xB7 Trajectory \xB7 Data Connect" },
    { step: "02", title: "Owner Admission", desc: "Append-only loopback authority ledgers, Ed25519 signed leases, and single-use grants kept outside workers.", tags: "HomeBase \xB7 LifeOps" },
    { step: "03", title: "Sandboxed Execution", desc: "macOS Seatbelt write restrictions, capability-free WASI CPython sandboxes, and scriptable PTY orchestration.", tags: "Bridge \xB7 Learning OS \xB7 MintMux" },
    { step: "04", title: "Independent Verification", desc: "Bridge verifies a fresh Git tree. HomeBase checks the signed receipt against the approved grant.", tags: "Bridge \xB7 HomeBase \xB7 Axioms" },
    { step: "05", title: "Receipts & Evals", desc: "Post-cutoff live web benchmarks, grounded numerical QA harnesses, and hybrid cost/accuracy routing.", tags: "LiveLM \xB7 OfficeQA Arena \xB7 WorldLoop" }
  ];
  window.PROJECTS = [
    {
      slug: "livelm",
      title: "LiveLM / Break The Web",
      category: "evaluation",
      isPrivate: true,
      refSha: "b578a70",
      kicker: "Evaluation & MCP",
      problem: "Live web knowledge benchmarks need reproducible cost, latency, and accuracy measurements across routing tiers.",
      works: "I built a live web benchmark and a ChatGPT gateway at Break the Web.",
      outcomes: [
        "In a 300-question replay, Flash with Exa Lite fallback scored 98.7% at 78.8% lower estimated cost than Exa Lite alone.",
        "Flash deferred 32 of 300 questions to Exa Lite. The combination got 296 right, compared with 282 for Exa Lite alone.",
        "With Perplexity Pro as the fallback, the same replay scored 297/300 at an estimated $0.2794 for retrieval and reading."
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
      works: "I compared 12 versions of a Treasury question-answering agent across roughly 4,400 task evaluations. Searching the raw text with grep beat my 11 GB SQLite system.",
      outcomes: [
        "The grep-based v5 run scored 184.5 / 246 (75.0%) for $1.71.",
        "In 15 of the 31 failed traces I reviewed (48%), the agent chose the wrong table, row or column."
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
      kicker: "Agent Governance",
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
      works: "I separated the worker from the verifier. Bridge checks a fresh copy of the proposed Git tree before it can be delivered.",
      outcomes: [
        "I published a TLA+ model and randomized Go tests for one rule from the private runtime: lease exclusivity.",
        "The tests reject a second grant for the same lease and flag missing or unknown owners."
      ],
      evidenceHref: "https://github.com/jwalin-shah/bridge-architecture/blob/558dade7aa004a7aaf8390451a2138e9cd87b6ed/README.md",
      evidenceLabel: "Architecture @ 558dade",
      stack: ["Go", "TLA+", "Seatbelt"],
      repo: "jwalin-shah/bridge-architecture"
    },
    {
      slug: "homebase",
      title: "HomeBase",
      category: "governance",
      isPrivate: false,
      kicker: "Authority Ledger \xB7 Public Architecture",
      problem: "Admission and receipts need a record the worker cannot mint for itself.",
      works: "HomeBase records an approved contract and its grant together, models recovery across five Dafny modules, and checks signed verification receipts against that record.",
      outcomes: [
        "Bridge can check the scope and expiry of a grant without gaining permission to issue or extend it."
      ],
      evidenceHref: "https://github.com/jwalin-shah/homebase/blob/9a25e652df45095af167de3a61bd23f59a8c4b88/README.md",
      evidenceLabel: "Verified @ 9a25e65",
      stack: ["Go", "Dafny", "Signed receipts"],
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
      isPrivate: false,
      refSha: "3fa762f",
      kicker: "ChatGPT MCP \xB7 Built for ChatGPT Hackathon",
      problem: "When I ask a question about a paper in ChatGPT, I want to find the exact passage again.",
      works: "I built a reader that brings selected passages into chat and saves questions against a specific source version. SQLite full-text search helps me return to the evidence.",
      outcomes: [
        "26/26 tests pass covering pinned-public-DNS SSRF protection, SQLite FTS5 indexing, and structured research brief handoff."
      ],
      evidenceHref: "https://github.com/jwalin-shah/linktrail/commit/3fa762fa7bcb4c4da9585505feac2b7799abe120",
      evidenceLabel: "Verified @ 3fa762f",
      stack: ["Node 24", "TypeScript 5.9", "React 19", "SQLite FTS5"],
      repo: "jwalin-shah/linktrail"
    },
    {
      slug: "learning-os",
      title: "Learning OS",
      category: "mcp",
      isPrivate: false,
      refSha: "7dc24ce",
      kicker: "WASI Sandbox & MCP",
      problem: "Interactive coding tutors need capability-free execution sandboxes and tamper-evident receipts.",
      works: "Python 3.13 practice runtime with a capability-free WASI Python sandbox (128MB / 8s / 1.5B fuel), SHA-256 execution receipts, and a locked FastMCP tutor across 17 drills.",
      outcomes: [
        "25/25 WASI sandbox tests pass across 17 drills with SHA-256 execution receipt verification."
      ],
      evidenceHref: "https://github.com/jwalin-shah/learning-os/commit/7dc24cee4178b640d3cabef4a852cc30e2783b3f",
      evidenceLabel: "Verified @ 7dc24ce",
      stack: ["Python 3.13", "WASI", "FastMCP"],
      repo: "jwalin-shah/learning-os"
    },
    {
      slug: "inbox",
      title: "Inbox",
      category: "mcp",
      isPrivate: false,
      kicker: "Local-First Workspace",
      problem: "A privacy-first terminal UI that consolidates iMessage, Gmail, Google Calendar, Google Sheets, Apple Notes, Apple Reminders, GitHub notifications, and Google Drive into a single keyboard-driven interface.",
      works: "FastAPI backend owns all data access while TUI and agents remain thin HTTP clients.",
      outcomes: [
        "Qwen and Whisper run locally through MLX for autocomplete and transcription. Connected accounts still sync over the network.",
        "2,034 tests pass across the refreshed Dec 2026 stack."
      ],
      evidenceHref: "https://github.com/jwalin-shah/inbox/blob/bc0f2b5afa2bd2634c521ec5e8013753205bac86/README.md",
      evidenceLabel: "Verified @ bc0f2b5",
      stack: ["Python", "FastAPI", "MLX"],
      repo: "jwalin-shah/inbox"
    },
    {
      slug: "personal-assistant",
      title: "Personal Assistant",
      category: "mcp",
      isPrivate: false,
      kicker: "Tool Execution",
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
      kicker: "On-Device Inference",
      problem: "Local dictation should never stream microphone audio off the machine.",
      works: "Single Swift menubar process running CoreML Moonshine on Apple Silicon with zero network calls at inference time.",
      outcomes: [
        "62/62 tests pass via `./bin/test` with fully local CoreML inference."
      ],
      evidenceHref: "https://github.com/jwalin-shah/voice-engine-swift/blob/da56920133e322f687b3b7d5527148edeb79061e/README.md",
      evidenceLabel: "Verified @ da56920",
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
        "Merged PR #803 adds memory namespaces, recall citations, and a provider discovery RPC.",
        "Merged PR #760 adds capability privacy metadata and a privacy panel backed by that metadata.",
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
      kicker: "Hardware Telemetry",
      problem: "Apple Silicon thermal control and telemetry logging need minimal runtime overhead and compact binary formats.",
      works: "C99 m5fand/m5logd daemons with a binary delta logger paired with a Go m5mon CLI reading IOKit AppleSMC sensors.",
      outcomes: [
        "Low-overhead C99 and Go AppleSMC thermal and telemetry suite for Apple Silicon."
      ],
      evidenceHref: "https://github.com/jwalin-shah/m5tools/blob/eead125526e29875967a5f7f60f827fea583837c/README.md",
      evidenceLabel: "Verified @ eead125",
      stack: ["C99", "Go", "IOKit"],
      repo: "jwalin-shah/m5tools"
    },
    {
      slug: "mintmux",
      title: "MintMux",
      category: "governance",
      isPrivate: false,
      refSha: "66782ca",
      kicker: "PTY Orchestration",
      problem: "Terminal multiplexing for agent workflows needs scriptable PTY orchestration.",
      works: "Go 1.26 PTY multiplexer with embedded gopher-lua scripting.",
      outcomes: [
        "Go 1.26 PTY multiplexer with gopher-lua extensibility."
      ],
      evidenceHref: "https://github.com/jwalin-shah/mintmux/commit/66782cab28938802dc3fc8a76277ddbb69085c2b",
      evidenceLabel: "Verified @ 66782ca",
      stack: ["Go 1.26", "Lua"],
      repo: "jwalin-shah/mintmux"
    },
    {
      slug: "trajectory",
      title: "Trajectory \xB7 Antigravity adapter",
      category: "evaluation",
      isPrivate: false,
      kicker: "Antigravity CLI adapter \xB7 Based on Letta\u2019s Trajectory",
      problem: "The Antigravity CLI adapter read SQLite blobs and returned no events for a real conversation.",
      works: "I adapted Letta\u2019s @letta-ai/trajectory to find the matching JSONL transcript and reconstruct messages, tool calls and results.",
      outcomes: [
        "The same conversation produced 39 events with no diagnostics after the fix."
      ],
      evidenceHref: "https://github.com/jwalin-shah/trajectory/commit/18b860739033e322da1bccd738710026fe009344",
      evidenceLabel: "My adapter fix",
      evidenceLinks: [
        { href: "https://github.com/letta-ai/trajectory", label: "Letta upstream" },
        { href: "https://github.com/jwalin-shah/trajectory/commit/18b860739033e322da1bccd738710026fe009344", label: "My adapter fix" }
      ],
      stack: ["TypeScript", "Validation"],
      repo: "jwalin-shah/trajectory"
    },
    {
      slug: "axioms",
      title: "Axioms",
      category: "governance",
      isPrivate: false,
      kicker: "Engineering Invariants",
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
      kicker: "Data Pipeline",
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
    privateWork: "Private project metrics come from recorded benchmark runs and test suites; their underlying source repositories and datasets are not public.",
    selection: "Upstream OpenHuman work points directly to merged PRs in tinyhumansai/openhuman; the personal fork jwalin-shah/openhuman is archived."
  };
  window.STATS = {
    omitted: "Portfolio metrics reflect recorded benchmark runs, test suites, and merged commits."
  };

  // current.jsx
  var experiments = [
    {
      slug: "gemma-inbox",
      title: "Gemma 4 Good",
      category: "systems",
      kicker: "Kaggle hackathon \xB7 Inbox prototype",
      problem: "Which restaurant did a friend text me about, and am I free to go on Friday?",
      works: "I built connectors for messages, photos and calendar events. The idea was to let Gemma match a restaurant mention with a menu photo and check the evening\u2019s schedule on my Mac.",
      stack: ["Gemma 4", "Python", "MCP"],
      isPrivate: true
    },
    {
      slug: "gemmabot",
      title: "GemmaBot",
      category: "systems",
      kicker: "Gemma 4 / Cerebras hackathon \xB7 Robot simulation",
      problem: "Would a vision model move a robot arm the way a human operator would?",
      works: "I connected Gemma 4 to a simulated Panda arm and built a replay viewer to compare proposed moves with recorded human demonstrations, frame by frame.",
      stack: ["Gemma 4", "LeRobot", "robosuite"],
      repo: "jwalin-shah/gemmabot"
    },
    {
      slug: "trueconsent",
      title: "TrueConsent",
      category: "evaluation",
      kicker: "HackerSquad YC Agent Hack Day \xB7 Prototype",
      problem: "How can patients catch wrongful medical bill denials buried in opaque CPT and ICD-10 codes?",
      works: "I built deterministic CMS code lookups and rule checks for duplicate billing, unbundling, and math errors before drafting an appeal.",
      stack: ["TypeScript", "CMS Rules", "Deterministic Audit"],
      repo: "Advittt/TrueConsent"
    },
    {
      slug: "proof-of-action",
      title: "Proof-of-Action",
      category: "governance",
      kicker: "Ship to Prod 2026 \xB7 Hackathon",
      problem: "How can a personal agent act on private context while publishing a verifiable record that leaks nothing sensitive?",
      works: "I separated private reasoning from a public audit log using Redis ACLs, Postgres row-level security, and typed boundary projections.",
      stack: ["Python", "Redis ACL", "Postgres RLS"],
      repo: "jwalin-shah/proof-of-action"
    },
    {
      slug: "squat-coach",
      title: "Squat Coach",
      category: "systems",
      kicker: "Standalone prototype \xB7 On-device coaching",
      problem: "Which parts of coaching need a language model?",
      works: "I split the job between pose tracking, rules that identify the phase of a squat and a local Gemma model for feedback. The design keeps video processing on the device.",
      stack: ["MediaPipe", "Gemma", "MLX"],
      repo: "jwalin-shah/squat-coach"
    },
    {
      slug: "agihouse",
      title: "AGI House",
      category: "systems",
      kicker: "Hackathon \xB7 Archived glasses prototype",
      problem: "How can smart glasses surface a follow-up without acting on a misheard request?",
      works: "I built a pipeline that detects speech locally, uses cloud transcription and sends proposed actions to the Even Realities G2 display for review.",
      stack: ["Audio", "SSE"],
      repo: "jwalin-shah/agihouse"
    },
    {
      slug: "robo-replan",
      title: "RoboReplan",
      category: "evaluation",
      kicker: "OpenEnv hackathon \xB7 Earlier prototype",
      problem: "What should a robot do when an object ends up somewhere unexpected?",
      works: "I built a tabletop environment where a planner gets the result of each action and can revise the next step as the scene changes.",
      stack: ["OpenEnv", "Robotics"],
      repo: "jwalin-shah/robo-replan"
    }
  ];
  function CurrentWork() {
    return /* @__PURE__ */ React.createElement("section", { className: "ed-section", id: "building" }, /* @__PURE__ */ React.createElement("h2", { className: "ed-section-rule" }, "What I\u2019m working on now"), /* @__PURE__ */ React.createElement("div", { className: "building-grid" }, /* @__PURE__ */ React.createElement("article", null, /* @__PURE__ */ React.createElement("h3", null, "LifeOps"), /* @__PURE__ */ React.createElement("p", null, "I\u2019m building a way to delegate a task and check the result later. Take a code change. I want to see exactly what I approved, which worker took it and whether the proposed commit passed a separate check."), /* @__PURE__ */ React.createElement("p", null, "I\u2019m connecting the approval record in ", /* @__PURE__ */ React.createElement("a", { href: "#story-homebase" }, "HomeBase"), " with the independent checks in ", /* @__PURE__ */ React.createElement("a", { href: "#story-bridge" }, "Bridge"), ". The tricky case is a timeout after work starts. Can the system recover without running the same task twice?")), /* @__PURE__ */ React.createElement("article", null, /* @__PURE__ */ React.createElement("h3", null, "ChatGPT apps and plugins"), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("a", { href: "#project-linktrail" }, "LinkTrail"), " (built for the ChatGPT Hackathon) lets me follow a paper\u2019s references and bring a selected passage into ChatGPT. In my demo, I compare how two robotics teams judge a successful run."), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("a", { href: "#project-learning-os" }, "Learning OS"), " turns a question into a coding drill and runs the answer in a sandbox. My ", /* @__PURE__ */ React.createElement("a", { href: "#project-livelm" }, "LiveLM plugin"), " lets me look up a news story, follow its timeline and ask what changed."))), /* @__PURE__ */ React.createElement("h3", { id: "experiments" }, "Gemma and hackathons"), /* @__PURE__ */ React.createElement("nav", { className: "experiment-list", "aria-label": "Explore prototypes" }, experiments.map((p) => /* @__PURE__ */ React.createElement("a", { key: p.slug, href: "#project-" + p.slug }, /* @__PURE__ */ React.createElement("strong", null, p.title), /* @__PURE__ */ React.createElement("span", null, p.problem), /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "\u2193"))), /* @__PURE__ */ React.createElement("a", { href: "#project-worldloop" }, /* @__PURE__ */ React.createElement("strong", null, "WorldLoop"), /* @__PURE__ */ React.createElement("span", null, "At CoreWeave Hacks I turned successful agent runs into repeatable workflows."), /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "\u2193"))));
  }

  // notes.jsx
  var { useState } = React;
  var POSTMORTEMS = [
    {
      id: "officeqa-grep-vs-sqlite",
      number: "01",
      date: "Apr 2026",
      tag: "Retrieval \xB7 Eval",
      title: "Why I Deleted an 11 GB Database to Improve Agent Accuracy",
      dek: "Nine architectural generations, three harnesses, and ~4,400 task evaluations over U.S. Treasury Bulletins proved that the agent ignored every clever tool I built\u2014and that table selection, not math, was the entire bottleneck.",
      metrics: ["184.5 / 246 (75.0%)", "11 GB \u2192 28 KB", "$1.71 total cost", "15/31 table/row/col"],
      link: {
        label: "Read the full failure analysis in officeqa-arena",
        href: "https://github.com/jwalin-shah/officeqa-arena/blob/2471ed0ce97e03bfc2ed8ad9f8587faab79853cd/docs/RESEARCH_REPORT.md#62-evidence-selection-as-the-primary-bottleneck"
      },
      sections: [
        {
          heading: "What I tried",
          paragraphs: [
            "The Sentient Arena grounded-reasoning track gives the agent 696 TXT files of U.S. Treasury Bulletins (1939\u20132025, ~150 MB total) and grades 246 numerical questions with a 1% relative tolerance on MiniMax M2.5. My first instinct (v0.6) was heavy infrastructure: an 11 GB SQLite database, a 677K-row ledger, seven custom MCP tools, and later a 10-component consensus orchestrator.",
            "Across 9 architectural generations, 3 harnesses (Goose, OpenHands, OpenCode), and ~4,400 task evaluations, I stripped layers away one by one\u2014moving from v0.6 (151.8 / 63.0%) to v1.0 with bug fixes and no MCP (180.4 / 66.9%), down to v5: a 28 KB tarball running shell grep and python3 -c directly over raw text."
          ]
        },
        {
          heading: "Why the 11 GB DB lost",
          paragraphs: [
            "Database ingestion lost ~50% of cell data on multi-row split headers, footnotes, and NULL year metadata, while raw grep had 100% text coverage. Across ~4,400 evaluations, MiniMax M2.5 never called our MCP tools in the arena (the Goose Harbor recipe dropped tool definitions silently) and verbose prompts hit a ~70% ceiling.",
            "The simplest version\u2014a 28 KB shell grep package with inline CPI-U reference values\u2014scored 184.5 / 246 (75.0%) for $1.71 total. Even prompt framing mattered more than extra tooling: \u201Creview your intern\u2019s work\u201D (+13 pts) beat \u201Cverify your answer.\u201D"
          ]
        },
        {
          heading: "Failure taxonomy (31 reviewed failed traces from v5)",
          table: [
            ["Wrong table, row, or column", "15 / 31", "48%"],
            ["Ambiguous interpretation", "7 / 31", "23%"],
            ["Wrong formula or method", "5 / 31", "16%"],
            ["Missing data", "3 / 31", "10%"],
            ["Formatting", "1 / 31", "3%"]
          ],
          callout: "When the agent selected the right cells and used Python for arithmetic, I saw 0% arithmetic errors. Evidence selection was the entire bottleneck."
        },
        {
          heading: "What I rejected & what I\u2019d do next",
          paragraphs: [
            "Rejected: building more retrieval MCP tools, piling on verbose system instructions (v10\u2019s 3-line prompt beat verbose specs at 180.1 / 68.5%), and tuning calculator logic that wasn\u2019t broken.",
            "Next: spend the engineering budget upstream on lossless layout/table-header extraction and row/column coordinate verification before the model writes a line of Python."
          ]
        }
      ]
    },
    {
      id: "authority-vs-execution",
      number: "02",
      date: "Dec 2026",
      tag: "Distributed \xB7 Formal",
      title: "What Happens When an AI Agent Executes an Action and Then Crashes?",
      dek: "A worker that grades its own run\u2014or retries blindly after a timeout\u2014will eventually lie or fire a consequential action twice. Here is the lease, reconciliation, and working-set architecture behind HomeBase, Bridge, and LifeOps.",
      metrics: ["5 Dafny modules", "101\xD7 faster load", "175\xD7 lower peak RSS", "1,457 tests"],
      link: {
        label: "Inspect EffectReducer.dfy in HomeBase",
        href: "https://github.com/jwalin-shah/homebase/blob/9a25e652df45095af167de3a61bd23f59a8c4b88/verification/dafny/EffectReducer.dfy"
      },
      sections: [
        {
          heading: "The boundary diagram",
          diagram: [
            "\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510    \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510    \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510",
            "\u2502 Owner / HomeBase \u2502\u2500\u2500\u2500\u25B6\u2502  Signed Lease \u2502\u2500\u2500\u2500\u25B6\u2502   Worker / Sandbox   \u2502",
            "\u2502 (authority, key) \u2502    \u2502 (single-use,  \u2502    \u2502 Seatbelt (deny def.) \u2502",
            "\u2502                  \u2502    \u2502  claimEpoch)  \u2502    \u2502                      \u2502",
            "\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u25B2\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518    \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518    \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u252C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518",
            "         \u2502                                              \u2502",
            "         \u2502 signed receipt                     proposed Git tree",
            "         \u2502                                              \u25BC",
            "\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2534\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510                         \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510",
            "\u2502  Effect Ledger   \u2502\u25C0\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2502 Fresh-Checkout       \u2502",
            "\u2502  (reconcile /    \u2502      pass / fail        \u2502 Verifier (Bridge)    \u2502",
            "\u2502   manual review) \u2502                         \u2502                      \u2502",
            "\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518                         \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518"
          ].join("\n")
        },
        {
          heading: "Why ordinary leases aren\u2019t enough",
          paragraphs: [
            "Two failure modes break naive agent runners. First, a worker can pass tests inside a dirty working tree containing untracked files that never enter the commit\u2014so Bridge snapshots the proposed Git tree and reruns checks in a fresh checkout under deny-default macOS Seatbelt before delivery.",
            "Second, a lease alone cannot guarantee exactly-once external API calls: a worker can execute a remote call and crash before writing its receipt. In HomeBase, I modeled that ambiguity across 5 Dafny modules (starting with EffectReducer.dfy), paired with Bridge\u2019s runnable TLA+ lease-exclusivity model."
          ]
        },
        {
          heading: "How EffectReducer handles OutcomeUnknown",
          paragraphs: [
            "When CommandResolveUnknown arrives in OutcomeUnknownPhase, the reducer refuses blind automatic retries and inspects the provider\u2019s CapabilityDescriptor:"
          ],
          list: [
            "caps.status != Verified \u2192 EventManualResolutionRequired (never trust unverified claims)",
            "caps.resultLookup != ResultLookupNone \u2192 EventReconciliationRequired (query the provider first)",
            "caps.idempotency != IdempotencyNone && caps.unknownOutcome == CanSafelyRetry \u2192 EventRetryAuthorized",
            "Anything else \u2192 EventManualResolutionRequired"
          ],
          callout: "Workers run inside macOS Seatbelt (deny default) and never hold authority to mint, extend, or self-approve a lease."
        },
        {
          heading: "Production OOM postmortem in LifeOps",
          paragraphs: [
            "Formal specs don\u2019t stop memory leaks. On a ~309k-object cloud store, governed execution originally materialized the entire store per run\u2014triggering Linux kernel OOM kills at 5.4\u201310.4 GiB RSS. Switching to run-scoped working-set loading cut governed-execute load from 309,451 objects / 20.35 s / 5.38 GiB RSS down to 5 objects / 0.20 s / 31 MiB RSS (101\xD7 faster, 175\xD7 lower peak RSS; 1,457 tests)."
          ]
        }
      ]
    },
    {
      id: "voice-engine-ane-cpu",
      number: "03",
      date: "Aug 2026",
      tag: "CoreML \xB7 Apple Silicon",
      title: "Making Local Speech Recognition Work Across the ANE and CPU",
      dek: "CoreML\u2019s Apple Neural Engine rejected large stateful decoder KV tensors\u2014so I partitioned Moonshine Tiny across ANE and CPU, cached compiled models, and benchmarked 26 configs across 560 clips.",
      metrics: ["~14\xD7 faster RTF", "0.2177 vs 0.2162 WER", "Cold start ~5s \u2192 ~0.1s", "62/62 tests"],
      link: {
        label: "Inspect MoonshineInfer.swift in voice-engine-swift",
        href: "https://github.com/jwalin-shah/voice-engine-swift/blob/main/Sources/VoiceEngine/MoonshineInfer.swift"
      },
      sections: [
        {
          heading: "Single-process Swift architecture",
          diagram: [
            "Right Shift (Karabiner) \u2500\u2500SIGUSR1\u2500\u2500\u25B6 AudioCapture (64-frame / 1.3 ms, 16 kHz)",
            "                                               \u2502",
            "                                          VAD silence gate",
            "                                               \u2502",
            "                                    10 s windows (2 s overlap)",
            "                                               \u25BC",
            "   ANE (fp16 Encoder) \u2500\u2500\u25B6 CPU (Accelerate BLAS KV proj) \u2500\u2500\u25B6 CPU (Stateful fp32 Decoder)",
            "                                                                       \u2502",
            "   Focused App \u25C0\u2500\u2500 CGEvent Cmd+V (~1 ms) \u25C0\u2500\u2500 NSPasteboard \u25C0\u2500\u2500 SentencePiece BPE"
          ].join("\n")
        },
        {
          heading: "Why I split ANE and CPU",
          paragraphs: [
            "The naive CoreML approach\u2014throwing the whole encoder-decoder graph at the Apple Neural Engine\u2014fails because ANE rejects large stateful self-attention KV tensors during autoregressive decoding.",
            "Partitioning the pipeline solved it cleanly: the encoder runs on ANE (fp16) over padded 10-second windows, cross-KV projections run on CPU via Accelerate BLAS (fp32, with vImage f32\u2192f16 conversion and pre-cached weights), and the stateful decoder runs on CPU. Adding a persistent compiled .mlmodelc cache cut cold startup from ~5 s to ~0.1 s."
          ]
        },
        {
          heading: "Model selection benchmark (560 clips, 26 configs on Apple Silicon)",
          table: [
            ["Moonshine Tiny (CoreML ANE+CPU)", "0.2177 WER", "0.05 RTF (~14\xD7 faster)"],
            ["Canary-Qwen-2.5B baseline", "0.2162 WER", "0.73 RTF"]
          ],
          callout: "Running VoiceEngine with .accessory activation policy keeps focus in the user\u2019s editor; Paster.swift injects text in ~1 ms via NSPasteboard + CGEvent Cmd+V without requiring Accessibility permission on VoiceEngine itself."
        },
        {
          heading: "Honest MVP tradeoffs",
          paragraphs: [
            "Decoder remains CPU_ONLY until macOS stateful-tensor ANE support matures, there are no live streaming partials yet, and a successful paste replaces the system clipboard (restoring it only if CGEvent fails)."
          ]
        }
      ]
    },
    {
      id: "temporal-rag-taxonomy",
      number: "04",
      date: "Dec 2026",
      tag: "Temporal RAG \xB7 Routing",
      title: "Temporal RAG Is Not One Retrieval Problem",
      dek: "Studying live-knowledge retrieval and auditing 7,738 misses across a 35,090-question post-cutoff pool showed why vector similarity fails on state transitions, how abstention routing cuts search cost 78.8%, and why trimming bloated pages beats bigger context windows.",
      metrics: ["35,090 Q pool", "98.7% @ -78.8% cost", "+7.81 pts graph hop", "3,263 facts/$1"],
      sections: [
        {
          heading: "Five distinct temporal failure modes",
          table: [
            ["Freshness / latest", "Newest fact falls outside top-K cosine similarity", "Must enter candidate selection"],
            ["State vs. transition", "Dense stale 'X is the...' drowns sparse 'resigned/became'", "DateKey + transition-aware rank"],
            ["Succession queries", "'Who replaced X?' misses successor in single query", "Multi-query entity rewrite"],
            ["As-of / historical", "Needs date-bounded filter, not recency", "DateKey <= T filter"],
            ["Stale-true reversal", "Stateless search confirms reversed old claims", "Chronological timeline graph"]
          ],
          paragraphs: [
            "Treating temporal retrieval as a single recency slider breaks on officeholders and reversed claims. In news-like fact corpora, dense stale state statements vastly outnumber sparse transition verbs\u2014and searching statelessly for a claim that was true in June but reversed in September suffers from confirmation bias."
          ]
        },
        {
          heading: "Abstention-triggered routing (300-Q offline replay)",
          table: [
            ["Solo Exa Lite", "94.0% (282/300)", "$2.1609 est."],
            ["Abstention Flash \u2192 Exa Lite", "98.7% (296/300)", "$0.4575 (-78.8% est. cost)"]
          ],
          paragraphs: [
            "Escalating to live search only when the fast model explicitly abstains lifted accuracy +4.7 pts while cutting estimated search cost 78.8% in a 300-question offline replay. We keep offline replay strictly separate from live prospective runs, where abstention rates differ."
          ]
        },
        {
          heading: "Graph traversal & passage trimming",
          list: [
            "Automatic Graph Traversal: +7.81 pts (70.31% \u2192 78.12%) on 128 held-out passage-only items where single-hop lookup stopped one entity short.",
            "Passage trimming pilot: bloated 10k\u201316k-char web dumps buried the answer in noise; trimming rescued 1,139 / 2,000 (56.95%) failing-passage items.",
            "5-topic Deep Research Showdown: 5.00/5 temporal accuracy and 3,263 verified facts/$1 in 16.0 s ($0.0411)."
          ]
        },
        {
          heading: "What I rejected",
          paragraphs: [
            "Rejected: sending every query straight to an expensive search provider, relying on raw vector similarity for current-state truth, and stuffing raw 10k\u201316k-char pages into the reader window assuming more context means better recall."
          ]
        }
      ]
    }
  ];
  function Notes() {
    const [openId, setOpenId] = useState(POSTMORTEMS[0].id);
    const toggle = (id) => {
      setOpenId((prev) => prev === id ? null : id);
    };
    return /* @__PURE__ */ React.createElement("section", { id: "notes", className: "ed-section" }, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "TECHNICAL ARTICLES & ENGINEERING POSTMORTEMS"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "04")), /* @__PURE__ */ React.createElement("p", { className: "notes-intro" }, "Four trace-backed write-ups on what actually worked, what broke in production or evaluation, and what I threw away."), /* @__PURE__ */ React.createElement("div", { className: "notes-list" }, POSTMORTEMS.map((note) => {
      const isOpen = openId === note.id;
      return /* @__PURE__ */ React.createElement(
        "article",
        {
          key: note.id,
          id: `note-${note.id}`,
          className: `note-card ${isOpen ? "is-open" : ""}`
        },
        /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            className: "note-trigger",
            "aria-expanded": isOpen,
            "aria-controls": `note-body-${note.id}`,
            onClick: () => toggle(note.id)
          },
          /* @__PURE__ */ React.createElement("div", { className: "note-meta" }, /* @__PURE__ */ React.createElement("span", { className: "note-no" }, note.number), /* @__PURE__ */ React.createElement("span", { className: "note-tag" }, note.tag), /* @__PURE__ */ React.createElement("span", { className: "note-date" }, note.date)),
          /* @__PURE__ */ React.createElement("div", { className: "note-head-row" }, /* @__PURE__ */ React.createElement("h3", { className: "note-title" }, note.title), /* @__PURE__ */ React.createElement("span", { className: "note-chevron", "aria-hidden": "true" }, isOpen ? "\u2212" : "+")),
          /* @__PURE__ */ React.createElement("p", { className: "note-dek" }, note.dek),
          /* @__PURE__ */ React.createElement("div", { className: "note-metrics" }, note.metrics.map((metric) => /* @__PURE__ */ React.createElement("span", { className: "note-metric-pill", key: metric }, metric)))
        ),
        isOpen && /* @__PURE__ */ React.createElement("div", { id: `note-body-${note.id}`, className: "note-body" }, note.sections.map((section) => /* @__PURE__ */ React.createElement("div", { className: "note-block", key: section.heading }, /* @__PURE__ */ React.createElement("h4", { className: "note-h4" }, section.heading), section.diagram && /* @__PURE__ */ React.createElement("pre", { className: "note-diagram", "aria-label": "Architecture diagram" }, /* @__PURE__ */ React.createElement("code", null, section.diagram)), section.table && /* @__PURE__ */ React.createElement("div", { className: "note-table-wrap" }, /* @__PURE__ */ React.createElement("table", { className: "note-table" }, /* @__PURE__ */ React.createElement("tbody", null, section.table.map((row) => /* @__PURE__ */ React.createElement("tr", { key: row[0] }, /* @__PURE__ */ React.createElement("td", null, row[0]), /* @__PURE__ */ React.createElement("td", null, /* @__PURE__ */ React.createElement("strong", null, row[1])), /* @__PURE__ */ React.createElement("td", { className: "note-table-num" }, row[2])))))), section.paragraphs && section.paragraphs.map((p) => /* @__PURE__ */ React.createElement("p", { key: p }, p)), section.list && /* @__PURE__ */ React.createElement("ul", { className: "note-ul" }, section.list.map((item) => /* @__PURE__ */ React.createElement("li", { key: item }, item))), section.callout && /* @__PURE__ */ React.createElement("blockquote", { className: "note-callout" }, section.callout))), note.link && /* @__PURE__ */ React.createElement("div", { className: "note-foot" }, /* @__PURE__ */ React.createElement("a", { href: note.link.href, target: "_blank", rel: "noopener noreferrer" }, note.link.label, " \u2197")))
      );
    })));
  }

  // stories.jsx
  var stories = [
    {
      slug: "officeqa-arena",
      name: "OfficeQA Arena",
      title: "The math was right. The table was wrong.",
      body: "I tested 12 ways to answer financial questions from U.S. Treasury Bulletins. The version that searched 696 text files with grep outscored my 11 GB SQLite system. It earned 184.5 of 246 points for $1.71.",
      lesson: "I reviewed 31 failed runs from that submission. In 15, the agent picked the wrong table, row or column. When it found the right numbers and used Python, I saw no arithmetic errors. That made table selection the first thing to fix.",
      link: "Read the failure analysis",
      href: "https://github.com/jwalin-shah/officeqa-arena/blob/2471ed0ce97e03bfc2ed8ad9f8587faab79853cd/docs/RESEARCH_REPORT.md#62-evidence-selection-as-the-primary-bottleneck",
      visual: "OfficeQA v5 \xB7 31 failed traces reviewed"
    },
    {
      slug: "livelm",
      name: "LiveLM \xB7 Break the Web",
      title: "When is a second search worth paying for?",
      body: "At Break the Web, I evaluated a simple routing rule. Ask LiveLM Flash first. If it declines to answer, send the question to a search provider. I replayed saved results for 300 questions. Only 32 needed the second call.",
      lesson: "With Exa Lite as the fallback, the replay answered 296 questions correctly, up from 282 with Exa Lite alone. The estimated cost includes retrieval and reading. This comparison measures a fixed question set, so the savings depend on how often Flash abstains.",
      visual: "Estimated cost \xB7 300-question private replay"
    },
    {
      slug: "openhuman",
      name: "OpenHuman \xB7 Rust and TypeScript",
      title: "Where did half the reply go?",
      body: "A chat reply can arrive in pieces. In OpenHuman, the first piece could survive while later ones disappeared when the app reconciled the stream with the final response.",
      lesson: "I fixed the reconciliation logic and added regression tests for out-of-order segments and stale delivery state. It\u2019s one of my 83 merged pull requests, alongside work on memory citations, contact matching and privacy controls.",
      link: "Review the fix and tests",
      href: "https://github.com/tinyhumansai/openhuman/pull/1469/files",
      visual: "Selected merged pull requests"
    },
    {
      slug: "homebase",
      name: "HomeBase \xB7 Dafny",
      title: "The request timed out. Did it work?",
      body: "If an agent sends a request and loses the reply, a blind retry can repeat the action. I modeled how HomeBase should handle that uncertainty in Dafny.",
      lesson: "The model checks what the provider can do. If it can look up the original result, HomeBase asks for that first. A retry requires verified support for both duplicate protection and safe retries. Otherwise, a person has to resolve the outcome.",
      link: "Read the decision rules",
      href: "https://github.com/jwalin-shah/homebase/blob/9a25e652df45095af167de3a61bd23f59a8c4b88/verification/dafny/EffectReducer.dfy",
      visual: "Unknown outcome \xB7 model decisions"
    },
    {
      slug: "bridge",
      name: "Bridge",
      title: "Who checks the agent\u2019s work?",
      body: "A worker can pass tests in a directory full of changes that never make it into a commit. I designed Bridge so a separate verifier checks the proposed change in a fresh checkout before delivery.",
      lesson: "I published one part you can test yourself. The TLA+ model and randomized Go tests check that a valid lease has one known owner. The full runtime and its invariant catalog remain private.",
      link: "Run the lease checks",
      visual: "Execution design \xB7 private runtime"
    },
    {
      slug: "inbox",
      name: "Inbox",
      title: "One keyboard for eight inboxes.",
      body: "A review request arrives on GitHub, the meeting lands in Calendar and the context sits in Gmail. I built a terminal app that brings those sources together with iMessage, Sheets, Notes, Reminders and Drive.",
      lesson: "I separated the services that sync data from the models that process it. Whisper transcribes audio and Qwen suggests text on the Mac through MLX. Connected accounts still use their own network APIs.",
      link: "Explore the terminal app",
      visual: "Interactive example \xB7 fictional data"
    }
  ];
  function InboxExample() {
    const [active, select] = React.useState(0);
    const rows = [
      ["Gmail", "Release notes", "Mira asked for a summary of the keyboard shortcuts before Friday\u2019s demo."],
      ["GitHub", "Review #42", "The patch adds a shortcut for opening the selected conversation."],
      ["Calendar", "Friday \xB7 10 am", "Walk through keyboard navigation with the design team."]
    ];
    return /* @__PURE__ */ React.createElement(React.Fragment, null, rows.map(([source, subject], i) => /* @__PURE__ */ React.createElement("button", { type: "button", key: source, "aria-pressed": active === i, onClick: () => select(i) }, source, " \xB7 ", subject)), /* @__PURE__ */ React.createElement("p", { "aria-live": "polite" }, rows[active][2]));
  }
  function Exhibit({ slug }) {
    if (slug === "inbox") return /* @__PURE__ */ React.createElement(InboxExample, null);
    if (slug === "openhuman") return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("ul", null, [[1469, "Keep replies intact"], [803, "Cite recalled memories"], [1259, "Match contacts"], [760, "Show privacy settings"]].map(
      ([id, label]) => /* @__PURE__ */ React.createElement("li", { key: id }, /* @__PURE__ */ React.createElement("a", { href: `https://github.com/tinyhumansai/openhuman/pull/${id}` }, "#", id, " \xB7 ", label, " \u2197"))
    )), /* @__PURE__ */ React.createElement("a", { href: "https://github.com/tinyhumansai/openhuman/pulls?q=is%3Apr+author%3Ajwalin-shah+is%3Amerged" }, "All merged contributions \u2197"));
    if (slug === "homebase") return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("ul", null, /* @__PURE__ */ React.createElement("li", null, "Unverified capabilities \u2192 manual review"), /* @__PURE__ */ React.createElement("li", null, "Result lookup available \u2192 reconcile"), /* @__PURE__ */ React.createElement("li", null, "No lookup, safe repeat \u2192 retry"), /* @__PURE__ */ React.createElement("li", null, "Anything else \u2192 manual review")), /* @__PURE__ */ React.createElement("a", { href: "https://github.com/jwalin-shah/homebase/tree/9a25e652df45095af167de3a61bd23f59a8c4b88/verification/dafny" }, "Explore all five modules \u2197"));
    if (slug === "bridge") return /* @__PURE__ */ React.createElement("ol", null, ["Worker edits an isolated checkout", "Bridge snapshots the proposed Git tree", "Verifier reruns checks on a fresh copy", "Delivery requires a passing receipt for that tree"].map((step) => /* @__PURE__ */ React.createElement("li", { key: step }, step)));
    const office = slug === "officeqa-arena";
    const bars = office ? [
      ["Wrong table, row or column", 15],
      ["Ambiguous interpretation", 7],
      ["Wrong formula or method", 5],
      ["Missing data", 3],
      ["Formatting", 1]
    ].map(([label, count]) => [label, 100 * count / 31, count]) : [["Exa Lite alone \xB7 94.0%", 100, "$2.1609"], ["Flash \u2192 Exa Lite \xB7 98.7%", 100 * 0.4575 / 2.1609, "$0.4575"]];
    return /* @__PURE__ */ React.createElement(React.Fragment, null, bars.map(([label, width, value]) => /* @__PURE__ */ React.createElement("div", { className: "measure", key: label }, label, " ", /* @__PURE__ */ React.createElement("strong", null, value), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("i", { style: { width: width + "%" } })))), /* @__PURE__ */ React.createElement("b", null, office ? "15 of 31 \xB7 48% from evidence selection" : "78.8% lower estimated cost"));
  }
  function Stories() {
    return /* @__PURE__ */ React.createElement("section", { id: "work", className: "ed-section" }, /* @__PURE__ */ React.createElement("h2", { className: "ed-section-rule" }, "Selected work"), /* @__PURE__ */ React.createElement("nav", { className: "story-links", "aria-label": "Jump to a case study" }, stories.map((s) => /* @__PURE__ */ React.createElement("a", { key: s.slug, href: "#story-" + s.slug }, s.name.split(" \xB7 ")[0])), /* @__PURE__ */ React.createElement("a", { href: "#projects" }, "All projects \u2193")), stories.map((s) => /* @__PURE__ */ React.createElement("article", { key: s.slug, id: "story-" + s.slug, className: "story" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("b", null, s.name), /* @__PURE__ */ React.createElement("h3", null, s.title), /* @__PURE__ */ React.createElement("p", null, s.body), /* @__PURE__ */ React.createElement("p", null, s.lesson), s.link && /* @__PURE__ */ React.createElement("a", { href: s.href || window.PROJECTS.find((p) => p.slug === s.slug).evidenceHref }, s.link, " \u2197")), /* @__PURE__ */ React.createElement("figure", null, /* @__PURE__ */ React.createElement("figcaption", null, s.visual), /* @__PURE__ */ React.createElement(Exhibit, { slug: s.slug })))));
  }
  var walkthroughs = {
    linktrail: [
      "Read with LinkTrail",
      "Import a robotics paper and select a passage about grasp success.",
      "Bring the passage into ChatGPT and ask whether the test counted dropped objects.",
      "Save the question against that version of the paper so you can revisit the evidence."
    ],
    "voice-engine": [
      "Dictate into an editor",
      "Press Right Shift with the shortcut configured. Say \u201CReview the lease tests.\u201D",
      "Press Right Shift again. Moonshine transcribes the audio locally through Core ML.",
      "The focused editor receives \u201CReview the lease tests.\u201D The app replaces the clipboard with the transcript and sends Command-V."
    ],
    m5tools: [
      "Follow a sensor reading",
      "AppleSMC reports a temperature and fan speed. Start with a recorded CPU temperature of 58 \xB0C and a fan speed of 1,800 RPM. Assume GPU temperature stays constant.",
      "At 59 \xB0C the logger skips the temperature record. At 60 \xB0C the change reaches the 2 \xB0C threshold, so it records both die temperatures.",
      "The Go monitor shows current readings alongside process activity. The fan controller runs separately."
    ]
  };
  function Walkthrough({ slug }) {
    const [step, setStep] = React.useState(1);
    const steps = walkthroughs[slug];
    if (!steps) return null;
    return /* @__PURE__ */ React.createElement("details", { className: "walk" }, /* @__PURE__ */ React.createElement("summary", null, steps[0], " \xB7 step-by-step example"), /* @__PURE__ */ React.createElement("p", { "aria-live": "polite" }, step, " / 3 \xB7 ", steps[step]), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setStep(step === 3 ? 1 : step + 1) }, step === 3 ? "Start over" : "Next step \u2192"));
  }

  // dir-editorial.jsx
  var { useState: useState2, useEffect, useMemo } = React;
  var CaseStudyCard = ({ project, index }) => {
    const links = project.evidenceLinks || (project.evidenceHref ? [
      { href: project.evidenceHref, label: project.evidenceLabel }
    ] : []);
    return /* @__PURE__ */ React.createElement("article", { className: "ed-case", id: "project-" + project.slug }, /* @__PURE__ */ React.createElement("div", { className: "ed-case-head" }, /* @__PURE__ */ React.createElement("span", { className: "ed-case-kicker" }, project.kicker), /* @__PURE__ */ React.createElement("span", { className: "ed-case-no" }, String(index + 1).padStart(2, "0"))), /* @__PURE__ */ React.createElement("div", { className: "ed-case-title-row" }, /* @__PURE__ */ React.createElement("h3", { className: "ed-case-title" }, project.title)), project.problem ? /* @__PURE__ */ React.createElement("p", { className: "ed-case-p" }, /* @__PURE__ */ React.createElement("span", { className: "ed-case-label" }, "Problem \xB7 "), project.problem) : null, project.works ? /* @__PURE__ */ React.createElement("p", { className: "ed-case-p" }, /* @__PURE__ */ React.createElement("span", { className: "ed-case-label" }, "System \xB7 "), project.works) : null, /* @__PURE__ */ React.createElement("ul", { className: "ed-outcomes" }, (project.outcomes || []).map((outcome) => /* @__PURE__ */ React.createElement("li", { key: outcome }, outcome))), /* @__PURE__ */ React.createElement(Walkthrough, { slug: project.slug }), /* @__PURE__ */ React.createElement("div", { className: "ed-case-foot" }, /* @__PURE__ */ React.createElement("div", { className: "ed-case-links" }, !project.isPrivate && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("a", { href: `https://github.com/${project.repo}`, target: "_blank", rel: "noopener noreferrer" }, "Repository \u2197"), links.map((link) => /* @__PURE__ */ React.createElement("a", { key: link.href, href: link.href, target: "_blank", rel: "noopener noreferrer" }, link.label, " \u2197")))), /* @__PURE__ */ React.createElement("div", { className: "ed-stack-list" }, project.stack.map((tech) => /* @__PURE__ */ React.createElement("span", { className: "ed-stack-pill", key: tech }, tech)))));
  };
  var EditorialDir2 = () => {
    const { name, email, tagline, oneliner, location, focus } = window.PROFILE;
    const projects = useMemo(() => [...window.PROJECTS, ...experiments], []);
    const metrics = window.HEADLINE_METRICS || [];
    const experience = window.EXPERIENCE || [];
    const tabs = window.CATEGORY_TABS || [];
    const archStages = window.ARCHITECTURE_STAGES || [];
    const [activeCategory, setActiveCategory] = useState2("all");
    const [query, setQuery] = useState2("");
    const [theme, setTheme] = useState2(() => {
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
    useEffect(() => {
      const jump = () => {
        const id = window.location.hash.slice(1);
        if (!id.startsWith("project-")) return;
        setQuery("");
        setActiveCategory("all");
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
      };
      const repeatJump = (event) => {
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
    const toggleTheme = () => setTheme((prev) => prev === "dark" ? "light" : "dark");
    const filteredProjects = useMemo(() => {
      const q = query.trim().toLowerCase();
      return projects.filter((project) => {
        const catMatch = activeCategory === "all" || project.category === activeCategory || activeCategory === "mcp" && project.slug === "livelm";
        if (!catMatch) return false;
        if (!q) return true;
        const haystack = [
          project.title,
          ["linktrail", "livelm", "learning-os"].includes(project.slug) ? "ChatGPT plugins MCP" : "",
          ["worldloop", "agihouse", "robo-replan", "gemma-inbox", "gemmabot", "linktrail", "trueconsent", "proof-of-action"].includes(project.slug) ? "hackathon" : "",
          project.kicker,
          project.problem || "",
          project.works || "",
          ...project.outcomes || [],
          ...project.stack || []
        ].join(" ").toLowerCase();
        return haystack.includes(q);
      });
    }, [projects, activeCategory, query]);
    return /* @__PURE__ */ React.createElement("div", { className: "ed-root" }, /* @__PURE__ */ React.createElement("div", { className: "ed-paper" }, /* @__PURE__ */ React.createElement("header", { className: "ed-masthead" }, /* @__PURE__ */ React.createElement("div", { className: "ed-mast-row" }, /* @__PURE__ */ React.createElement("div", { className: "ed-mast-left" }, /* @__PURE__ */ React.createElement("span", null, "PUBLISHED 2026-12-19"), /* @__PURE__ */ React.createElement("span", { className: "ed-mast-dot" }, "\xB7"), /* @__PURE__ */ React.createElement("span", null, location.toUpperCase())), /* @__PURE__ */ React.createElement("button", { type: "button", className: "ed-theme-btn", onClick: toggleTheme, "aria-label": "Toggle color theme" }, theme === "dark" ? "PAPER MODE" : "INK MODE")), /* @__PURE__ */ React.createElement("div", { className: "ed-mast-brand" }, /* @__PURE__ */ React.createElement("h1", { className: "ed-mast-title" }, name), /* @__PURE__ */ React.createElement("div", { className: "ed-mast-subtitle" }, tagline)), /* @__PURE__ */ React.createElement("div", { className: "ed-mast-double-rule" })), /* @__PURE__ */ React.createElement("section", { className: "ed-hero" }, /* @__PURE__ */ React.createElement("h2", { className: "ed-hero-h" }, "I build AI tools and ", /* @__PURE__ */ React.createElement("em", null, "test where they fail.")), /* @__PURE__ */ React.createElement("p", { className: "ed-hero-p" }, oneliner), /* @__PURE__ */ React.createElement("div", { className: "ed-actions" }, /* @__PURE__ */ React.createElement("a", { className: "ed-btn ed-btn-primary", href: "#building" }, "Current work \u2193"), /* @__PURE__ */ React.createElement("a", { className: "ed-btn", href: "#work" }, "Case studies \u2193"), /* @__PURE__ */ React.createElement("a", { className: "ed-btn", href: "#notes" }, "Postmortems \u2193"), /* @__PURE__ */ React.createElement("a", { className: "ed-btn", href: window.PROFILE.resumeUrl, download: "Jwalin_Shah_Resume_General.pdf" }, "Download r\xE9sum\xE9 (PDF)"), /* @__PURE__ */ React.createElement("a", { className: "ed-btn", href: "https://github.com/jwalin-shah", target: "_blank", rel: "noopener noreferrer" }, "GitHub \u2197"), /* @__PURE__ */ React.createElement("a", { className: "ed-btn", href: "https://linkedin.com/in/jwalin-shah", target: "_blank", rel: "noopener noreferrer" }, "LinkedIn \u2197"), /* @__PURE__ */ React.createElement("a", { className: "ed-btn", href: `mailto:${email}` }, email))), /* @__PURE__ */ React.createElement("section", { className: "ed-proof-grid", "aria-label": "Selected accomplishments" }, metrics.map((m) => /* @__PURE__ */ React.createElement("a", { href: m.href, className: "ed-proof-card", key: m.label }, /* @__PURE__ */ React.createElement("div", { className: "ed-proof-val" }, m.value), /* @__PURE__ */ React.createElement("div", { className: "ed-proof-label" }, m.label), /* @__PURE__ */ React.createElement("div", { className: "ed-proof-sub" }, m.sub)))), /* @__PURE__ */ React.createElement(CurrentWork, null), /* @__PURE__ */ React.createElement(Stories, null), /* @__PURE__ */ React.createElement("section", { className: "ed-section" }, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "EXPERIENCE & OPEN-SOURCE"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "01")), /* @__PURE__ */ React.createElement("div", { className: "ed-exp-list" }, experience.map((item) => /* @__PURE__ */ React.createElement("article", { className: "ed-exp-card", key: item.org }, /* @__PURE__ */ React.createElement("div", { className: "ed-exp-top" }, /* @__PURE__ */ React.createElement("h3", { className: "ed-exp-org" }, item.org), /* @__PURE__ */ React.createElement("span", { className: "ed-exp-period" }, item.period)), /* @__PURE__ */ React.createElement("div", { className: "ed-exp-role" }, item.role), /* @__PURE__ */ React.createElement("p", { className: "ed-exp-summary" }, item.summary))))), /* @__PURE__ */ React.createElement("section", { id: "projects", className: "ed-section" }, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "PROJECT EXPLORER"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "02")), /* @__PURE__ */ React.createElement("div", { className: "ed-filter-bar" }, /* @__PURE__ */ React.createElement("div", { className: "ed-tabs", role: "tablist", "aria-label": "Filter projects by domain" }, tabs.map((tab) => /* @__PURE__ */ React.createElement(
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
    )), /* @__PURE__ */ React.createElement("div", { className: "ed-projects-grid" }, filteredProjects.length > 0 ? filteredProjects.map((project, idx) => /* @__PURE__ */ React.createElement(CaseStudyCard, { key: project.slug, project, index: idx })) : /* @__PURE__ */ React.createElement("div", { className: "ed-empty" }, "No systems match \u201C", query, "\u201D. Clear the filter to view all ", projects.length, " systems."))), /* @__PURE__ */ React.createElement("section", { className: "ed-section" }, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "SYSTEM ARCHITECTURE & BOUNDARIES"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "03")), /* @__PURE__ */ React.createElement("div", { className: "ed-arch-grid" }, archStages.map((stage) => /* @__PURE__ */ React.createElement("div", { className: "ed-arch-card", key: stage.step }, /* @__PURE__ */ React.createElement("div", { className: "ed-arch-step" }, "STAGE ", stage.step), /* @__PURE__ */ React.createElement("h3", { className: "ed-arch-title" }, stage.title), /* @__PURE__ */ React.createElement("p", { className: "ed-arch-desc" }, stage.desc), /* @__PURE__ */ React.createElement("div", { className: "ed-arch-tags" }, stage.tags))))), /* @__PURE__ */ React.createElement(Notes, null), /* @__PURE__ */ React.createElement("section", { className: "ed-section ed-twoup" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "SCOPE & ATTRIBUTION NOTES"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "05")), /* @__PURE__ */ React.createElement("div", { className: "ed-notes-box" }, /* @__PURE__ */ React.createElement("ul", { className: "ed-notes-list" }, window.RELATIONSHIPS.map((line) => /* @__PURE__ */ React.createElement("li", { key: line }, line)), window.DISTINCTIONS.map((line) => /* @__PURE__ */ React.createElement("li", { key: line }, line)), /* @__PURE__ */ React.createElement("li", null, window.NOTES.privateWork), /* @__PURE__ */ React.createElement("li", null, window.NOTES.selection)))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "ed-section-rule" }, /* @__PURE__ */ React.createElement("span", null, "CORE FOCUS"), /* @__PURE__ */ React.createElement("span", { className: "ed-section-no" }, "06")), /* @__PURE__ */ React.createElement("div", { className: "ed-focus-grid" }, focus.map((item, i) => /* @__PURE__ */ React.createElement("div", { className: "ed-focus-item", key: item }, /* @__PURE__ */ React.createElement("span", { className: "ed-focus-no" }, String(i + 1).padStart(2, "0")), /* @__PURE__ */ React.createElement("span", null, item)))))), /* @__PURE__ */ React.createElement("section", { className: "ed-section" }, /* @__PURE__ */ React.createElement("div", { className: "ed-cta-box" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", { className: "ed-cta-h" }, "Open to engineering roles & research collaborations"), /* @__PURE__ */ React.createElement("p", { className: "ed-cta-p" }, "Especially interested in agent infrastructure, sandboxing and verification, grounded evaluation harnesses, and local-first Apple Silicon inference.")), /* @__PURE__ */ React.createElement("div", { className: "ed-cta-actions" }, /* @__PURE__ */ React.createElement("a", { className: "ed-btn ed-btn-primary", href: `mailto:${email}?subject=Hi%20Jwalin` }, "Email me"), /* @__PURE__ */ React.createElement("a", { className: "ed-btn", href: window.PROFILE.resumeUrl, download: "Jwalin_Shah_Resume_General.pdf" }, "Download r\xE9sum\xE9 (PDF)")))), /* @__PURE__ */ React.createElement("footer", { className: "ed-colophon" }, /* @__PURE__ */ React.createElement("span", null, window.STATS.omitted), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("a", { href: "https://jwalin-shah.github.io" }, "jwalin-shah.github.io"), " \xB7 \xA9 ", (/* @__PURE__ */ new Date()).getFullYear(), " JWALIN SHAH"))));
  };
  window.EditorialDir = EditorialDir2;

  // app-entry.jsx
  var App = () => /* @__PURE__ */ React.createElement(EditorialDir, null);
  ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
})();
