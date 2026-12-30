// Single source of truth for the site and for the "Ask the log" assistant.
// Every number here is checked against git history, GitHub or a public page.
// Keep it that way: the assistant may only repeat what this file says.

export const site = {
  url: "https://bobigunardi.vercel.app",
  repo: "https://github.com/ibobgunardi/shiplog",
  name: "Bobi Gunardi",
  title: "Bobi Gunardi · Full-Stack Engineer (Laravel, React, Go, AI)",
  description:
    "Bobi Gunardi, full-stack engineer in Indonesia: Laravel, React/TypeScript, Go, Docker and AI agents. 15 years, 30 merged open-source PRs. Open to remote roles.",
  photo: "/bobi-gunardi.jpg",
  updated: "2026-12-10",
};

export const person = {
  name: "Bobi Gunardi",
  role: "Full-stack engineer",
  location: "West Java, Indonesia",
  availability: "Open to full-stack, backend and forward-deployed engineering roles · remote or Jakarta",
  email: "gunz.bobz@gmail.com",
  links: {
    github: "https://github.com/ibobgunardi",
    linkedin: "https://www.linkedin.com/in/bobi-gunardi-5bb265107/",
    cv: "/cv/Bobi_Gunardi_CV.pdf",
  },
};

export type Stat = { value: string; label: string; proof: string };

export const stats: Stat[] = [
  { value: "45+", label: "production releases in four weeks", proof: "Client portal v1.4.25 → v1.5.0, 11 Nov – 4 Dec 2026" },
  { value: "60", label: "browser-extension versions shipped", proof: "Client request tool 1.0.60, 3 Dec 2026" },
  { value: "30", label: "merged PRs in 13 open-source projects", proof: "Tailscale, go-git, Laravel Horizon, urfave/cli, mailcow…" },
  { value: "6", label: "production services I deploy and run", proof: "Docker Compose behind Caddy and Traefik" },
];

export type LogLine = { date: string; kind: "release" | "merge" | "ship" | "ops"; text: string };

// Real, dated events. Newest first.
export const deployLog: LogLine[] = [
  { date: "2026-12-04", kind: "release", text: "gorilla-panel v1.5.0 tagged → production" },
  { date: "2026-12-03", kind: "ship", text: "client request tool 1.0.60 shipped" },
  { date: "2026-11-11", kind: "release", text: "gorilla-panel v1.4.25: first of 45+ releases in four weeks" },
  { date: "2026-10-08", kind: "ship", text: "gorilla-radar: Stripe → Tpay, plans paid upfront" },
  { date: "2026-08-20", kind: "merge", text: "go-git/go-git #2178 merged" },
  { date: "2026-07-02", kind: "merge", text: "lugassawan/rimba #290: serialize .gitignore updates" },
  { date: "2026-06-15", kind: "merge", text: "tailscale/tailscale #20022 merged" },
  { date: "2026-06-03", kind: "merge", text: "laravel/horizon #1773 merged" },
];

export type Product = {
  name: string;
  tagline: string;
  role: string;
  stack: string[];
  points: string[];
  link?: { href: string; label: string };
  note?: string;
  accent?: boolean;
};

export const products: Product[] = [
  {
    name: "Client request tool",
    tagline: "Report a change on any website, get an AI quote, pay, done.",
    role: "Built it from a working demo to production · Softgorillas",
    stack: ["Chrome MV3", "Node.js", "Claude API", "ClickUp", "Shopify"],
    points: [
      "Clients describe a change by text or voice; an LLM prices it, with a rule-table fallback when the model is down.",
      "Paid requests land in ClickUp automatically and their status flows back into the extension.",
      "60 versions shipped through the Chrome Web Store.",
    ],
    note: "Company product, private repo.",
    accent: true,
  },
  {
    name: "Human-in-the-loop browser agent",
    tagline: "An AI agent that changes shop settings one approved step at a time.",
    role: "Designed and built · Softgorillas",
    stack: ["Claude API", "JSON schema", "Chrome extension"],
    points: [
      "Allow-listed actions only: fill, select, check, click, done, stop.",
      "Page content is treated as data, never as instructions: a prompt-injection guard.",
      "Never touches payments, shipping, customers, permissions, keys or passwords; stops at login, 2FA or card fields.",
    ],
    link: { href: "#agent", label: "Try the replay" },
    accent: true,
  },
  {
    name: "Client portal",
    tagline: "Chat, meetings, billing and project work for an agency's clients.",
    role: "Feature work and the release train · Softgorillas",
    stack: ["Laravel 12", "React + Inertia", "TypeScript", "Pest", "Vitest"],
    points: [
      "45+ semver-tagged production releases in four weeks, each through PR, CI, staging and a deploy I run.",
      "Real-time chat with threads, mentions, read receipts, presence and in-app meeting calls.",
      "Tpay with BLIK, Fakturownia invoicing, ClickUp two-way sync, Jira webhooks, Google sign-in.",
    ],
    note: "Company product, private repo.",
  },
  {
    name: "Self-hosted speech-to-text",
    tagline: "Client voice notes to text, on our own server.",
    role: "Built and deployed · Softgorillas",
    stack: ["Python", "faster-whisper", "Docker"],
    points: [
      "One authenticated HTTP endpoint; detects Polish or English from the audio.",
      "Replaced the browser's built-in recognition, which often came back empty.",
    ],
    note: "Company product, private repo.",
  },
  {
    name: "ERP suite + MCP server",
    tagline: "Four ERPs for energy, LNG, IoT and manufacturing clients, now readable by AI agents.",
    role: "Backend developer · CodeLabs Indonesia",
    stack: ["Laravel", "PHP", "MySQL", "Node.js", "MCP"],
    points: [
      "Purchasing, inventory and stock cards, COGS, general ledger, P&L, tax invoices, assets.",
      "Built an MCP server that exposes the ERP API as tools for AI agents.",
      "Moved heavy lists to server-side paging; rewrote slow stock-card and valuation queries.",
    ],
    note: "Client systems, private repos.",
  },
  {
    name: "Logistics & fleet platform",
    tagline: "Courier orders, drivers and payouts across two platforms.",
    role: "Backend developer · CodeLabs Indonesia",
    stack: ["Laravel", "QRIS", "Webhooks", "Postman"],
    points: [
      "QRIS payments, partner disbursement with bank-account verification.",
      "Two-way order sync over webhooks, geofenced port-in and port-out.",
      "Driver mobile API: sessions, earnings, payouts, profile.",
    ],
    note: "Client systems, private repos.",
  },
  {
    name: "ai-guardd",
    tagline: "A security agent for Linux servers that explains its alerts.",
    role: "Open source · personal",
    stack: ["Go", "systemd", "iptables", "local LLM"],
    points: [
      "Detects SSH brute force, web scanning and database attacks from system logs.",
      "Explains each alert with an optional local LLM; can ban IPs.",
    ],
    link: { href: "https://github.com/ibobgunardi/ai-guardd", label: "Source on GitHub" },
  },
  {
    name: "WARAS",
    tagline: "Turns messy Indonesian cashier speech into POS-ready transactions.",
    role: "AI prototype · personal",
    stack: ["LLM", "Speech", "TypeScript"],
    points: ["Built for small Indonesian shops (warung) where typing every sale is too slow."],
    link: { href: "https://waras-eta.vercel.app", label: "Open the prototype" },
  },
  {
    name: "payment-workflow-service",
    tagline: "Idempotent payment authorization, done properly.",
    role: "Open source · personal",
    stack: ["Java", "Spring Boot", "Postgres", "Docker"],
    points: ["Idempotency keys, gateway retries, Postgres outbox events, CI on GitHub Actions."],
    link: { href: "https://github.com/ibobgunardi/payment-workflow-service", label: "Source on GitHub" },
  },
];

export type Release = {
  version: string;
  period: string;
  title: string;
  org: string;
  kind: string;
  changes: string[];
};

// Career as release notes. Newest first.
export const changelog: Release[] = [
  {
    version: "v2026.07",
    period: "Jul 2026 – now",
    title: "Full-Stack Developer",
    org: "Softgorillas, Poland",
    kind: "Remote contract",
    changes: [
      "Own the client portal's release train: 45+ tagged production releases in four weeks.",
      "Built a client request tool and its Claude-powered, human-approved browser agent.",
      "Deploy and run six production sites and services: Docker Compose, Caddy, Traefik, GitHub Actions, nightly PostgreSQL backups with tested restores.",
      "Payments and integrations for the Polish market: Tpay with BLIK, Fakturownia, ClickUp, Jira, Shopify.",
    ],
  },
  {
    version: "v2024.01",
    period: "2024 – 2025",
    title: "Freelance .NET Developer",
    org: "Symphony",
    kind: "Remote, freelance",
    changes: ["C# / .NET work for a remote client, alongside CodeLabs."],
  },
  {
    version: "v2019.10",
    period: "Oct 2019 – now",
    title: "Backend Developer",
    org: "CodeLabs Indonesia",
    kind: "South Jakarta",
    changes: [
      "Four ERP products for clients in energy, LNG distribution, IoT and manufacturing.",
      "MCP server that exposes the ERP API to AI agents.",
      "Gateway billing workflow in Node.js with role-based approvals and bank transfer files.",
      "Logistics and fleet: QRIS payments, disbursement, webhook order sync, geofencing, driver API.",
      "Earlier client projects: an EdTech platform, a payment gateway, a productivity SaaS and a tourism booking suite.",
    ],
  },
  {
    version: "v2011.04",
    period: "Apr 2011 – Aug 2018",
    title: "Software Engineer",
    org: "RSS Group (Ratnasari Sehat)",
    kind: "Soreang, West Java",
    changes: [
      "Built and ran the group's healthcare management system: C#, VB.NET and Delphi.NET on SQL Server across several facilities.",
      "Reports in Crystal Reports; mentored junior developers.",
    ],
  },
];

export const skills: { level: string; items: string[] }[] = [
  {
    level: "Daily, in production",
    items: ["PHP 8 / Laravel 5.4 → 13", "MySQL", "REST APIs", "TypeScript", "React + Inertia", "Node.js", "Git", "GitHub Actions", "GitLab"],
  },
  {
    level: "Shipped, working level",
    items: ["Go", "Python", "React Native (Expo)", "Filament", "Livewire", "Redis + Horizon", "Docker Compose", "Caddy", "Traefik", "PostgreSQL", "Java + Spring Boot"],
  },
  {
    level: "AI",
    items: ["Claude API", "Agent guardrails", "MCP servers", "faster-whisper", "Claude Code in a PR → CI → staging → tag flow"],
  },
  {
    level: "Payments & integrations",
    items: ["Tpay (BLIK)", "QRIS", "Fakturownia", "ClickUp", "Jira", "Shopify", "Google OAuth", "Firebase Cloud Messaging"],
  },
  { level: "Earlier career", items: ["C#", ".NET", "VB.NET", "Delphi.NET", "SQL Server", "Crystal Reports"] },
];

export type MergedPR = {
  repo: string;
  number: number;
  title: string;
  url: string;
  mergedAt: string;
};

// Snapshot of merged external PRs (GitHub search, 10 Dec 2026). The page refreshes this daily from GitHub.
export const fallbackPRs: MergedPR[] = [
  ["go-git/go-git", 2178, "Avoid fixed zlib bytes in packfile encoder test", "2026-08-20"],
  ["mahimailabs/envoic", 40, "Add sort option for Python output", "2026-07-06"],
  ["lugassawan/rimba", 293, "[test] Cover presentation helper output", "2026-07-02"],
  ["lugassawan/rimba", 290, "[fix] Serialize gitignore updates", "2026-07-02"],
  ["mahimailabs/envoic", 39, "Document Python artifact scan flags", "2026-07-01"],
  ["mahimailabs/envoic", 37, "Use stale-days value in Python report summary", "2026-07-01"],
  ["mahimailabs/envoic", 41, "Add Python environment health command", "2026-06-30"],
  ["OpenResilienceInitiative/ORISO-Frontend", 69, "Add message composer character counter", "2026-06-25"],
  ["tailscale/tailscale", 20022, "util/def: add def.Bool and def.Duration default parse helpers", "2026-06-15"],
  ["urfave/cli", 2349, "Run Before hooks before shell completion", "2026-06-11"],
  ["urfave/cli", 2350, "Let custom flags use version aliases", "2026-06-11"],
  ["urfave/cli", 2352, "Cover repeated local slice flags", "2026-06-11"],
  ["mailcow/mailcow-dockerized", 7277, "Refresh SOGo view after mailbox activation", "2026-06-11"],
  ["lugassawan/rimba", 292, "[test] Cover git helper failure paths", "2026-06-10"],
  ["lugassawan/rimba", 291, "[fix] Avoid ambiguous bare task resolution", "2026-06-10"],
  ["lugassawan/rimba", 289, "[test] Cover DepsConcurrency", "2026-06-10"],
  ["ferro-labs/ai-gateway", 193, "Respect latency and cost order for streams", "2026-06-09"],
  ["pmady/keda-gpu-scaler", 47, "feat: add HTTP health probes", "2026-06-07"],
  ["urfave/cli", 2355, "Honor env sources on duplicated flags", "2026-06-07"],
  ["kiwifs/kiwifs", 272, "Add recency weighting to search", "2026-06-06"],
  ["kiwifs/kiwifs", 271, "Add scope filter to search APIs", "2026-06-06"],
  ["jonathandeamer/lookit", 35, "Highlight Mail forwarded to field", "2026-06-06"],
  ["jonathandeamer/lookit", 19, "feat(render): highlight standard finger fields", "2026-06-06"],
  ["ferro-labs/ai-gateway", 189, "Precompile streaming content regexes", "2026-06-06"],
  ["lugassawan/rimba", 261, "[fix] Force stable locale for git commands", "2026-06-05"],
  ["lugassawan/rimba", 262, "[fix] Handle same-name worktree rename", "2026-06-05"],
  ["ferro-labs/ai-gateway", 190, "Return copied memory API keys", "2026-06-05"],
  ["kiwifs/kiwifs", 229, "Add WebDAV integration tests", "2026-06-04"],
  ["laravel/maestro", 143, "Read deferred installer hooks from superglobals", "2026-06-03"],
  ["laravel/horizon", 1773, "Fix metric clearing with PhpRedis scan prefix", "2026-06-03"],
].map(([repo, number, title, mergedAt]) => ({
  repo: repo as string,
  number: number as number,
  title: title as string,
  mergedAt: mergedAt as string,
  url: `https://github.com/${repo}/pull/${number}`,
}));

export const suggestedQuestions = [
  "What has Bobi built with AI?",
  "Can he deploy and run servers himself?",
  "Is he a fit for a forward deployed engineer role?",
  "Which payment systems has he integrated?",
  "What has he contributed to open source?",
];
