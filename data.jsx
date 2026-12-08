// Public profile. Shown measurements are sentences from public_claims.json.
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
    slug: "officeqa-arena",
    title: "OfficeQA Arena",
    kicker: "Public case study · jwalin-shah/officeqa-arena · not a fork",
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
    slug: "voice-engine",
    title: "Voice Engine",
    kicker: "Public original repository · jwalin-shah/voice-engine-swift · not archived",
    problem: "Dictation that leaves the machine, or that quotes a benchmark the repository does not contain, is the wrong artifact to show.",
    works: "The README describes one Swift menubar process, CoreML Moonshine, and no network at inference time. Rates that are not in that README are left out.",
    outcomes: [
      "Voice Engine's public README describes a fully local Swift/CoreML dictation app with no network at inference time.",
      "v0.1 tests pass 62/62 (`./bin/test`).",
    ],
    evidenceHref: "https://github.com/jwalin-shah/voice-engine-swift/blob/34dd2a8f2915dce24b7ec801bd80e9c0f0859ffa/README.md",
    evidenceLabel: "README @ 34dd2a8f2915dce24b7ec801bd80e9c0f0859ffa",
    stack: ["Swift", "CoreML"],
    repo: "jwalin-shah/voice-engine-swift",
  },
  {
    slug: "bridge",
    title: "Bridge",
    kicker: "Public architecture case study · jwalin-shah/bridge-architecture · runtime private",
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
    slug: "homebase",
    title: "HomeBase",
    kicker: "Public original repository · jwalin-shah/homebase · not archived",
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
    slug: "trajectory",
    title: "Trajectory",
    kicker: "Public original repository · jwalin-shah/trajectory · not archived",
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
    slug: "openhuman",
    title: "OpenHuman",
    kicker: "Upstream contribution · tinyhumansai/openhuman · personal fork archived",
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
  "jwalin-shah/firstmate is a fork of kunchenguid/firstmate and is not original work.",
  "The personal fork jwalin-shah/openhuman is archived and is not current work.",
];

window.NOTES = {
  privateWork: "One knowledge-measurement effort is private unpublished work.",
  selection: "g1-inventory/inventory.json was absent, so this list uses public repositories checked with gh repo view for this revision. No inventory disposition was applied.",
};

// Stats
window.STATS = {
  omitted: "Synthetic activity and an unevidenced repository census are omitted.",
};
