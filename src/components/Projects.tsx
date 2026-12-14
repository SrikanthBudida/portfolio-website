"use client";

import { ArrowUpRight, Clock, GitFork, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { GITHUB_USERNAME, projects } from "@/data/profile";
import { fetchRepoStats, type RepoStats } from "@/lib/github";
import { GitHubMark, NamedIcon } from "./Icons";
import { Reveal } from "./Reveal";

const filters = ["All", "PowerShell", "Python"] as const;

export function Projects() {
  const [stats, setStats] = useState<Record<string, RepoStats>>({});
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  useEffect(() => {
    fetchRepoStats(GITHUB_USERNAME).then(setStats);
  }, []);

  const shown = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.stack.includes(filter))),
    [filter],
  );

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 font-mono text-xs transition ${
              filter === f ? "bg-[var(--fg)] text-[var(--bg)]" : "surface text-muted hover:text-[var(--fg)]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => {
          const s = stats[p.repo];
          const url = s?.url ?? `https://github.com/${GITHUB_USERNAME}/${p.repo}`;
          return (
            <Reveal key={p.repo} delay={i * 60}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="surface group relative flex h-full flex-col rounded-xl p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)] hover:shadow-xl hover:shadow-[var(--color-accent)]/10"
              >
                <div className="flex items-start justify-between">
                  <div className="rounded-lg bg-[var(--color-accent)]/12 p-2.5 text-[var(--color-accent-strong)] dark:text-[var(--color-accent)]">
                    <NamedIcon name={p.icon} className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="text-muted h-5 w-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]" />
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-semibold">{p.title}</h3>
                <p className="text-muted mt-1 font-mono text-xs">{p.repo}</p>
                <p className="text-muted mt-4 text-sm leading-relaxed">{p.description}</p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.features.map((f) => (
                    <li key={f} className="border-theme rounded border px-2 py-0.5 text-[11px]">
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="border-theme mt-auto flex items-center justify-between border-t pt-4 text-xs">
                  <span className="font-mono text-[var(--color-accent-strong)] dark:text-[var(--color-accent)]">
                    {p.stack.join(" · ")}
                  </span>
                  {s ? (
                    <span className="text-muted flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5" />
                        {s.stars}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork className="h-3.5 w-3.5" />
                        {s.forks}
                      </span>
                      <span className="hidden items-center gap-1 sm:flex" title="Last push">
                        <Clock className="h-3.5 w-3.5" />
                        {new Date(s.updated).toLocaleDateString(undefined, { month: "short", year: "numeric" })}
                      </span>
                    </span>
                  ) : (
                    <GitHubMark className="text-muted h-4 w-4" />
                  )}
                </div>
              </a>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
