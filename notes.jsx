// Engineering postmortems and flagship technical articles.
// Grounded strictly in verified repo artifacts, traces, and recorded benchmark runs.
// Sources:
//   - OfficeQA Arena @ 2471ed0 (README.md, docs/RESEARCH_REPORT.md, docs/FINAL_REPORT.md)
//   - HomeBase @ 9a25e65 (verification/dafny/EffectReducer.dfy), Bridge @ 558dade, LifeOps R1_MEMORY_HOTPATH.md
//   - Voice Engine Swift (README.md, Sources/VoiceEngine/MoonshineInfer.swift, Paster.swift)
//   - Sanitized Temporal RAG taxonomy & LiveLM evaluation methodology (zero private dataset leakage)

const { useState } = React;

const POSTMORTEMS = [
  {
    id: "officeqa-grep-vs-sqlite",
    number: "01",
    date: "Apr 2026",
    tag: "Retrieval · Eval",
    title: "Why I Deleted an 11 GB Database to Improve Agent Accuracy",
    dek: "Nine architectural generations, three harnesses, and ~4,400 task evaluations over U.S. Treasury Bulletins proved that the agent ignored every clever tool I built—and that table selection, not math, was the entire bottleneck.",
    metrics: ["184.5 / 246 (75.0%)", "11 GB → 28 KB", "$1.71 total cost", "15/31 table/row/col"],
    link: {
      label: "Read the full failure analysis in officeqa-arena",
      href: "https://github.com/jwalin-shah/officeqa-arena/blob/2471ed0ce97e03bfc2ed8ad9f8587faab79853cd/docs/RESEARCH_REPORT.md#62-evidence-selection-as-the-primary-bottleneck",
    },
    sections: [
      {
        heading: "What I tried",
        paragraphs: [
          "The Sentient Arena grounded-reasoning track gives the agent 696 TXT files of U.S. Treasury Bulletins (1939–2025, ~150 MB total) and grades 246 numerical questions with a 1% relative tolerance on MiniMax M2.5. My first instinct (v0.6) was heavy infrastructure: an 11 GB SQLite database, a 677K-row ledger, seven custom MCP tools, and later a 10-component consensus orchestrator.",
          "Across 9 architectural generations, 3 harnesses (Goose, OpenHands, OpenCode), and ~4,400 task evaluations, I stripped layers away one by one—moving from v0.6 (151.8 / 63.0%) to v1.0 with bug fixes and no MCP (180.4 / 66.9%), down to v5: a 28 KB tarball running shell grep and python3 -c directly over raw text.",
        ],
      },
      {
        heading: "Why the 11 GB DB lost",
        paragraphs: [
          "Database ingestion lost ~50% of cell data on multi-row split headers, footnotes, and NULL year metadata, while raw grep had 100% text coverage. Across ~4,400 evaluations, MiniMax M2.5 never called our MCP tools in the arena (the Goose Harbor recipe dropped tool definitions silently) and verbose prompts hit a ~70% ceiling.",
          "The simplest version—a 28 KB shell grep package with inline CPI-U reference values—scored 184.5 / 246 (75.0%) for $1.71 total. Even prompt framing mattered more than extra tooling: “review your intern’s work” (+13 pts) beat “verify your answer.”",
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
          "Next: spend the engineering budget upstream on lossless layout/table-header extraction and row/column coordinate verification before the model writes a line of Python.",
        ],
      },
    ],
  },
  {
    id: "authority-vs-execution",
    number: "02",
    date: "Dec 2026",
    tag: "Distributed · Formal",
    title: "What Happens When an AI Agent Executes an Action and Then Crashes?",
    dek: "A worker that grades its own run—or retries blindly after a timeout—will eventually lie or fire a consequential action twice. Here is the lease, reconciliation, and working-set architecture behind HomeBase, Bridge, and LifeOps.",
    metrics: ["5 Dafny modules", "101× faster load", "175× lower peak RSS", "1,457 tests"],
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
        heading: "Why ordinary leases aren’t enough",
        paragraphs: [
          "Two failure modes break naive agent runners. First, a worker can pass tests inside a dirty working tree containing untracked files that never enter the commit—so Bridge snapshots the proposed Git tree and reruns checks in a fresh checkout under deny-default macOS Seatbelt before delivery.",
          "Second, a lease alone cannot guarantee exactly-once external API calls: a worker can execute a remote call and crash before writing its receipt. In HomeBase, I modeled that ambiguity across 5 Dafny modules (starting with EffectReducer.dfy), paired with Bridge’s runnable TLA+ lease-exclusivity model.",
        ],
      },
      {
        heading: "How EffectReducer handles OutcomeUnknown",
        paragraphs: [
          "When CommandResolveUnknown arrives in OutcomeUnknownPhase, the reducer refuses blind automatic retries and inspects the provider’s CapabilityDescriptor:",
        ],
        list: [
          "caps.status != Verified → EventManualResolutionRequired (never trust unverified claims)",
          "caps.resultLookup != ResultLookupNone → EventReconciliationRequired (query the provider first)",
          "caps.idempotency != IdempotencyNone && caps.unknownOutcome == CanSafelyRetry → EventRetryAuthorized",
          "Anything else → EventManualResolutionRequired",
        ],
        callout: "Workers run inside macOS Seatbelt (deny default) and never hold authority to mint, extend, or self-approve a lease.",
      },
      {
        heading: "Production OOM postmortem in LifeOps",
        paragraphs: [
          "Formal specs don’t stop memory leaks. On a ~309k-object cloud store, governed execution originally materialized the entire store per run—triggering Linux kernel OOM kills at 5.4–10.4 GiB RSS. Switching to run-scoped working-set loading cut governed-execute load from 309,451 objects / 20.35 s / 5.38 GiB RSS down to 5 objects / 0.20 s / 31 MiB RSS (101× faster, 175× lower peak RSS; 1,457 tests).",
        ],
      },
    ],
  },
  {
    id: "voice-engine-ane-cpu",
    number: "03",
    date: "Aug 2026",
    tag: "CoreML · Apple Silicon",
    title: "Making Local Speech Recognition Work Across the ANE and CPU",
    dek: "CoreML’s Apple Neural Engine rejected large stateful decoder KV tensors—so I partitioned Moonshine Tiny across ANE and CPU, cached compiled models, and benchmarked 26 configs across 560 clips.",
    metrics: ["~14× faster RTF", "0.2177 vs 0.2162 WER", "Cold start ~5s → ~0.1s", "62/62 tests"],
    link: {
      label: "Inspect MoonshineInfer.swift in voice-engine-swift",
      href: "https://github.com/jwalin-shah/voice-engine-swift/blob/main/Sources/VoiceEngine/MoonshineInfer.swift",
    },
    sections: [
      {
        heading: "Single-process Swift architecture",
        diagram: [
          "Right Shift (Karabiner) ──SIGUSR1──▶ AudioCapture (64-frame / 1.3 ms, 16 kHz)",
          "                                               │",
          "                                          VAD silence gate",
          "                                               │",
          "                                    10 s windows (2 s overlap)",
          "                                               ▼",
          "   ANE (fp16 Encoder) ──▶ CPU (Accelerate BLAS KV proj) ──▶ CPU (Stateful fp32 Decoder)",
          "                                                                       │",
          "   Focused App ◀── CGEvent Cmd+V (~1 ms) ◀── NSPasteboard ◀── SentencePiece BPE",
        ].join("\n"),
      },
      {
        heading: "Why I split ANE and CPU",
        paragraphs: [
          "The naive CoreML approach—throwing the whole encoder-decoder graph at the Apple Neural Engine—fails because ANE rejects large stateful self-attention KV tensors during autoregressive decoding.",
          "Partitioning the pipeline solved it cleanly: the encoder runs on ANE (fp16) over padded 10-second windows, cross-KV projections run on CPU via Accelerate BLAS (fp32, with vImage f32→f16 conversion and pre-cached weights), and the stateful decoder runs on CPU. Adding a persistent compiled .mlmodelc cache cut cold startup from ~5 s to ~0.1 s.",
        ],
      },
      {
        heading: "Model selection benchmark (560 clips, 26 configs on Apple Silicon)",
        table: [
          ["Moonshine Tiny (CoreML ANE+CPU)", "0.2177 WER", "0.05 RTF (~14× faster)"],
          ["Canary-Qwen-2.5B baseline", "0.2162 WER", "0.73 RTF"],
        ],
        callout: "Running VoiceEngine with .accessory activation policy keeps focus in the user’s editor; Paster.swift injects text in ~1 ms via NSPasteboard + CGEvent Cmd+V without requiring Accessibility permission on VoiceEngine itself.",
      },
      {
        heading: "Honest MVP tradeoffs",
        paragraphs: [
          "Decoder remains CPU_ONLY until macOS stateful-tensor ANE support matures, there are no live streaming partials yet, and a successful paste replaces the system clipboard (restoring it only if CGEvent fails).",
        ],
      },
    ],
  },
  {
    id: "temporal-rag-taxonomy",
    number: "04",
    date: "Dec 2026",
    tag: "Temporal RAG · Routing",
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
          ["Stale-true reversal", "Stateless search confirms reversed old claims", "Chronological timeline graph"],
        ],
        paragraphs: [
          "Treating temporal retrieval as a single recency slider breaks on officeholders and reversed claims. In news-like fact corpora, dense stale state statements vastly outnumber sparse transition verbs—and searching statelessly for a claim that was true in June but reversed in September suffers from confirmation bias.",
        ],
      },
      {
        heading: "Abstention-triggered routing (300-Q offline replay)",
        table: [
          ["Solo Exa Lite", "94.0% (282/300)", "$2.1609 est."],
          ["Abstention Flash → Exa Lite", "98.7% (296/300)", "$0.4575 (-78.8% est. cost)"],
        ],
        paragraphs: [
          "Escalating to live search only when the fast model explicitly abstains lifted accuracy +4.7 pts while cutting estimated search cost 78.8% in a 300-question offline replay. We keep offline replay strictly separate from live prospective runs, where abstention rates differ.",
        ],
      },
      {
        heading: "Graph traversal & passage trimming",
        list: [
          "Automatic Graph Traversal: +7.81 pts (70.31% → 78.12%) on 128 held-out passage-only items where single-hop lookup stopped one entity short.",
          "Passage trimming pilot: bloated 10k–16k-char web dumps buried the answer in noise; trimming rescued 1,139 / 2,000 (56.95%) failing-passage items.",
          "5-topic Deep Research Showdown: 5.00/5 temporal accuracy and 3,263 verified facts/$1 in 16.0 s ($0.0411).",
        ],
      },
      {
        heading: "What I rejected",
        paragraphs: [
          "Rejected: sending every query straight to an expensive search provider, relying on raw vector similarity for current-state truth, and stuffing raw 10k–16k-char pages into the reader window assuming more context means better recall.",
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
        <span>TECHNICAL ARTICLES &amp; ENGINEERING POSTMORTEMS</span>
        <span className="ed-section-no">04</span>
      </div>

      <p className="notes-intro">
        Four trace-backed write-ups on what actually worked, what broke in production or evaluation, and what I threw away.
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
                        <pre className="note-diagram" aria-label="Architecture diagram">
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
