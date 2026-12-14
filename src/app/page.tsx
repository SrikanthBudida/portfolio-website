import { Award, Briefcase, CircleCheck, ExternalLink, Sparkles } from "lucide-react";
import { Hero } from "@/components/Hero";
import { GitHubMark, LinkedInMark, NamedIcon } from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { ResumeButton } from "@/components/ResumeButton";
import { Reveal, Section } from "@/components/Reveal";
import { Tenure } from "@/components/Tenure";
import { about, achievements, certifications, experience, profile, skillGroups } from "@/data/profile";

const startLabel = new Date(experience.start).toLocaleDateString("en-US", { month: "long", year: "numeric" });

export default function Home() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60]">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />

        <Section id="about" eyebrow="01 · About" title="Keeping endpoints managed, compliant and secure.">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <Reveal className="space-y-5 text-base leading-relaxed sm:text-lg">
              {about.map((p, i) => (
                <p key={i} className={i === 0 ? "" : "text-muted"}>
                  {p}
                </p>
              ))}
            </Reveal>
            <Reveal delay={120}>
              <dl className="surface grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-[var(--border)]">
                {[
                  ["Platforms", "Windows · macOS"],
                  ["Core", "Intune · M365"],
                  ["SecOps", "Wazuh · Defender"],
                  ["Automation", "PowerShell · Power Automate"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-[var(--surface)] p-5">
                    <dt className="text-muted font-mono text-[11px] tracking-widest uppercase">{k}</dt>
                    <dd className="mt-2 text-sm font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Section>

        <Section id="skills" eyebrow="02 · Skills" title="Technical skills">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={i * 60}>
                <div className="surface h-full rounded-xl p-6 transition hover:border-[var(--color-accent)]">
                  <div className="flex items-center gap-3">
                    <NamedIcon name={g.icon} className="h-5 w-5 text-[var(--color-accent-strong)] dark:text-[var(--color-accent)]" />
                    <h3 className="font-[family-name:var(--font-display)] font-semibold">{g.title}</h3>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {g.skills.map((s) => (
                      <li key={s} className="rounded-md bg-[var(--bg)] px-2.5 py-1 text-xs">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="experience" eyebrow="03 · Experience" title="Professional experience">
          <Reveal>
            <article className="surface relative rounded-xl p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-[var(--color-accent)]/12 p-3 text-[var(--color-accent-strong)] dark:text-[var(--color-accent)]">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold">{experience.role}</h3>
                    <p className="text-muted">{experience.company}</p>
                  </div>
                </div>
                <p className="font-mono text-xs">
                  {startLabel} – Present · <Tenure start={experience.start} />
                </p>
              </div>
              <ul className="mt-8 grid gap-x-8 gap-y-3 md:grid-cols-2">
                {experience.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-signal)]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </Section>

        <Section id="projects" eyebrow="04 · Projects" title="Open-source projects">
          <Reveal>
            <p className="text-muted -mt-4 mb-8 max-w-2xl">
              Self-hosted, tested and documented. Every project runs on dummy data with no cloud dependency, so you can clone
              it and have it running in minutes.
            </p>
          </Reveal>
          <Projects />
        </Section>

        {certifications.length > 0 && (
          <Section id="certifications" eyebrow="05 · Certifications" title="Verified certifications">
            <div className="grid gap-5 sm:grid-cols-2">
              {certifications.map((c) => (
                <Reveal key={c.name}>
                  <a
                    href={c.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface flex items-center gap-4 rounded-xl p-5 transition hover:border-[var(--color-accent)]"
                  >
                    <Award className="h-6 w-6 text-[var(--color-warn)]" />
                    <div className="flex-1">
                      <p className="font-medium">{c.name}</p>
                      <p className="text-muted text-sm">
                        {c.issuer} · {c.date}
                      </p>
                    </div>
                    <ExternalLink className="text-muted h-4 w-4" />
                  </a>
                </Reveal>
              ))}
            </div>
          </Section>
        )}

        <Section id="achievements" eyebrow="Highlights" title="Technical contributions">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((a, i) => (
              <Reveal key={a.title} delay={i * 60}>
                <div className="surface h-full rounded-xl p-6">
                  <Sparkles className="h-5 w-5 text-[var(--color-warn)]" />
                  <h3 className="mt-4 font-[family-name:var(--font-display)] font-semibold">{a.title}</h3>
                  <p className="text-muted mt-2 text-sm leading-relaxed">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="contact" eyebrow="Contact" title="Let's talk endpoint security and automation.">
          <Reveal>
            <div className="surface bg-grid rounded-2xl p-8 sm:p-12">
              <p className="text-muted max-w-2xl text-lg">
                I&apos;m open to conversations about Endpoint Management, Microsoft 365 security and IT automation roles. The
                best way to reach me is LinkedIn.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0A66C2] px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
                >
                  <LinkedInMark className="h-4 w-4" /> Message me on LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition hover:border-[var(--color-accent)]"
                >
                  <GitHubMark className="h-4 w-4" /> GitHub
                </a>
                <ResumeButton />
              </div>
            </div>
          </Reveal>
        </Section>
      </main>

      <footer className="border-theme border-t">
        <div className="text-muted mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-xs sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono">Next.js · TypeScript · Tailwind CSS</p>
        </div>
      </footer>
    </>
  );
}
