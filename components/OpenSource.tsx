import { getMergedPRs } from "@/lib/github";

export default async function OpenSource() {
  const prs = await getMergedPRs();
  const byRepo = new Map<string, typeof prs>();
  for (const pr of prs) byRepo.set(pr.repo, [...(byRepo.get(pr.repo) ?? []), pr]);
  // Well-known projects first (in this order), then the rest by number of merged PRs.
  const featuredOrder = ["tailscale/tailscale", "laravel/horizon", "go-git/go-git", "urfave/cli", "mailcow/mailcow-dockerized", "laravel/maestro"];
  const featured = new Set(featuredOrder);
  const rank = (repo: string) => (featured.has(repo) ? featuredOrder.indexOf(repo) : featuredOrder.length);
  const repos = [...byRepo.entries()].sort(
    (a, b) => rank(a[0]) - rank(b[0]) || b[1].length - a[1].length || a[0].localeCompare(b[0]),
  );

  return (
    <div>
      <p className="mb-6 font-mono text-sm text-muted">
        <span className="text-accent">{prs.length}</span> merged pull requests · <span className="text-accent">{repos.length}</span> projects ·
        refreshed daily from GitHub
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {repos.map(([repo, items]) => (
          <div key={repo} className={`rounded-xl border p-4 ${featured.has(repo) ? "border-accent/40 bg-accent-dim/20" : "border-line-2 bg-panel"}`}>
            <div className="flex items-baseline justify-between gap-3">
              <a href={`https://github.com/${repo}`} className="font-mono text-sm font-semibold text-text hover:text-accent" target="_blank" rel="noreferrer">
                {repo}
              </a>
              <span className="shrink-0 font-mono text-xs text-faint">{items.length} merged</span>
            </div>
            <ul className="mt-3 space-y-2">
              {items.map((pr) => (
                <li key={pr.url} className="flex gap-3 text-sm">
                  <a href={pr.url} target="_blank" rel="noreferrer" className="shrink-0 font-mono text-xs text-accent hover:underline">
                    #{pr.number}
                  </a>
                  <span className="text-muted">{pr.title}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
