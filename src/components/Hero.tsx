import { ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { LinkedInMark } from "./Icons";
import { Reveal } from "./Reveal";
import { Tenure } from "./Tenure";

const terminalLines: { t: string; c?: string }[] = [
  { t: "PS> Invoke-EndpointHealthReport -Demo", c: "cmd" },
  { t: "  Device          Compliant  BitLocker  Updates  Score" },
  { t: "  DEMO-LT-0142    True       On         Current  96", c: "ok" },
  { t: "  DEMO-LT-0177    True       On         Pending  81", c: "warn" },
  { t: "  DEMO-MB-0031    True       FileVault  Current  94", c: "ok" },
  { t: "" },
  { t: "$ wazuh-dash ingest alerts.json", c: "cmd" },
  { t: "  1,284 alerts → 212 unique · 37 CVEs · 4 incidents", c: "accent" },
];

const colour: Record<string, string> = {
  cmd: "text-[var(--fg)]",
  ok: "text-[var(--color-signal)]",
  warn: "text-[var(--color-warn)]",
  accent: "text-[var(--color-accent)]",
};

export function Hero() {
  return (
    <section id="top" className="bg-grid relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[var(--color-accent)] opacity-[0.10] blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <div className="surface inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs">
            <span className="live-dot h-2 w-2 rounded-full bg-[var(--color-signal)]" />
            {profile.role} @ {profile.company} · <Tenure start={profile.startDate} />
          </div>
          <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl leading-[1.05] font-semibold tracking-tight sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 font-[family-name:var(--font-display)] text-xl text-[var(--color-accent-strong)] sm:text-2xl dark:text-[var(--color-accent)]">
            Endpoint Management &amp; Security Automation
          </p>
          <p className="text-muted mt-6 max-w-xl text-base leading-relaxed sm:text-lg">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--fg)] px-5 py-3 text-sm font-medium text-[var(--bg)] transition hover:opacity-90"
            >
              View projects <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="surface inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition hover:border-[#0A66C2]"
            >
              <LinkedInMark className="h-4 w-4 text-[#0A66C2]" /> Connect on LinkedIn
            </a>
          </div>
          <p className="text-muted mt-6 inline-flex items-center gap-1.5 text-xs">
            <MapPin className="h-3.5 w-3.5" /> Windows · macOS · Microsoft 365 · Wazuh
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="surface overflow-hidden rounded-xl shadow-2xl shadow-black/10 dark:shadow-black/50">
            <div className="border-theme flex items-center gap-2 border-b px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="text-muted ml-3 font-mono text-xs">endpoint-ops — demo data</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-6">
              {terminalLines.map((l, i) => (
                <div key={i} className={l.c ? colour[l.c] : "text-muted"}>
                  {l.t || " "}
                </div>
              ))}
              <div className="caret text-[var(--fg)]">PS&gt; </div>
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
