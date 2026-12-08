// Public profile. Outcome lines for new flagships are README sentences at the inventory tip.
// Repository census and synthetic activity are omitted.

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
    "Admission records kept apart from the worker",
  ],
};

window.PROJECTS = [
  {
    slug: "worldloop",
    title: "WorldLoop",
    disposition: "flagship",
    kicker: "flagship · jwalin-shah/worldloop",
    problem: "WorldLoop is a self-improving context, resource, and execution compiler built for CoreWeave Hacks: Agent Loops (September 12-13, 2026).",
    works: "It learns what an intelligent workflow should know, which resources it should use, and—crucially—how to turn successful open-ended agent behavior into a smaller typed program with explicit transitions and bounded semantic decisions.",
    outcomes: [
      "The hackathon loop diagnoses failures and proposes better context/resource/workflow policies.",
      "The public demo remains fully reproducible on sanitized fixtures.",
    ],
    evidenceHref: "https://github.com/jwalin-shah/worldloop/blob/e2244b69d624894c25f80582ccf34a7b17de91f0/README.md",
    evidenceLabel: "README @ e2244b69d624894c25f80582ccf34a7b17de91f0",
    stack: ["Python"],
    repo: "jwalin-shah/worldloop",
  },
  {
    slug: "homebase",
    title: "HomeBase",
    disposition: "flagship",
    kicker: "flagship · jwalin-shah/homebase",
    problem: "Admission and receipts need a record the worker cannot mint for itself.",
    works: "The README describes an append-only ledger, loopback binding, owner-signed contract and grant admission, and routes that accept Bridge verification receipts.",
    outcomes: [
      "HomeBase's public README describes a loopback authority ledger and does not establish a production deployment.",
    ],
    evidenceHref: "https://github.com/jwalin-shah/homebase/blob/85d08f1b748b5ca94b5a2a064a737de605b4ae61/README.md",
    evidenceLabel: "README @ 85d08f1b748b5ca94b5a2a064a737de605b4ae61",
    stack: ["Go"],
    repo: "jwalin-shah/homebase",
  },
  {
    slug: "inbox",
    title: "Inbox",
    disposition: "flagship",
    kicker: "flagship · jwalin-shah/inbox",
    problem: "A privacy-first terminal UI that consolidates iMessage, Gmail, Google Calendar, Google Sheets, Apple Notes, Apple Reminders, GitHub notifications, and Google Drive into a single keyboard-driven interface.",
    works: "FastAPI backend handles all data access; TUI and agents are thin HTTP clients",
    outcomes: [
      "Local-first ML — Qwen 3.5 0.8B (MLX 4-bit), MLX Whisper, no cloud dependencies",
    ],
    evidenceHref: "https://github.com/jwalin-shah/inbox/blob/6ae6a4c557a173d5e1dd0e5d2edfb2e7714d81a3/README.md",
    evidenceLabel: "README @ 6ae6a4c557a173d5e1dd0e5d2edfb2e7714d81a3",
    stack: ["Python"],
    repo: "jwalin-shah/inbox",
  },
  {
    slug: "personal-assistant",
    title: "Personal Assistant",
    disposition: "flagship",
    kicker: "flagship · jwalin-shah/personal-assistant",
    problem: "Most assistant demos optimize for chat quality. This project optimizes for execution quality:",
    works: "Local-first assistant runtime for turning natural-language requests into reliable tool execution.",
    outcomes: [
      "Deterministic-first routing with LLM fallback",
      "This repository does not implement multi-agent orchestration/handoff systems.",
    ],
    evidenceHref: "https://github.com/jwalin-shah/personal-assistant/blob/eeb7002e8d5a26fa6bde0ef3ce8a974c36c921a3/README.md",
    evidenceLabel: "README @ eeb7002e8d5a26fa6bde0ef3ce8a974c36c921a3",
    stack: ["TypeScript"],
    repo: "jwalin-shah/personal-assistant",
  },
  {
    slug: "voice-engine",
    title: "Voice Engine",
    disposition: "flagship",
    kicker: "flagship · jwalin-shah/voice-engine-swift",
    problem: "Dictation that leaves the machine, or that quotes a benchmark the repository does not contain, is the wrong artifact to show.",
    works: "The README describes one Swift menubar process, CoreML Moonshine, and no network at inference time. Rates that are not in that README are left out.",
    outcomes: [
      "Voice Engine's public README describes a fully local Swift/CoreML dictation app with no network at inference time.",
      "tests pass (`./bin/test` — 62/62).",
    ],
    evidenceHref: "https://github.com/jwalin-shah/voice-engine-swift/blob/34dd2a8f2915dce24b7ec801bd80e9c0f0859ffa/README.md",
    evidenceLabel: "README @ 34dd2a8f2915dce24b7ec801bd80e9c0f0859ffa",
    stack: ["Swift", "CoreML"],
    repo: "jwalin-shah/voice-engine-swift",
  },
  {
    slug: "bridge",
    title: "Bridge",
    disposition: "flagship",
    kicker: "flagship · jwalin-shah/bridge-architecture",
    problem: "A worker that grades its own run can report success without an independent check.",
    works: "The public repository documents spawn, a deny-default sandbox, fresh-checkout verification, and a runnable lease-exclusivity slice (TLA+ model and Go tests).",
    outcomes: [
      "Bridge's public repository documents fresh-checkout verification and a runnable lease-exclusivity slice. The worker does not certify its own output.",
      "The public README states a private catalog of 77 invariants, 52 checked or proved at last audit.",
      "Implementation remains private.",
    ],
    evidenceHref: "https://github.com/jwalin-shah/bridge-architecture/blob/558dade7aa004a7aaf8390451a2138e9cd87b6ed/README.md",
    evidenceLabel: "README @ 558dade7aa004a7aaf8390451a2138e9cd87b6ed",
    stack: ["Go", "TLA+"],
    repo: "jwalin-shah/bridge-architecture",
  },
  {
    slug: "officeqa-arena",
    title: "OfficeQA Arena",
    disposition: "research_prototype",
    kicker: "research_prototype · jwalin-shah/officeqa-arena",
    problem: "Grounded numerical questions over U.S. Treasury Bulletins fail when the system picks the wrong table, row, or column.",
    works: "The public README records a shell-grep pipeline over the text corpus, a local eval script, and a trace classification that treats evidence selection as the bottleneck.",
    outcomes: [
      "OfficeQA Arena is a public grounded numerical QA case study over U.S. Treasury Bulletins.",
      "Best recorded score: 184.5 / 246 (75.0%) at $1.71 across 12 architectural rounds and ~4,400 task evaluations.",
      "48% of failures came from wrong table, row, or column picks. 0% of correctly grounded Python answers had arithmetic errors.",
    ],
    evidenceHref: "https://github.com/jwalin-shah/officeqa-arena/blob/2471ed0ce97e03bfc2ed8ad9f8587faab79853cd/README.md",
    evidenceLabel: "README @ 2471ed0ce97e03bfc2ed8ad9f8587faab79853cd",
    stack: ["Python", "retrieval", "eval harness"],
    repo: "jwalin-shah/officeqa-arena",
  },
  {
    slug: "trajectory",
    title: "Trajectory",
    disposition: "supporting",
    kicker: "supporting · jwalin-shah/trajectory",
    problem: "Agent transcripts from different runtimes do not share one record format.",
    works: "The README describes a TypeScript API that takes a transcript string and a source name and returns validated records plus diagnostics.",
    outcomes: [
      "Trajectory's public README describes a TypeScript transcript normalizer published as @letta-ai/trajectory.",
    ],
    evidenceHref: "https://github.com/jwalin-shah/trajectory/blob/18b860739033e322da1bccd738710026fe009344/README.md",
    evidenceLabel: "README @ 18b860739033e322da1bccd738710026fe009344",
    stack: ["TypeScript"],
    repo: "jwalin-shah/trajectory",
  },
  {
    slug: "axioms",
    title: "Axioms",
    disposition: "supporting",
    kicker: "supporting · jwalin-shah/axioms",
    outcomes: [
      "Universal engineering invariants extracted from battle-tested production systems (TCP, PostgreSQL, Redis, Linux, TLS, etc.) and formal textbooks (CLRS, TAPL, PFPL, etc.).",
    ],
    evidenceHref: "https://github.com/jwalin-shah/axioms/blob/347b483387a55d6cb578cad92cf867324a456cd0/README.md",
    evidenceLabel: "README @ 347b483387a55d6cb578cad92cf867324a456cd0",
    stack: ["Python"],
    repo: "jwalin-shah/axioms",
  },
  {
    slug: "m5tools",
    title: "M5 Tools",
    disposition: "supporting",
    kicker: "supporting · jwalin-shah/m5tools",
    outcomes: [
      "One-line system description coming soon.",
    ],
    evidenceHref: "https://github.com/jwalin-shah/m5tools/blob/2cffb126c8584da48604bbd0c10e0fed79588ecc/README.md",
    evidenceLabel: "README @ 2cffb126c8584da48604bbd0c10e0fed79588ecc",
    stack: ["C", "Go"],
    repo: "jwalin-shah/m5tools",
  },
  {
    slug: "data-connect-framework",
    title: "Data Connect Framework",
    disposition: "consolidate",
    kicker: "consolidate · jwalin-shah/data-connect-framework",
    outcomes: [
      "This repository contains the public, privacy-safe framework for the Personal Data Engine: schema-driven ingestion, normalization, canonical entity modeling, and export lanes across heterogeneous personal datasets.",
    ],
    evidenceHref: "https://github.com/jwalin-shah/data-connect-framework/blob/bcbe13aa79825a1d9767efcb8a560e11ee04114f/README.md",
    evidenceLabel: "README @ bcbe13aa79825a1d9767efcb8a560e11ee04114f",
    stack: ["Python"],
    repo: "jwalin-shah/data-connect-framework",
  },
  {
    slug: "openhuman",
    title: "OpenHuman",
    disposition: "historical",
    kicker: "historical · tinyhumansai/openhuman · archived fork",
    problem: "Upstream pull requests are easy to confuse with the archived personal fork.",
    works: "The live upstream repository is tinyhumansai/openhuman. The personal fork jwalin-shah/openhuman is archived. The merged changes below are specific pull requests, not a pull-request census.",
    outcomes: [
      "Merged upstream pull request #1259 adds contact resolution and scoring.",
      "Merged upstream pull request #803 adds memory namespaces, recall citations, and provider_surfaces RPC.",
      "Merged upstream pull request #760 adds capability privacy metadata and a PrivacyPanel backed by that metadata.",
      "Merged upstream pull request #1469 preserves segmented assistant responses during reconciliation.",
      "The personal fork jwalin-shah/openhuman is archived and is not current work.",
    ],
    evidenceHref: "https://github.com/tinyhumansai/openhuman/pull/1259",
    evidenceLabel: "PR #1259 @ b1b82f4202936ad745a433a48425f6830817a26e",
    evidenceLinks: [
      { href: "https://github.com/tinyhumansai/openhuman/commit/b1b82f4202936ad745a433a48425f6830817a26e", label: "PR #1259 @ b1b82f4202936ad745a433a48425f6830817a26e" },
      { href: "https://github.com/tinyhumansai/openhuman/commit/5e660f2fe83b7c2cea70d1e298687ca3c9d43d12", label: "PR #803 @ 5e660f2fe83b7c2cea70d1e298687ca3c9d43d12" },
      { href: "https://github.com/tinyhumansai/openhuman/commit/bc9e223306441ad2e02ab476ec4e449057742bdf", label: "PR #760 @ bc9e223306441ad2e02ab476ec4e449057742bdf" },
      { href: "https://github.com/tinyhumansai/openhuman/commit/87ea53c1a8ff928980aba06715e06e1e3c494a3a", label: "PR #1469 @ 87ea53c1a8ff928980aba06715e06e1e3c494a3a" },
      { href: "https://github.com/jwalin-shah/openhuman/commit/b537c1ad6790cf37bbf5d65e3de75cc429191227", label: "archived fork @ b537c1ad6790cf37bbf5d65e3de75cc429191227" },
    ],
    stack: ["Rust", "TypeScript"],
    repo: "tinyhumansai/openhuman",
  },
];

window.RELATIONSHIPS = [
  "HomeBase's public README documents a Trajectory ingress route and Bridge verification-receipt routes. That is not a production integration claim.",
  "OfficeQA Arena, Voice Engine, and the OpenHuman pull requests are separate public records. This page does not tie them together with a deploy claim.",
];

window.DISTINCTIONS = [
  "upstream_fork · jwalin-shah/firstmate is a fork of kunchenguid/firstmate and is not original work.",
];

window.NOTES = {
  privateWork: "One knowledge-measurement effort is private unpublished work.",
  selection: "Dispositions were applied from g1-inventory/inventory.json sha256 b6e56f99d82cabaacc6eb2a417b64197a596a04b1917c29b2a9c8266b87618f6.",
};

// Stats
window.STATS = {
  omitted: "Synthetic activity and an unevidenced repository census are omitted.",
};
