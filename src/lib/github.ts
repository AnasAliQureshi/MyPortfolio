import "server-only";
import { profile } from "@/data/profile";
import { selectedRepos, type RepoSnapshot } from "@/data/github";

const DAY = 60 * 60 * 24;

export interface RepoView extends RepoSnapshot {
  url: string;
  stars: number;
}

export interface GitHubView {
  publicRepos: number | null;
  memberSince: number | null;
  /** Needs GITHUB_TOKEN, because GitHub only exposes contribution totals to signed-in callers. */
  contributionsLastYear: number | null;
  repos: RepoView[];
}

const contributionsQuery = `query($login: String!) {
  user(login: $login) { contributionsCollection { contributionCalendar { totalContributions } } }
}`;

async function api<T = Record<string, unknown>>(path: string, body?: object): Promise<T | null> {
  try {
    const res = await fetch(`https://api.github.com/${path}`, {
      ...(body && { method: "POST", body: JSON.stringify(body) }),
      headers: {
        Accept: "application/vnd.github+json",
        ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
      },
      next: { revalidate: DAY },
      signal: AbortSignal.timeout(5000),
    });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

const num = (v: unknown) => (typeof v === "number" ? v : null);
const str = (v: unknown) => (typeof v === "string" ? v : null);

interface ContributionsResponse {
  data?: {
    user?: { contributionsCollection: { contributionCalendar: { totalContributions: number } } } | null;
  };
}

async function contributionsLastYear() {
  if (!process.env.GITHUB_TOKEN) return null;
  const res = await api<ContributionsResponse>("graphql", {
    query: contributionsQuery,
    variables: { login: profile.githubUser },
  });
  return res?.data?.user?.contributionsCollection.contributionCalendar.totalContributions ?? null;
}

/** Live figures where GitHub answers, the checked-in snapshot where it doesn't. */
export async function getGitHub(): Promise<GitHubView> {
  const [contributions, user, ...repos] = await Promise.all([
    contributionsLastYear(),
    api(`users/${profile.githubUser}`),
    ...selectedRepos.map((r) => api(`repos/${r.fullName}`)),
  ]);
  const created = str(user?.created_at);

  return {
    publicRepos: num(user?.public_repos),
    memberSince: created ? new Date(created).getUTCFullYear() : null,
    contributionsLastYear: contributions,
    repos: selectedRepos.map((snapshot, i) => ({
      ...snapshot,
      url: `https://github.com/${snapshot.fullName}`,
      stars: num(repos[i]?.stargazers_count) ?? 0,
      pushedAt: str(repos[i]?.pushed_at)?.slice(0, 10) ?? snapshot.pushedAt,
    })),
  };
}
