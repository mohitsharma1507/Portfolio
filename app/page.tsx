const nav = [
  { href: "#stack", label: "stack" },
  { href: "#log", label: "log" },
  { href: "#deploys", label: "deploys" },
  { href: "#education", label: "education" },
  { href: "#contact", label: "contact" },
];

const stack = [
  {
    service: "languages",
    status: "online",
    items: ["Python", "JavaScript", "C++", "SQL"],
  },
  {
    service: "frameworks",
    status: "online",
    items: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Django",
      "Socket.IO",
    ],
  },
  {
    service: "data-layer",
    status: "online",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Prisma", "Sequelize"],
  },
  {
    service: "infra",
    status: "learning",
    items: ["Docker", "Kubernetes", "Linux/Unix", "Git", "GitHub", "Postman"],
  },
];

const commits = [
  {
    hash: "a3f9c2e",
    date: "Jul 2025 → Jan 2026",
    role: "MERN Development Intern",
    org: "Xcrino Business Solutions Pvt. Ltd. · Delhi",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Sequelize"],
    diff: [
      "Developed and maintained Fazza, an e-commerce platform — full frontend and backend ownership",
      "Built scalable REST APIs for the Admin Panel, Vendor Dashboard, and Main Website with Node.js and Express.js",
      "Shipped Stripe payment gateway integration for secure online checkout",
      "Designed responsive dashboards and UI components in React.js and Next.js",
      "Optimized application data flow across services using Prisma with PostgreSQL",
    ],
  },
  {
    hash: "7d1b46f",
    date: "Jul 2024 → Nov 2024",
    role: "MERN Development Intern (Teaching Assistant)",
    org: "Jainemo Pvt. Ltd. · Remote",
    tags: ["MERN", "JavaScript", "HTML & CSS"],
    diff: [
      "Assisted students building and debugging MERN stack projects, including Airbnb-clone applications",
      "Resolved frontend, backend, and API issues by pairing with students through live debugging",
      "Guided learners through MERN stack fundamentals and code-quality best practices",
      "Supported project restructuring and bug fixes across cohort projects",
    ],
  },
];

const deployments = [
  {
    name: "Meetify",
    status: "live",
    tagline: "Real-time video conferencing platform",
    stack: ["MERN", "WebRTC", "Socket.IO", "Redis", "Docker", "Kubernetes"],
    date: "Jan 2026 — Mar 2026",
    points: [
      "Multi-user audio/video calls built on WebRTC and Socket.IO",
      "Live chat, emoji reactions, screen sharing, and A/V controls",
      "OTP verification, JWT, and password hashing for auth",
      "Redis-backed caching and session management",
      "Containerized with Docker, deployed to Kubernetes",
    ],
    link: "https://github.com/mohitsharma1507/Meetify",
  },
  {
    name: "Stock Clone",
    status: "archived",
    tagline: "Zerodha-style stock trading platform",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    date: "Sept 2024 — Nov 2024",
    points: [
      "Replicated core trading features: auth, dashboards, data visualization",
      "Responsive React frontend — lifted user interaction ~30%",
      "Node.js REST backend — improved data processing efficiency ~25%",
      "MongoDB for consistent, scalable data storage",
    ],
    link: "https://github.com/mohitsharma1507/StockClone/tree/main/StockArea",
  },
];

function StatusDot({ tone = "signal" }: { tone?: "signal" | "amber" }) {
  return (
    <span className="relative inline-flex h-2 w-2">
      <span
        className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${
          tone === "signal" ? "bg-signal" : "bg-amber"
        }`}
      />
      <span
        className={`relative inline-flex h-2 w-2 rounded-full ${
          tone === "signal" ? "bg-signal" : "bg-amber"
        }`}
      />
    </span>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-base text-ink">
      {/* Nav */}
      <header className="fixed top-0 z-50 w-full border-b border-line/60 bg-base/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-mono text-sm text-ink">
            mohit<span className="text-signal">@</span>sharma
            <span className="text-muted">:~$</span>
          </a>
          <nav className="hidden gap-6 font-mono text-xs uppercase tracking-widest text-muted md:flex">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="transition-colors hover:text-signal"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="mailto:mgsharma1507@gmail.com"
            className="rounded border border-line px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-signal hover:text-signal"
          >
            say hi
          </a>
        </div>
      </header>

      {/* Hero */}
      <section
        id="top"
        className="relative flex min-h-screen flex-col justify-center overflow-hidden border-b border-line/60 bg-dot-grid px-6 pt-24"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-base/0 to-base" />
        <div className="mx-auto grid w-full max-w-5xl gap-10 md:grid-cols-[1.4fr_1fr]">
          <div className="animate-rise">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-signal">
              boot sequence · engineer.init()
            </p>
            <h1 className="text-glow font-mono text-4xl font-semibold leading-tight text-ink sm:text-5xl md:text-6xl">
              Mohit Sharma
            </h1>
            <p className="mt-3 max-w-xl font-sans text-lg text-muted sm:text-xl">
              Software Engineer building reliable, real-time systems on the{" "}
              <span className="text-ink">MERN stack</span> — currently extending
              into{" "}
              <span className="text-ink">
                Python, Django, Linux, and Kubernetes
              </span>{" "}
              for cloud-native backend work.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#deploys"
                className="rounded bg-signal px-5 py-2.5 font-mono text-sm font-semibold text-base transition-transform hover:-translate-y-0.5"
              >
                view deployments →
              </a>
              <a
                href="#contact"
                className="rounded border border-line px-5 py-2.5 font-mono text-sm text-ink transition-colors hover:border-signal hover:text-signal"
              >
                get in touch
              </a>
            </div>
          </div>

          {/* status panel */}
          <div className="animate-rise self-center rounded-lg border border-line bg-surface/80 p-5 font-mono text-xs shadow-2xl shadow-black/40 [animation-delay:150ms]">
            <div className="mb-3 flex items-center justify-between border-b border-line pb-3">
              <span className="text-muted">system_status.log</span>
              <span className="flex items-center gap-2 text-signal">
                <StatusDot /> online
              </span>
            </div>
            <dl className="space-y-2.5">
              <div className="flex justify-between">
                <dt className="text-muted">location</dt>
                <dd>Delhi, IN</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">experience</dt>
                <dd>1 yrs · MERN</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">degree</dt>
                <dd>B.Tech CS · 9.1 CGPA</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">deployments</dt>
                <dd>2 shipped</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">currently_learning</dt>
                <dd className="text-amber">Django · K8s</dd>
              </div>
            </dl>
            <div className="mt-4 border-t border-line pt-3 text-muted">
              <span className="text-signal">$</span> open to internships /
              full-time roles
              <span className="ml-1 inline-block h-3 w-1.5 animate-blink bg-signal align-middle" />
            </div>
          </div>
        </div>
      </section>

      {/* Stack */}
      <section id="stack" className="border-b border-line/60 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionEyebrow label="01 · services" title="Stack" />
          <div className="grid gap-4 sm:grid-cols-2">
            {stack.map((s) => (
              <div
                key={s.service}
                className="rounded-lg border border-line bg-surface/60 p-5 transition-colors hover:border-signal/60"
              >
                <div className="mb-4 flex items-center justify-between font-mono text-xs">
                  <span className="text-ink">{s.service}</span>
                  <span
                    className={`flex items-center gap-2 ${
                      s.status === "online" ? "text-signal" : "text-amber"
                    }`}
                  >
                    <StatusDot
                      tone={s.status === "online" ? "signal" : "amber"}
                    />
                    {s.status}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-line bg-surface2 px-2.5 py-1 font-mono text-xs text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience — commit log */}
      <section id="log" className="border-b border-line/60 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionEyebrow label="02 · history" title="Commit Log" />
          <div className="space-y-6">
            {commits.map((c) => (
              <div
                key={c.hash}
                className="rounded-lg border border-line bg-surface/60 p-6"
              >
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4 font-mono text-xs text-muted">
                  <span>
                    commit <span className="text-amber">{c.hash}</span>
                  </span>
                  <span>{c.date}</span>
                </div>
                <h3 className="font-mono text-lg font-semibold text-ink">
                  {c.role}
                </h3>
                <p className="mt-1 font-mono text-sm text-muted">{c.org}</p>
                <ul className="mt-4 space-y-2 font-sans text-sm text-muted">
                  {c.diff.map((line, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-0.5 font-mono text-signal">+</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-line px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects — deployments */}
      <section id="deploys" className="border-b border-line/60 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionEyebrow label="03 · projects" title="Deployments" />
          <div className="grid gap-6 md:grid-cols-2">
            {deployments.map((d) => (
              <a
                key={d.name}
                href={d.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-lg border border-line bg-surface/60 p-6 transition-colors hover:border-signal/60"
              >
                <div className="mb-2 flex items-center justify-between font-mono text-xs">
                  <span className="flex items-center gap-2 text-signal">
                    <StatusDot
                      tone={d.status === "live" ? "signal" : "amber"}
                    />
                    {d.status}
                  </span>
                  <span className="text-muted">{d.date}</span>
                </div>
                <h3 className="font-mono text-xl font-semibold text-ink group-hover:text-signal">
                  {d.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{d.tagline}</p>
                <ul className="mt-4 flex-1 space-y-2 text-sm text-muted">
                  {d.points.map((p, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-0.5 font-mono text-amber">›</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                  {d.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-line px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="mt-5 font-mono text-xs text-signal">
                  view source →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="border-b border-line/60 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionEyebrow label="04 · foundation" title="Education" />
          <div className="flex flex-col justify-between gap-2 rounded-lg border border-line bg-surface/60 p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-mono text-lg font-semibold text-ink">
                B.Tech, Computer Science
              </h3>
              <p className="mt-1 text-sm text-muted">
                Greater Noida Institute of Technology (GGSIPU), Greater Noida
              </p>
            </div>
            <div className="flex gap-6 font-mono text-sm">
              <div>
                <p className="text-muted">graduated</p>
                <p className="text-ink">2025</p>
              </div>
              <div>
                <p className="text-muted">cgpa</p>
                <p className="text-signal">9.1 / 10</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionEyebrow label="05 · connect" title="Get in touch" />
          <div className="rounded-lg border border-line bg-surface/60 p-8 font-mono text-sm">
            <p className="text-muted">
              <span className="text-signal">$</span> curl -X POST /mohit/contact
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <a
                href="mailto:mgsharma1507@gmail.com"
                className="rounded border border-line px-4 py-3 text-center text-ink transition-colors hover:border-signal hover:text-signal"
              >
                mgsharma1507@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/mohitsharma5170300231"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-line px-4 py-3 text-center text-ink transition-colors hover:border-signal hover:text-signal"
              >
                linkedin.com/in/mohitsharma5170300231
              </a>
              <a
                href="tel:+918287468501"
                className="rounded border border-line px-4 py-3 text-center text-ink transition-colors hover:border-signal hover:text-signal"
              >
                +91-8287468501
              </a>
            </div>
          </div>
          <p className="mt-10 text-center font-mono text-xs text-muted">
            built with Next.js · last deployed {new Date().getFullYear()}
          </p>
        </div>
      </section>
    </main>
  );
}

function SectionEyebrow({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-10 flex items-baseline gap-4">
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal">
        {label}
      </span>
      <div className="h-px flex-1 bg-line" />
      <h2 className="font-mono text-2xl font-semibold text-ink sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}
