/* Sources: OfficeQA 2471ed0, Bridge 558dade, Inbox 6ae6a4c.
   LiveLM private comparison: reports/livelm_200_vs_realtimeqa_and_hybrid_writeup.md,
   hybrid table, saved 300-question traces. Costs include retrieval and reader. */
const stories = [
  {
    slug: "officeqa-arena", name: "OfficeQA Arena",
    title: "The math was right. The table was wrong.",
    body: "I spent nine days testing how an agent answers questions about U.S. Treasury Bulletins. Across 12 iterations and roughly 4,400 task evaluations, a simple grep search beat my 11 GB database and a ten-part consensus pipeline.",
    lesson: "I traced 48% of failures to the wrong table, row or column. When the agent found the right evidence and used Python, I saw no arithmetic errors. That gave me reason to improve table selection first.",
    link: "Read the experiments", visual: "OfficeQA · Share of failures",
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
    slug: "bridge", name: "Bridge",
    title: "Who checks the agent’s work?",
    body: "A worker can pass tests in a directory full of changes that never make it into a commit. I designed Bridge so a separate verifier checks the proposed change in a fresh checkout before delivery.",
    lesson: "I published one part you can test yourself. The TLA+ model and randomized Go tests check that a valid lease has one known owner. The full runtime and its catalog of 77 invariants remain private.",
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
  if (slug === "bridge") return <ol>{["Worker edits an isolated checkout", "Bridge snapshots the proposed Git tree", "Verifier reruns checks on a fresh copy", "Delivery requires a passing receipt for that tree"].map(step => <li key={step}>{step}</li>)}</ol>;
  const office = slug === "officeqa-arena";
  const bars = office ? [["Wrong table, row or column",48,"48%"],["Other failures",52,"52%"]]
    : [["Exa Lite alone · 94.0%",100,"$2.1609"],["Flash → Exa Lite · 98.7%",100*0.4575/2.1609,"$0.4575"]];
  return <>{bars.map(([label,width,value]) => <div className="measure" key={label}>{label} <strong>{value}</strong><div><i style={{width:width+"%"}}/></div></div>)}
    <b>{office ? "Best run · 184.5 / 246 points for $1.71" : "78.8% lower estimated cost"}</b></>;
}

export function Stories() {
  return <section id="work" className="ed-section">
    <h2 className="ed-section-rule">Selected work</h2>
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
    "The focused editor receives “Review the lease tests.” The clipboard stays unchanged.",
  ],
  m5tools: [
    "Follow a sensor reading",
    "AppleSMC reports a temperature and fan speed. Example values are 58 °C and 1,800 RPM.",
    "The temperature rises to 61 °C. The logger encodes changes between samples.",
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
