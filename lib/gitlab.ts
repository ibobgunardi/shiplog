import { cacheLife } from "next/cache";

const USER = "gunz.bobz";

export type ActivityWeek = { start: string; days: number[]; total: number };

export type GitLabActivity = { weeks: ActivityWeek[]; total: number; activeDays: number; profile: string };

const iso = (d: Date) => d.toISOString().slice(0, 10);

// Daily contribution counts from the public GitLab calendar (private projects count, names stay hidden), grouped into the last 52 weeks.
export async function getGitLabActivity(): Promise<GitLabActivity | null> {
  "use cache";
  cacheLife("days");

  try {
    const res = await fetch(`https://gitlab.com/users/${USER}/calendar.json`, { headers: { "User-Agent": "shiplog-portfolio" } });
    if (!res.ok) return null;
    const counts = (await res.json()) as Record<string, number>;

    // Weeks start on Monday; the last one is the current week.
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setUTCDate(start.getUTCDate() - ((start.getUTCDay() + 6) % 7) - 51 * 7);

    const weeks: ActivityWeek[] = [];
    for (let w = 0; w < 52; w++) {
      const days: number[] = [];
      for (let d = 0; d < 7; d++) {
        const day = new Date(start);
        day.setUTCDate(start.getUTCDate() + w * 7 + d);
        days.push(day > today ? 0 : (counts[iso(day)] ?? 0));
      }
      const first = new Date(start);
      first.setUTCDate(start.getUTCDate() + w * 7);
      weeks.push({ start: iso(first), days, total: days.reduce((a, b) => a + b, 0) });
    }

    const all = weeks.flatMap((w) => w.days);
    return {
      weeks,
      total: all.reduce((a, b) => a + b, 0),
      activeDays: all.filter((n) => n > 0).length,
      profile: `https://gitlab.com/${USER}`,
    };
  } catch {
    return null;
  }
}
