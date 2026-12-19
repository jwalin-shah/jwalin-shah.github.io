// Engineering postmortems and field notes.
// Grounded strictly in verified repo artifacts, traces, and recorded benchmark runs.
// Sources:
//   - OfficeQA Arena @ 2471ed0 (README.md, docs/RESEARCH_REPORT.md)
//   - HomeBase @ 9a25e65 (verification/dafny/EffectReducer.dfy) & Bridge @ 558dade
//   - LiveLM / Break the Web v7.1 provenance-verified evaluation traces

const { useState } = React;

const POSTMORTEMS = [
  {
    id: "officeqa-grep-vs-sqlite",
    number: "01",
    date: "Apr 2026",
    tag: "Retrieval · Eval",
    title: "OfficeQA: Why plain grep beat an 11 GB SQLite database",
    dek: "Twelve rounds and ~4,400 task evaluations over U.S. Treasury Bulletins taught me that the agent ignored every clever tool I built—and that table selection, not math, was the entire bottleneck.",
    metrics: ["184.5 / 246 (75.0%)", "$1.71 total cost", "15/31 table/row/col", "0% Python math error"],
    link: {
      label: "Read the full failure analysis in officeqa-arena",
      href: "https://github.com/jwalin-shah/officeqa-arena/blob/2471ed0ce97e03bfc2ed8ad9f8587faab79853cd/docs/RESEARCH_REPORT.md#62-evidence-selection-as-the-primary-bottleneck",
    },
    sections: [
      {
        heading: "What I tried",
        paragraphs: [
          "The Sentient Arena grounded-reasoning track gives the agent 696 TXT files of U.S. Treasury Bulletins (1939–2025, ~150 MB total) and grades 246 numerical questions with a 1% relative tolerance on MiniMax M2.5. My first instinct (v0.6) was heavy infrastructure: an 11 GB SQLite database, a 677K-row ledger, and seven custom MCP tools.",
          "Across 9 days, 12 architectural rounds, and ~4,400 task evaluations, I stripped layers away one by one—moving from v0.6 (151.8 / 63.0%) to v1.0 with bug fixes and no MCP (180.4 / 66.9%), down to v5: shell grep directly over the raw TXT files.",
        ],
      },
      {
        heading: "Why the 11 GB DB lost",
        paragraphs: [
          "In every single trace across ~4,400 evaluations, MiniMax M2.5 reached for grep and ignored our custom MCP tools. Structured retrieval wrappers added schema friction without improving recall, and verbose prompts stopped helping after a ~70% ceiling (a 14-variant A/B test moved a bare question from 61% to 70%).",
          "The simplest version—shell grep over raw text with no MCP—scored 184.5 / 246 (75.0%) for $1.71 total. Even framing mattered more than extra tooling: “review your intern’s work” (+13 pts) beat “verify your answer.”",
        ],
      },
      {
        heading: "Failure taxonomy (31 reviewed failed traces from v5)",
        table: [
          ["Wrong table, row, or column", "15 / 31", "48%"],
          ["Ambiguous interpretation", "7 / 31", "23%"],
          ["Wrong formula or method", "5 / 31", "16%"],
          ["Missing data", "3 / 31", "10%"],
          ["Formatting", "1 / 31", "3%"],
        ],
        callout: "When the agent selected the right cells and used Python for arithmetic, I saw 0% arithmetic errors. Evidence selection was the entire bottleneck.",
      },
      {
        heading: "What I rejected & what I’d do next",
        paragraphs: [
          "Rejected: building more retrieval MCP tools, piling on verbose system instructions (v10’s 3-line prompt beat verbose specs at 180.1 / 68.5%), and tuning calculator logic that wasn’t broken.",
          "Next: spend the engineering budget upstream on structured table-header extraction and row/column verification before the model writes a line of Python—and test mentor-style cross-checking only on the selected cell coordinates.",
        ],
      },
    ],
  },
  {
    id: "authority-vs-execution",
    number: "02",
    date: "Dec 2026",
    tag: "Formal · Sandboxing",
    title: "Separating Authority from Execution: HomeBase, Bridge & LifeOps",
    dek: "A worker that grades its own run—or retries blindly after a timeout—will eventually lie or act twice. Here is the state boundary I put between the authority ledger, the sandboxed worker, and the verifier.",
    metrics: ["5 Dafny modules", "WAL 3.5 GiB → 566 MiB (-84%)", "RSS 2,361 MB → 59 MB (-97.5%)", "1,457+ tests"],
    link: {
      label: "Inspect EffectReducer.dfy in HomeBase",
      href: "https://github.com/jwalin-shah/homebase/blob/9a25e652df45095af167de3a61bd23f59a8c4b88/verification/dafny/EffectReducer.dfy",
    },
    sections: [
      {
        heading: "The boundary diagram",
        diagram: [
          "┌──────────────────┐    ┌───────────────┐    ┌──────────────────────┐",
          "│ Owner / HomeBase │───▶│  Signed Lease │───▶│   Worker / Sandbox   │",
          "│ (authority, key) │    │ (single-use,  │    │ Seatbelt (deny def.) │",
          "│                  │    │  claimEpoch)  │    │                      │",
          "└────────▲─────────┘    └───────────────┘    └──────────┬───────────┘",
          "         │                                              │",
          "         │ signed receipt                     proposed Git tree",
          "         │                                              ▼",
          "┌────────┴─────────┐                         ┌──────────────────────┐",
          "│  Effect Ledger   │◀────────────────────────│ Fresh-Checkout       │",
          "│  (reconcile /    │      pass / fail        │ Verifier (Bridge)    │",
          "│   manual review) │                         │                      │",
          "└──────────────────┘                         └──────────────────────┘",
        ].join("\n"),
      },
      {
        heading: "The bug class that forced the split",
        paragraphs: [
          "Two failure modes broke naive agent runners. First, a worker can pass tests inside a dirty working tree containing untracked files that never enter the commit—so Bridge snapshots the proposed Git tree and reruns checks in a fresh checkout before delivery. Second, a worker can time out after firing an external effect but before writing its receipt.",
          "In HomeBase, I modeled that ambiguity across 5 Dafny modules (starting with EffectReducer.dfy). Every lease carries a monotonic claimEpoch, and Bridge pairs that with a TLA+ lease-exclusivity model and randomized Go tests verifying that a valid lease has at most one known owner.",
        ],
      },
      {
        heading: "How EffectReducer handles OutcomeUnknown",
        paragraphs: [
          "When CommandResolveUnknown arrives in OutcomeUnknownPhase, the reducer refuses blind retries. It inspects the provider’s CapabilityDescriptor:",
        ],
        list: [
          "caps.status != Verified → EventManualResolutionRequired (never trust unverified claims)",
          "caps.resultLookup != ResultLookupNone → EventReconciliationRequired (ask the provider what happened first)",
          "caps.idempotency != IdempotencyNone && caps.unknownOutcome == CanSafelyRetry → EventRetryAuthorized",
          "Anything else → EventManualResolutionRequired",
        ],
        callout: "Workers run inside macOS Seatbelt (deny default) and never hold authority to mint, extend, or self-approve a lease.",
      },
      {
        heading: "Operational reality in LifeOps",
        paragraphs: [
          "Formal specs don’t keep a local daemon small. Running long-lived Mac ↔ OCI orchestration under SQLite WAL bloated local state and dispatcher memory until we added compaction and single-use CAS leases: SQLite WAL compacted from 3.5 GiB → 566 MiB (-84%), dispatcher RSS dropped from 2,361 MB → 59 MB (-97.5%), and 1,457+ tests verify the broker and state transitions.",
        ],
      },
    ],
  },
  {
    id: "livelm-7738-misses",
    number: "03",
    date: "Dec 2026",
    tag: "Live Search · Routing",
    title: "What 7,738 Misses Taught Us About Live Web Search (LiveLM)",
    dek: "Auditing 35,090 post-cutoff questions at Break the Web showed that abstention-triggered routing, graph traversal, and aggressive passage trimming beat throwing a bigger search call at every query.",
    metrics: ["35,090 post-cutoff Qs", "98.7% @ $0.4575 (-78.8%)", "+7.81 pts graph traversal", "3,263 facts/$1"],
    sections: [
      {
        heading: "Start with the adjudicated misses",
        paragraphs: [
          "Instead of tuning blindly on headline accuracy, we evaluated 35,090 post-cutoff questions and isolated 7,738 post-adjudication Storm V1 misses. Reading the misses split the problem into three distinct levers: knowing when not to pay for a second search, following evidence hops across passages, and stripping bloated web context.",
        ],
      },
      {
        heading: "Abstention-triggered routing (300-Q replay)",
        table: [
          ["Solo Exa Lite", "94.0% (282/300)", "$2.1609"],
          ["Abstention Flash → Exa Lite", "98.7% (296/300)", "$0.4575 (-78.8% cost)"],
        ],
        paragraphs: [
          "Asking LiveLM Flash first and deferring to Exa Lite only when Flash abstains both raised accuracy (+4.7 pts on the 300-question replay) and cut estimated retrieval + reader cost by 78.8%. The gain holds as long as abstention rate stays low relative to solo search cost.",
        ],
      },
      {
        heading: "Graph traversal & passage trimming",
        list: [
          "Automatic Graph Traversal: +7.81 pts (70.31% → 78.12%) on 128 held-out passage-only items where single-hop lookup stopped one entity short.",
          "Passage trimming pilot: bloated 10k–16k-char passages buried the answer in noise. Trimming to Top-3 sentences plus an anaphora reader rescued 1,139 / 2,000 (56.95%) failed items.",
          "5-topic Deep Research Showdown: 5.00/5 temporal accuracy, 3,263 verified facts/$1 in 16.0s at $0.0411.",
        ],
      },
      {
        heading: "What I rejected",
        paragraphs: [
          "Rejected: sending every query straight to an expensive search provider, and stuffing raw 10k–16k-char pages into the reader window assuming more context means better recall. Precision routing and sentence-level trimming beat brute-force context on both cost and accuracy.",
        ],
      },
    ],
  },
];

export function Notes() {
  const [openId, setOpenId] = useState(POSTMORTEMS[0].id);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="notes" className="ed-section">
      <div className="ed-section-rule">
        <span>ENGINEERING POSTMORTEMS &amp; FIELD NOTES</span>
        <span className="ed-section-no">04</span>
      </div>

      <p className="notes-intro">
        Short, trace-backed notes on what actually worked, what broke in production or evaluation, and what I threw away.
      </p>

      <div className="notes-list">
        {POSTMORTEMS.map((note) => {
          const isOpen = openId === note.id;
          return (
            <article
              key={note.id}
              id={`note-${note.id}`}
              className={`note-card ${isOpen ? "is-open" : ""}`}
            >
              <button
                type="button"
                className="note-trigger"
                aria-expanded={isOpen}
                aria-controls={`note-body-${note.id}`}
                onClick={() => toggle(note.id)}
              >
                <div className="note-meta">
                  <span className="note-no">{note.number}</span>
                  <span className="note-tag">{note.tag}</span>
                  <span className="note-date">{note.date}</span>
                </div>
                <div className="note-head-row">
                  <h3 className="note-title">{note.title}</h3>
                  <span className="note-chevron" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </div>
                <p className="note-dek">{note.dek}</p>
                <div className="note-metrics">
                  {note.metrics.map((metric) => (
                    <span className="note-metric-pill" key={metric}>
                      {metric}
                    </span>
                  ))}
                </div>
              </button>

              {isOpen && (
                <div id={`note-body-${note.id}`} className="note-body">
                  {note.sections.map((section) => (
                    <div className="note-block" key={section.heading}>
                      <h4 className="note-h4">{section.heading}</h4>
                      {section.diagram && (
                        <pre className="note-diagram" aria-label="State boundary diagram">
                          <code>{section.diagram}</code>
                        </pre>
                      )}
                      {section.table && (
                        <div className="note-table-wrap">
                          <table className="note-table">
                            <tbody>
                              {section.table.map((row) => (
                                <tr key={row[0]}>
                                  <td>{row[0]}</td>
                                  <td><strong>{row[1]}</strong></td>
                                  <td className="note-table-num">{row[2]}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      {section.paragraphs &&
                        section.paragraphs.map((p) => <p key={p}>{p}</p>)}
                      {section.list && (
                        <ul className="note-ul">
                          {section.list.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                      {section.callout && (
                        <blockquote className="note-callout">{section.callout}</blockquote>
                      )}
                    </div>
                  ))}
                  {note.link && (
                    <div className="note-foot">
                      <a href={note.link.href} target="_blank" rel="noopener noreferrer">
                        {note.link.label} ↗
                      </a>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
