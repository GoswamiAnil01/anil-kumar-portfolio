"use client";

import { useState } from "react";
import { ENGAGEMENT_OPTIONS, PROFILE } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function ContactBuilder() {
  const [selected, setSelected] = useState(ENGAGEMENT_OPTIONS[0].value);
  const [goal, setGoal] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const trimmed = goal.trim();
  const message = `Hi Anil, I reviewed your portfolio and would like to discuss ${selected}${
    trimmed ? ` — specifically: ${trimmed}` : ""
  }. Are you available this week to go over scope and timeline?`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Select text to copy");
    }
    setTimeout(() => setCopyStatus(""), 2400);
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 pt-10 pb-20 sm:px-6 lg:px-8"
    >
      <Reveal className="surface-card rounded-3xl p-6 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-4">
            <div
              className="text-xs font-medium uppercase tracking-widest"
              style={{ color: "var(--accent-cyan)" }}
            >
              Contact &amp; Hiring
            </div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s build your next web app.
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base">
              Available{" "}
              <strong className="font-semibold text-[var(--foreground)]">
                {PROFILE.availability}
              </strong>{" "}
              for freelance sprints, fixed-scope builds, and contract-to-hire roles. Draft a quick invite message below and copy it in one tap.
            </p>

            <div className="space-y-2.5 border-t border-[var(--border)] pt-5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[var(--muted-foreground)]">Hourly rate</span>
                <span className="font-mono font-semibold tabular-nums">
                  {PROFILE.hourlyRate}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--muted-foreground)]">
                  Starter package
                </span>
                <span className="font-mono font-semibold tabular-nums">
                  {PROFILE.starterPrice} · 3 days
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--muted-foreground)]">
                  Engagement type
                </span>
                <span className="font-medium">Freelance / Contract-to-Hire</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="text-xs uppercase tracking-widest text-[var(--muted-foreground)] mb-2.5">
                Choose engagement type
              </div>
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Choose engagement scope"
              >
                {ENGAGEMENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    data-active={selected === opt.value}
                    onClick={() => setSelected(opt.value)}
                    className="filter-chip rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs font-medium"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="brief-goal"
                className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]"
              >
                Brief description (optional)
              </label>
              <input
                id="brief-goal"
                type="text"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g., SaaS dashboard with FastAPI backend, auth, billing, and OpenAI search..."
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--placeholder)] focus:outline-none focus:border-[var(--accent-cyan)]"
              />
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)]">
                <span>Ready-to-send Upwork message</span>
                <span
                  className="font-mono"
                  style={{ color: "var(--accent-cyan)" }}
                >
                  {copyStatus}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--foreground)]">
                {message}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="btn-secondary-lux inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy Message
              </button>
              <a
                href={PROFILE.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-lux inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold no-underline"
              >
                <span>Open {PROFILE.name}&apos;s Upwork Profile</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
