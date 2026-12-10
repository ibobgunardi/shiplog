const release = [
  { k: "branch", v: "bobi/<topic> off main" },
  { k: "pull request", v: "into staging" },
  { k: "CI", v: "Pest · Vitest · Pint" },
  { k: "staging", v: "deployed and checked" },
  { k: "release PR", v: "staging → main" },
  { k: "tag", v: "semver vX.Y.Z" },
  { k: "deploy", v: "script refuses an untagged release" },
];

const ops = [
  { k: "Docker Compose", v: "one project per product" },
  { k: "Caddy / Traefik", v: "TLS and routing" },
  { k: "GitHub Actions", v: "merge = deploy for the CMS" },
  { k: "nightly backups", v: "PostgreSQL dumps, 30 days" },
  { k: "restore tests", v: "into a throwaway database" },
  { k: "off-site copies", v: "to a second server" },
];

function Chain({ items, tone }: { items: { k: string; v: string }[]; tone: "accent" | "sky" }) {
  const dot = tone === "accent" ? "bg-accent" : "bg-sky";
  const line = tone === "accent" ? "from-accent/60" : "from-sky/60";
  return (
    <ol className="relative grid gap-3 sm:grid-cols-2 lg:flex lg:gap-0">
      {items.map((it, i) => (
        <li key={it.k} className="relative flex-1 lg:pr-3">
          <div className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dot}`} />
            {i < items.length - 1 && <span className={`hidden h-px flex-1 bg-gradient-to-r ${line} to-transparent lg:block`} aria-hidden />}
          </div>
          <div className="mt-2 font-mono text-[11px] uppercase tracking-widest text-faint">
            {String(i + 1).padStart(2, "0")} · {it.k}
          </div>
          <div className="mt-0.5 text-sm text-text">{it.v}</div>
        </li>
      ))}
    </ol>
  );
}

export default function Pipeline() {
  return (
    <div className="space-y-8 rounded-xl border border-line-2 bg-panel p-5 sm:p-7">
      <div>
        <div className="mb-4 font-mono text-xs text-accent">release flow · client portal, 45+ releases in four weeks</div>
        <Chain items={release} tone="accent" />
      </div>
      <div className="border-t border-line pt-7">
        <div className="mb-4 font-mono text-xs text-sky">operations · six production sites and services</div>
        <Chain items={ops} tone="sky" />
      </div>
    </div>
  );
}
