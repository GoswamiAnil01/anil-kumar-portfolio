"use client";

import { useEffect, useState } from "react";
import { PROFILE, PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Reveal } from "./Reveal";

function ProjectPreview({ id }: { id: ProjectItem["id"] }) {
  if (id === "taskflow") {
    return (
      <svg
        viewBox="0 0 360 132"
        className="w-full h-auto"
        role="img"
        aria-label="TaskFlow kanban board and calendar schematic preview"
      >
        <rect x="10" y="10" width="84" height="10" rx="5" fill="currentColor" opacity="0.22" />
        <circle cx="312" cy="15" r="5" fill="var(--accent-cyan)" opacity="0.85" />
        <circle cx="328" cy="15" r="5" fill="var(--accent-amber)" opacity="0.8" />
        <circle cx="344" cy="15" r="5" fill="currentColor" opacity="0.2" />
        <rect x="10" y="34" width="106" height="88" rx="8" fill="currentColor" opacity="0.06" />
        <rect x="18" y="42" width="44" height="6" rx="3" fill="var(--accent-cyan)" opacity="0.8" />
        <rect x="18" y="56" width="90" height="24" rx="5" fill="currentColor" opacity="0.12" />
        <rect x="18" y="86" width="90" height="26" rx="5" fill="currentColor" opacity="0.09" />
        <rect x="127" y="34" width="106" height="88" rx="8" fill="currentColor" opacity="0.06" />
        <rect x="135" y="42" width="52" height="6" rx="3" fill="var(--accent-amber)" opacity="0.85" />
        <rect x="135" y="56" width="90" height="32" rx="5" fill="currentColor" opacity="0.13" />
        <rect x="135" y="94" width="90" height="20" rx="5" fill="currentColor" opacity="0.09" />
        <rect x="244" y="34" width="106" height="88" rx="8" fill="currentColor" opacity="0.06" />
        <rect x="252" y="42" width="48" height="6" rx="3" fill="currentColor" opacity="0.3" />
        <g opacity="0.32">
          <rect x="252" y="58" width="16" height="14" rx="3" fill="currentColor" />
          <rect x="273" y="58" width="16" height="14" rx="3" fill="var(--accent-cyan)" opacity="1" />
          <rect x="294" y="58" width="16" height="14" rx="3" fill="currentColor" />
          <rect x="315" y="58" width="16" height="14" rx="3" fill="currentColor" />
          <rect x="252" y="77" width="16" height="14" rx="3" fill="currentColor" />
          <rect x="273" y="77" width="16" height="14" rx="3" fill="currentColor" />
          <rect x="294" y="77" width="16" height="14" rx="3" fill="var(--accent-amber)" opacity="1" />
          <rect x="315" y="77" width="16" height="14" rx="3" fill="currentColor" />
          <rect x="252" y="96" width="16" height="14" rx="3" fill="currentColor" />
          <rect x="273" y="96" width="16" height="14" rx="3" fill="currentColor" />
          <rect x="294" y="96" width="16" height="14" rx="3" fill="currentColor" />
          <rect x="315" y="96" width="16" height="14" rx="3" fill="currentColor" />
        </g>
      </svg>
    );
  }

  if (id === "saas-admin") {
    return (
      <svg
        viewBox="0 0 360 132"
        className="w-full h-auto"
        role="img"
        aria-label="SaaS Admin Dashboard analytics and billing schematic preview"
      >
        <rect x="10" y="12" width="54" height="108" rx="8" fill="currentColor" opacity="0.06" />
        <rect x="18" y="24" width="38" height="6" rx="3" fill="var(--accent-cyan)" opacity="0.9" />
        <rect x="18" y="40" width="34" height="5" rx="2.5" fill="currentColor" opacity="0.22" />
        <rect x="18" y="54" width="30" height="5" rx="2.5" fill="currentColor" opacity="0.22" />
        <rect x="18" y="68" width="36" height="5" rx="2.5" fill="currentColor" opacity="0.22" />
        <rect x="76" y="12" width="84" height="32" rx="7" fill="currentColor" opacity="0.08" />
        <rect x="171" y="12" width="84" height="32" rx="7" fill="currentColor" opacity="0.08" />
        <rect x="266" y="12" width="84" height="32" rx="7" fill="currentColor" opacity="0.08" />
        <rect x="86" y="24" width="42" height="8" rx="4" fill="var(--accent-cyan)" opacity="0.85" />
        <rect x="181" y="24" width="36" height="8" rx="4" fill="var(--accent-amber)" opacity="0.85" />
        <rect x="276" y="24" width="48" height="8" rx="4" fill="currentColor" opacity="0.32" />
        <rect x="76" y="54" width="274" height="66" rx="8" fill="currentColor" opacity="0.05" />
        <rect x="94" y="88" width="20" height="22" rx="4" fill="currentColor" opacity="0.22" />
        <rect x="128" y="76" width="20" height="34" rx="4" fill="var(--accent-cyan)" opacity="0.65" />
        <rect x="162" y="82" width="20" height="28" rx="4" fill="currentColor" opacity="0.25" />
        <rect x="196" y="66" width="20" height="44" rx="4" fill="var(--accent-cyan)" opacity="0.92" />
        <rect x="230" y="72" width="20" height="38" rx="4" fill="var(--accent-amber)" opacity="0.8" />
        <rect x="264" y="62" width="20" height="48" rx="4" fill="var(--accent-cyan)" opacity="0.88" />
        <rect x="298" y="70" width="20" height="40" rx="4" fill="currentColor" opacity="0.28" />
      </svg>
    );
  }

  if (id === "fullstack-saas") {
    return (
      <svg
        viewBox="0 0 360 132"
        className="w-full h-auto"
        role="img"
        aria-label="Full-Stack Next.js, TypeScript, and Python architecture diagram"
      >
        <rect x="16" y="34" width="90" height="64" rx="10" fill="currentColor" opacity="0.08" stroke="var(--accent-cyan)" strokeOpacity="0.55" strokeWidth="1.2" />
        <text x="61" y="60" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">Next.js</text>
        <text x="61" y="78" textAnchor="middle" fontSize="12" fill="currentColor" opacity="0.7">TS UI</text>
        <line x1="106" y1="66" x2="134" y2="66" stroke="var(--accent-cyan)" strokeWidth="1.6" strokeDasharray="3 3" />
        <rect x="135" y="34" width="90" height="64" rx="10" fill="currentColor" opacity="0.08" stroke="var(--accent-amber)" strokeOpacity="0.55" strokeWidth="1.2" />
        <text x="180" y="60" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">Python</text>
        <text x="180" y="78" textAnchor="middle" fontSize="12" fill="currentColor" opacity="0.7">FastAPI</text>
        <line x1="225" y1="66" x2="253" y2="66" stroke="var(--accent-amber)" strokeWidth="1.6" strokeDasharray="3 3" />
        <rect x="254" y="20" width="90" height="40" rx="9" fill="currentColor" opacity="0.08" />
        <text x="299" y="45" textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor">Postgres</text>
        <rect x="254" y="72" width="90" height="40" rx="9" fill="currentColor" opacity="0.08" />
        <text x="299" y="97" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--accent-cyan)">AI / ML</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 132"
      className="w-full h-auto"
      role="img"
      aria-label="Modern personal portfolio website responsive layout schematic"
    >
      <rect x="16" y="14" width="236" height="104" rx="9" fill="currentColor" opacity="0.06" stroke="currentColor" strokeOpacity="0.16" />
      <circle cx="28" cy="25" r="2.8" fill="currentColor" opacity="0.3" />
      <circle cx="38" cy="25" r="2.8" fill="currentColor" opacity="0.3" />
      <circle cx="48" cy="25" r="2.8" fill="currentColor" opacity="0.3" />
      <rect x="30" y="42" width="110" height="10" rx="5" fill="currentColor" opacity="0.35" />
      <rect x="30" y="58" width="90" height="6" rx="3" fill="currentColor" opacity="0.18" />
      <rect x="30" y="72" width="52" height="16" rx="5" fill="var(--accent-cyan)" opacity="0.88" />
      <circle cx="204" cy="70" r="26" fill="none" stroke="var(--accent-amber)" strokeOpacity="0.7" strokeWidth="1.4" />
      <ellipse cx="204" cy="70" rx="26" ry="10" fill="none" stroke="var(--accent-cyan)" strokeOpacity="0.7" strokeWidth="1.2" />
      <rect x="276" y="20" width="66" height="96" rx="10" fill="currentColor" opacity="0.08" stroke="currentColor" strokeOpacity="0.2" />
      <rect x="296" y="26" width="26" height="3" rx="1.5" fill="currentColor" opacity="0.28" />
      <rect x="286" y="40" width="46" height="24" rx="5" fill="var(--accent-cyan)" opacity="0.25" />
      <rect x="286" y="72" width="46" height="7" rx="3" fill="currentColor" opacity="0.24" />
      <rect x="286" y="85" width="34" height="6" rx="3" fill="currentColor" opacity="0.15" />
      <rect x="286" y="97" width="46" height="11" rx="4" fill="var(--accent-amber)" opacity="0.65" />
    </svg>
  );
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotX = (0.5 - y) * 10;
    const rotY = (x - 0.5) * 12;
    card.classList.add("is-tilting");
    card.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
    card.style.setProperty("--glare-x", `${(x * 100).toFixed(1)}%`);
    card.style.setProperty("--glare-y", `${(y * 100).toFixed(1)}%`);
    card.style.setProperty("--glare-opacity", "1");
  };

  const handleLeave = (e: React.PointerEvent<HTMLElement>) => {
    const card = e.currentTarget;
    card.classList.remove("is-tilting");
    card.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
    card.style.setProperty("--glare-opacity", "0");
  };

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div
            className="text-xs font-medium uppercase tracking-widest"
            style={{ color: "var(--accent-cyan)" }}
          >
            Selected Work
          </div>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Featured projects
          </h2>
        </div>
        <p className="max-w-md text-xs sm:text-sm text-[var(--muted-foreground)]">
          Web apps, SaaS dashboards, and full-stack builds. Select any project to inspect the architecture and stack.
        </p>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 tilt-stage">
        {PROJECTS.map((project) => {
          const accentVar =
            project.accent === "cyan" ? "var(--accent-cyan)" : "var(--accent-amber)";
          return (
            <Reveal key={project.id}>
              <article
                className="tilt-card surface-card h-full cursor-pointer rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5"
                onClick={() => setSelected(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(project);
                  }
                }}
                onPointerMove={handleMove}
                onPointerLeave={handleLeave}
                tabIndex={0}
                role="button"
                aria-label={`Open ${project.title} project case details`}
              >
                <div className="project-preview rounded-2xl p-4 tilt-z1">
                  <ProjectPreview id={project.id} />
                </div>

                <div className="space-y-3 tilt-z2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono uppercase tracking-widest text-[var(--muted-foreground)]">
                      {project.indexLabel}
                    </span>
                    <span style={{ color: accentVar }}>{project.categoryLabel}</span>
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1 text-xs text-[var(--muted-foreground)]">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[var(--border)] px-2.5 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--border)] pt-3.5 text-xs font-medium">
                    <span>View details</span>
                    <span style={{ color: accentVar }} aria-hidden="true">
                      →
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="surface-card w-full max-w-lg rounded-3xl p-6 sm:p-7 space-y-5 relative">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div
                  className="font-mono text-xs uppercase tracking-widest"
                  style={{ color: "var(--accent-cyan)" }}
                >
                  {selected.modalKicker}
                </div>
                <h3
                  id="modal-title"
                  className="mt-1 text-2xl font-semibold tracking-tight"
                >
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--secondary)]"
                aria-label="Close project details"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
              </button>
            </div>

            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              {selected.modalDescription}
            </p>

            <ul className="space-y-2 text-sm text-[var(--foreground)]">
              {selected.highlights.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <span style={{ color: "var(--accent-cyan)" }} aria-hidden="true">
                    •
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-1 text-xs text-[var(--muted-foreground)]">
              {selected.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[var(--border)] px-2.5 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap justify-end gap-2.5 border-t border-[var(--border)] pt-4">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="btn-secondary-lux rounded-xl px-4 py-2 text-xs font-medium"
              >
                Close
              </button>
              {selected.repoUrl && (
                <a
                  href={selected.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-lux rounded-xl px-4 py-2 text-xs font-semibold no-underline"
                >
                  View Code ↗
                </a>
              )}
              <a
                href={PROFILE.catalogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cyan-lux rounded-xl px-4 py-2 text-xs font-semibold no-underline"
              >
                Start similar build ({PROFILE.starterPrice}) →
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
