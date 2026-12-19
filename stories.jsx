/* Sources: OfficeQA 2471ed0, Bridge 558dade, Inbox bc0f2b5.
   LiveLM private comparison: reports/livelm_200_vs_realtimeqa_and_hybrid_writeup.md,
   hybrid table, saved 300-question traces. Costs include retrieval and reader. */
const stories = [
  {
    slug: "officeqa-arena", name: "OfficeQA Arena",
    title: "The math was right. The table was wrong.",
    body: "I tested 12 ways to answer financial questions from U.S. Treasury Bulletins. The version that searched 696 text files with grep outscored my 11 GB SQLite system. It earned 184.5 of 246 points for $1.71.",
    lesson: "I reviewed 31 failed runs from that submission. In 15, the agent picked the wrong table, row or column. When it found the right numbers and used Python, I saw no arithmetic errors. That made table selection the first thing to fix.",
    link: "Read the failure analysis", href: "https://github.com/jwalin-shah/officeqa-arena/blob/2471ed0ce97e03bfc2ed8ad9f8587faab79853cd/docs/RESEARCH_REPORT.md#62-evidence-selection-as-the-primary-bottleneck", visual: "OfficeQA v5 · 31 failed traces reviewed",
  },
  {
    slug: "livelm", name: "LiveLM · Break the Web",
    title: "When is a second search worth paying for?",
    body: "At Break the Web, I evaluated a simple routing rule. Ask LiveLM Flash first. If it declines to answer, send the question to a search provider. I replayed saved results for 300 questions. Only 32 needed the second call.",
    lesson: "With Exa Lite as the fallback, the replay answered 296 questions correctly, up from 282 with Exa Lite alone. The estimated cost includes retrieval and reading. This comparison measures a fixed question set, so the savings depend on how often Flash abstains.",
    visual: "Estimated cost · 300-question private replay",
  },
  {
    slug: "openhuman", name: "OpenHuman · Rust and TypeScript",
    title: "Where did half the reply go?",
    body: "A chat reply can arrive in pieces. In OpenHuman, the first piece could survive while later ones disappeared when the app reconciled the stream with the final response.",
    lesson: "I fixed the reconciliation logic and added regression tests for out-of-order segments and stale delivery state. It’s one of my 83 merged pull requests, alongside work on memory citations, contact matching and privacy controls.",
    link: "Review the fix and tests", href: "https://github.com/tinyhumansai/openhuman/pull/1469/files", visual: "Selected merged pull requests",
  },
  {
    slug: "homebase", name: "HomeBase · Dafny",
    title: "The request timed out. Did it work?",
    body: "If an agent sends a request and loses the reply, a blind retry can repeat the action. I modeled how HomeBase should handle that uncertainty in Dafny.",
    lesson: "The model checks what the provider can do. If it can look up the original result, HomeBase asks for that first. A retry requires verified support for both duplicate protection and safe retries. Otherwise, a person has to resolve the outcome.",
    link: "Read the decision rules", href: "https://github.com/jwalin-shah/homebase/blob/9a25e652df45095af167de3a61bd23f59a8c4b88/verification/dafny/EffectReducer.dfy", visual: "Unknown outcome · model decisions",
  },
  {
    slug: "bridge", name: "Bridge",
    title: "Who checks the agent’s work?",
    body: "A worker can pass tests in a directory full of changes that never make it into a commit. I designed Bridge so a separate verifier checks the proposed change in a fresh checkout before delivery.",
    lesson: "I published one part you can test yourself. The TLA+ model and randomized Go tests check that a valid lease has one known owner. The full runtime and its invariant catalog remain private.",
    link: "Run the lease checks", visual: "Execution design · private runtime",
  },
  {
    slug: "inbox", name: "Inbox",
    title: "One keyboard for eight inboxes.",
    body: "A review request arrives on GitHub, the meeting lands in Calendar and the context sits in Gmail. I built a terminal app that brings those sources together with iMessage, Sheets, Notes, Reminders and Drive.",
    lesson: "I separated the services that sync data from the models that process it. Whisper transcribes audio and Qwen suggests text on the Mac through MLX. Connected accounts still use their own network APIs.",
    link: "Explore the terminal app", visual: "Interactive example · fictional data",
  },
];

function InboxExample() {
  const [active, select] = React.useState(0);
  const rows = [
    ["Gmail", "Release notes", "Mira asked for a summary of the keyboard shortcuts before Friday’s demo."],
    ["GitHub", "Review #42", "The patch adds a shortcut for opening the selected conversation."],
    ["Calendar", "Friday · 10 am", "Walk through keyboard navigation with the design team."],
  ];
  return <>
    {rows.map(([source, subject], i) => <button type="button" key={source} aria-pressed={active === i} onClick={() => select(i)}>{source} · {subject}</button>)}
    <p aria-live="polite">{rows[active][2]}</p>
  </>;
}

function Exhibit({slug}) {
  if (slug === "inbox") return <InboxExample/>;
  if (slug === "openhuman") return <>
    <ul>{[[1469, "Keep replies intact"], [803, "Cite recalled memories"], [1259, "Match contacts"], [760, "Show privacy settings"]].map(([id, label]) =>
      <li key={id}><a href={`https://github.com/tinyhumansai/openhuman/pull/${id}`}>#{id} · {label} ↗</a></li>
    )}</ul>
    <a href="https://github.com/tinyhumansai/openhuman/pulls?q=is%3Apr+author%3Ajwalin-shah+is%3Amerged">All merged contributions ↗</a>
  </>;
  if (slug === "homebase") return <>
    <ul>
      <li>Unverified capabilities → manual review</li>
      <li>Result lookup available → reconcile</li>
      <li>No lookup, safe repeat → retry</li>
      <li>Anything else → manual review</li>
    </ul>
    <a href="https://github.com/jwalin-shah/homebase/tree/9a25e652df45095af167de3a61bd23f59a8c4b88/verification/dafny">Explore all five modules ↗</a>
  </>;
  if (slug === "bridge") return <ol>{["Worker edits an isolated checkout", "Bridge snapshots the proposed Git tree", "Verifier reruns checks on a fresh copy", "Delivery requires a passing receipt for that tree"].map(step => <li key={step}>{step}</li>)}</ol>;
  const office = slug === "officeqa-arena";
  const bars = office ? [
    ["Wrong table, row or column", 15],
    ["Ambiguous interpretation", 7],
    ["Wrong formula or method", 5],
    ["Missing data", 3],
    ["Formatting", 1],
  ].map(([label, count]) => [label, 100 * count / 31, count])
    : [["Exa Lite alone · 94.0%",100,"$2.1609"],["Flash → Exa Lite · 98.7%",100*0.4575/2.1609,"$0.4575"]];
  return <>{bars.map(([label,width,value]) => <div className="measure" key={label}>{label} <strong>{value}</strong><div><i style={{width:width+"%"}}/></div></div>)}
    <b>{office ? "15 of 31 · 48% from evidence selection" : "78.8% lower estimated cost"}</b></>;
}

export function Stories() {
  return <section id="work" className="ed-section">
    <h2 className="ed-section-rule">Selected work</h2>
    <nav className="story-links" aria-label="Jump to a case study">
      {stories.map(s => <a key={s.slug} href={"#story-"+s.slug}>{s.name.split(" · ")[0]}</a>)}
      <a href="#projects">All projects ↓</a>
    </nav>
    {stories.map(s => <article key={s.slug} id={"story-"+s.slug} className="story">
      <div><b>{s.name}</b><h3>{s.title}</h3><p>{s.body}</p><p>{s.lesson}</p>
      {s.link && <a href={s.href || window.PROJECTS.find(p => p.slug === s.slug).evidenceHref}>{s.link} ↗</a>}</div>
      <figure><figcaption>{s.visual}</figcaption><Exhibit slug={s.slug}/></figure>
    </article>)}
  </section>;
}

const walkthroughs = {
  linktrail: [
    "Read with LinkTrail",
    "Import a robotics paper and select a passage about grasp success.",
    "Bring the passage into ChatGPT and ask whether the test counted dropped objects.",
    "Save the question against that version of the paper so you can revisit the evidence.",
  ],
  "voice-engine": [
    "Dictate into an editor",
    "Press Right Shift with the shortcut configured. Say “Review the lease tests.”",
    "Press Right Shift again. Moonshine transcribes the audio locally through Core ML.",
    "The focused editor receives “Review the lease tests.” The app replaces the clipboard with the transcript and sends Command-V.",
  ],
  m5tools: [
    "Follow a sensor reading",
    "AppleSMC reports a temperature and fan speed. Start with a recorded CPU temperature of 58 °C and a fan speed of 1,800 RPM. Assume GPU temperature stays constant.",
    "At 59 °C the logger skips the temperature record. At 60 °C the change reaches the 2 °C threshold, so it records both die temperatures.",
    "The Go monitor shows current readings alongside process activity. The fan controller runs separately.",
  ],
};

export function Walkthrough({slug}) {
  const [step, setStep] = React.useState(1);
  const steps = walkthroughs[slug];
  if (!steps) return null;
  return <details className="walk">
    <summary>{steps[0]} · step-by-step example</summary>
    <p aria-live="polite">{step} / 3 · {steps[step]}</p>
    <button type="button" onClick={() => setStep(step === 3 ? 1 : step + 1)}>
      {step === 3 ? "Start over" : "Next step →"}
    </button>
  </details>;
}
