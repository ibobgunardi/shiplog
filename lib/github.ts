import { cacheLife } from "next/cache";
import { fallbackPRs, type MergedPR } from "./profile";

const QUERY = "author:ibobgunardi is:pr is:merged -user:ibobgunardi";

type SearchItem = {
  number: number;
  title: string;
  html_url: string;
  repository_url: string;
  pull_request?: { merged_at: string | null };
};

// Merged pull requests to other people's projects, refreshed daily. Falls back to the snapshot in profile.ts.
export async function getMergedPRs(): Promise<MergedPR[]> {
  "use cache";
  cacheLife("days");

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "shiplog-portfolio",
    };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

    const res = await fetch(
      `https://api.github.com/search/issues?q=${encodeURIComponent(QUERY)}&per_page=100&sort=updated`,
      { headers },
    );
    if (!res.ok) return fallbackPRs;

    const data = (await res.json()) as { items?: SearchItem[] };
    const prs = (data.items ?? [])
      .filter((i) => i.pull_request?.merged_at)
      .map((i) => ({
        repo: i.repository_url.replace("https://api.github.com/repos/", ""),
        number: i.number,
        title: i.title,
        url: i.html_url,
        mergedAt: (i.pull_request?.merged_at ?? "").slice(0, 10),
      }))
      .sort((a, b) => b.mergedAt.localeCompare(a.mergedAt));

    return prs.length >= fallbackPRs.length ? prs : fallbackPRs;
  } catch {
    return fallbackPRs;
  }
}
