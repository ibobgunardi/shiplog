import ActivityBars from "@/components/ActivityBars";
import { getGitLabActivity } from "@/lib/gitlab";

// Hide the chart until the public calendar shows real daily work (private contributions must be switched on in GitLab).
const MIN_TOTAL = 50;

export default async function GitLabActivity() {
  const activity = await getGitLabActivity();
  if (!activity || activity.total < MIN_TOTAL) return null;

  return (
    <div className="mt-10 rounded-xl border border-line-2 bg-panel p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-faint">day-to-day · GitLab, last 12 months</h3>
        <a href={activity.profile} target="_blank" rel="noreferrer" className="font-mono text-xs text-muted hover:text-accent">
          gitlab.com/gunz.bobz →
        </a>
      </div>
      <p className="mt-2 font-mono text-sm text-muted">
        <span className="text-accent">{activity.total.toLocaleString("en-US")}</span> contributions · <span className="text-accent">{activity.activeDays}</span> active days ·
        private company repos, so counts only · refreshed daily
      </p>
      <div className="mt-5">
        <ActivityBars weeks={activity.weeks} />
      </div>
    </div>
  );
}
