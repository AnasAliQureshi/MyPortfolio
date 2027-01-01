import { Star } from "lucide-react";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";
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
    <Section
      id="github"
      title="Code you can read"
      intro={
        <p>
          Most of my work belongs to clients and stays private. These are the parts I can show in full.
          {facts.length > 0 && ` ${facts.join(", ")}.`}{" "}
          <ExternalLink href={profile.github} className="text-plaster">
            @{profile.githubUser}
          </ExternalLink>
        </p>
      }
    >
      <ul className="grid gap-5 md:grid-cols-3">
        {repos.map((r) => (
          <li key={r.fullName} className="panel flex flex-col">
            <h3 className="title text-xl break-words">
              <ExternalLink href={r.url}>{r.displayName}</ExternalLink>
            </h3>
            <p className="mt-3 mb-5">{r.description}</p>
            <p className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line pt-4 text-[0.95rem] text-ash">
              <span>{r.language}</span>
              <span>Updated {monthYear.format(new Date(r.pushedAt))}</span>
              {r.stars > 0 && (
                <span className="inline-flex items-center gap-1">
                  <Star aria-hidden className="size-3.5" /> {r.stars}
                  <span className="sr-only"> stars</span>
                </span>
              )}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
