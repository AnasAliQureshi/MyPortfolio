import { Star } from "lucide-react";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { profile } from "@/data/profile";
import { getGitHub } from "@/lib/github";

const monthYear = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" });

export async function GitHub() {
  const { publicRepos, memberSince, contributionsLastYear, repos } = await getGitHub();
  const facts = [
    contributionsLastYear !== null && `${contributionsLastYear.toLocaleString("en")} contributions in the last year`,
    publicRepos !== null && `${publicRepos} public repositories`,
    memberSince !== null && `on GitHub since ${memberSince}`,
  ].filter((f): f is string => Boolean(f));

  return (
    <section id="github" aria-labelledby="github-title" className="bg-ink-2 py-24 md:py-32">
      <div className="shell grid gap-x-20 gap-y-12 lg:grid-cols-[5fr_7fr]">
        <div>
          <h2 id="github-title" className="display text-section">
            Code you can read
          </h2>
          <p className="mt-6 max-w-md text-lg text-ash">
            Most of my work belongs to clients and stays in private repositories. These are the parts I can show in full.
          </p>
          {facts.length > 0 && <p className="mt-4 text-ash">{facts.join(", ")}.</p>}
          <p className="mt-6">
            <ExternalLink href={profile.github}>@{profile.githubUser}</ExternalLink>
          </p>
        </div>
        <ul className="border-t border-line">
          {repos.map((r) => (
            <li key={r.fullName} className="border-b border-line">
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block py-6 transition-colors hover:bg-ink-3/60"
              >
                <span className="title text-xl break-words group-hover:underline group-hover:underline-offset-4">
                  {r.displayName}
                </span>
                <span className="mt-1.5 block">{r.description}</span>
                <span className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.95rem] text-ash">
                  <span>{r.language}</span>
                  <span>Updated {monthYear.format(new Date(r.pushedAt))}</span>
                  {r.stars > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <Star aria-hidden className="size-3.5" /> {r.stars}
                      <span className="sr-only"> stars</span>
                    </span>
                  )}
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
