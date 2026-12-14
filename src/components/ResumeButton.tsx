"use client";

import { Download, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Shows a download button only when public/resume.pdf actually exists,
 * otherwise points visitors to LinkedIn. No broken links.
 */
export function ResumeButton() {
  const [available, setAvailable] = useState<boolean | null>(null);
  const href = `${base}${profile.resumePath}`;

  useEffect(() => {
    fetch(href, { method: "HEAD" })
      .then((r) => setAvailable(r.ok && (r.headers.get("content-type") ?? "").includes("pdf")))
      .catch(() => setAvailable(false));
  }, [href]);

  if (available) {
    return (
      <a
        href={href}
        download="Srikanth-Budida-Resume.pdf"
        className="inline-flex items-center gap-2 rounded-lg bg-[var(--fg)] px-5 py-3 text-sm font-medium text-[var(--bg)] transition hover:opacity-90"
      >
        <Download className="h-4 w-4" /> Download resume (PDF)
      </a>
    );
  }

  return (
    <a
      href={profile.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className="surface inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition hover:border-[var(--color-accent)]"
    >
      <FileText className="h-4 w-4" /> Resume available on request via LinkedIn
    </a>
  );
}
