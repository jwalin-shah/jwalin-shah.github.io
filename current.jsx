// Public project links point to the original demos. The Gemma 4 Good example
// describes the design of the Inbox prototype, not a hosted service.
export const experiments = [
  {
    slug: "gemma-inbox", title: "Gemma 4 Good", category: "systems",
    kicker: "Kaggle hackathon · Inbox prototype",
    problem: "Which restaurant did a friend text me about, and am I free to go on Friday?",
    works: "I built connectors for messages, photos and calendar events. The idea was to let Gemma match a restaurant mention with a menu photo and check the evening’s schedule on my Mac.",
    stack: ["Gemma 4", "Python", "MCP"], isPrivate: true,
  },
  {
    slug: "gemmabot", title: "GemmaBot", category: "systems",
    kicker: "Gemma 4 / Cerebras hackathon · Robot simulation",
    problem: "Would a vision model move a robot arm the way a human operator would?",
    works: "I connected Gemma 4 to a simulated Panda arm and built a replay viewer to compare proposed moves with recorded human demonstrations, frame by frame.",
    stack: ["Gemma 4", "LeRobot", "robosuite"], repo: "jwalin-shah/gemmabot",
  },
  {
    slug: "trueconsent", title: "TrueConsent", category: "evaluation",
    kicker: "HackerSquad YC Agent Hack Day · Prototype",
    problem: "How can patients catch wrongful medical bill denials buried in opaque CPT and ICD-10 codes?",
    works: "I built deterministic CMS code lookups and rule checks for duplicate billing, unbundling, and math errors before drafting an appeal.",
    stack: ["TypeScript", "CMS Rules", "Deterministic Audit"], repo: "Advittt/TrueConsent",
  },
  {
    slug: "proof-of-action", title: "Proof-of-Action", category: "governance",
    kicker: "Ship to Prod 2026 · Hackathon",
    problem: "How can a personal agent act on private context while publishing a verifiable record that leaks nothing sensitive?",
    works: "I separated private reasoning from a public audit log using Redis ACLs, Postgres row-level security, and typed boundary projections.",
    stack: ["Python", "Redis ACL", "Postgres RLS"], repo: "jwalin-shah/proof-of-action",
  },
  {
    slug: "squat-coach", title: "Squat Coach", category: "systems",
    kicker: "Standalone prototype · On-device coaching",
    problem: "Which parts of coaching need a language model?",
    works: "I split the job between pose tracking, rules that identify the phase of a squat and a local Gemma model for feedback. The design keeps video processing on the device.",
    stack: ["MediaPipe", "Gemma", "MLX"], repo: "jwalin-shah/squat-coach",
  },
  {
    slug: "agihouse", title: "AGI House", category: "systems",
    kicker: "Hackathon · Archived glasses prototype",
    problem: "How can smart glasses surface a follow-up without acting on a misheard request?",
    works: "I built a pipeline that detects speech locally, uses cloud transcription and sends proposed actions to the Even Realities G2 display for review.",
    stack: ["Audio", "SSE"], repo: "jwalin-shah/agihouse",
  },
  {
    slug: "robo-replan", title: "RoboReplan", category: "evaluation",
    kicker: "OpenEnv hackathon · Earlier prototype",
    problem: "What should a robot do when an object ends up somewhere unexpected?",
    works: "I built a tabletop environment where a planner gets the result of each action and can revise the next step as the scene changes.",
    stack: ["OpenEnv", "Robotics"], repo: "jwalin-shah/robo-replan",
  },
];

export function CurrentWork() {
  return <section className="ed-section" id="building">
    <h2 className="ed-section-rule">What I’m working on now</h2>
    <div className="building-grid">
      <article>
        <h3>LifeOps</h3>
        <p>I’m building a way to delegate a task and check the result later. Take a code change. I want to see exactly what I approved, which worker took it and whether the proposed commit passed a separate check.</p>
        <p>I’m connecting the approval record in <a href="#story-homebase">HomeBase</a> with the independent checks in <a href="#story-bridge">Bridge</a>. The tricky case is a timeout after work starts. Can the system recover without running the same task twice?</p>
      </article>
      <article>
        <h3>ChatGPT apps and plugins</h3>
        <p><a href="#project-linktrail">LinkTrail</a> (built for the ChatGPT Hackathon) lets me follow a paper’s references and bring a selected passage into ChatGPT. In my demo, I compare how two robotics teams judge a successful run.</p>
        <p><a href="#project-learning-os">Learning OS</a> turns a question into a coding drill and runs the answer in a sandbox. My <a href="#project-livelm">LiveLM plugin</a> lets me look up a news story, follow its timeline and ask what changed.</p>
      </article>
    </div>
    <h3 id="experiments">Gemma and hackathons</h3>
    <nav className="experiment-list" aria-label="Explore prototypes">
      {experiments.map(p => <a key={p.slug} href={"#project-"+p.slug}><strong>{p.title}</strong><span>{p.problem}</span><span aria-hidden="true">↓</span></a>)}
      <a href="#project-worldloop"><strong>WorldLoop</strong><span>At CoreWeave Hacks I turned successful agent runs into repeatable workflows.</span><span aria-hidden="true">↓</span></a>
    </nav>
  </section>;
}
