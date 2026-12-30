import { ContactBuilder } from "@/components/ContactBuilder";
import { Hero3DCore } from "@/components/Hero3DCore";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Reveal } from "@/components/Reveal";
import { SkillsSphere } from "@/components/SkillsSphere";
import {
  CAPABILITIES,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  PROFILE,
} from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full">
      <div className="studio-wash" aria-hidden="true" />
      <Navbar />

      <main id="top" className="relative z-10">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs font-medium uppercase tracking-widest text-[var(--muted-foreground)]">
                <span style={{ color: "var(--accent-cyan)" }}>
                  {PROFILE.name}
                </span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.location}</span>
                <span aria-hidden="true">·</span>
                <span style={{ color: "var(--accent-amber)" }}>
                  {PROFILE.availability}
                </span>
              </div>

              <h1 className="text-4xl font-semibold tracking-tight leading-[1.06] sm:text-5xl lg:text-[3.35rem]">
                {PROFILE.headline}
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
                I am{" "}
                <strong className="font-semibold text-[var(--foreground)]">
                  {PROFILE.name}
                </strong>{" "}
                — {PROFILE.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#contact"
                  className="btn-primary-lux inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold no-underline"
                >
                  <span>Start a Project · {PROFILE.hourlyShort}/hr</span>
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
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
                <a
                  href="#starter"
                  className="btn-secondary-lux inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium no-underline"
                >
                  {PROFILE.starterPrice} · 3-Day Web App
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border)] pt-5 text-xs text-[var(--muted-foreground)]">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--foreground)] font-medium hover:underline"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    style={{ color: "var(--accent-cyan)" }}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                  GitHub (Since 2020)
                </a>
                <span className="inline-flex items-center gap-1.5 text-[var(--foreground)] font-medium">
                  <svg
                    className="h-3.5 w-3.5"
                    style={{ color: "var(--accent-amber)" }}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="9 12 11 14 15 10" />
                  </svg>
                  Military Veteran
                </span>
                <span>StackOverflow Linked</span>
                <span>Open to Contract-to-Hire</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Hero3DCore />
            </div>
          </div>
        </section>

        {/* Quick Snapshot Band */}
        <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
            <div className="surface-card rounded-2xl p-5">
              <div className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]">
                Hourly Rate
              </div>
              <div
                className="mt-2 font-mono text-3xl font-semibold tracking-tight tabular-nums"
                style={{ color: "var(--accent-cyan)" }}
              >
                {PROFILE.hourlyShort}
              </div>
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                Per hour · Contract-to-hire ready
              </p>
            </div>
            <div className="surface-card rounded-2xl p-5">
              <div className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]">
                Starter App
              </div>
              <div
                className="mt-2 font-mono text-3xl font-semibold tracking-tight tabular-nums"
                style={{ color: "var(--accent-amber)" }}
              >
                {PROFILE.starterPrice}
              </div>
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                Next.js + Python · 3-day delivery
              </p>
            </div>
            <div className="surface-card rounded-2xl p-5">
              <div className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]">
                Availability
              </div>
              <div className="mt-2 font-mono text-3xl font-semibold tracking-tight tabular-nums">
                30+
              </div>
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                Hours per week · IST timezone
              </p>
            </div>
            <div className="surface-card rounded-2xl p-5">
              <div className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]">
                Education
              </div>
              <div className="mt-2 font-mono text-2xl sm:text-3xl font-semibold tracking-tight">
                2× PG
              </div>
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                MSc(IT) &amp; MCA · LPU
              </p>
            </div>
          </Reveal>
        </section>

        {/* Featured Projects */}
        <ProjectsSection />

        {/* Core Capabilities */}
        <section
          id="capabilities"
          className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8"
        >
          <Reveal>
            <div
              className="text-xs font-medium uppercase tracking-widest"
              style={{ color: "var(--accent-amber)" }}
            >
              Core Narrative
            </div>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              From UI/UX to production AI &amp; cloud
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--muted-foreground)] sm:text-base">
              End-to-end engineering ownership — clean frontend interfaces backed by dependable APIs, automated testing, and scalable infrastructure.
            </p>
          </Reveal>

          <Reveal className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <article
                key={cap.kicker}
                className="surface-card rounded-3xl p-6 sm:p-7 space-y-4"
              >
                <div
                  className="font-mono text-xs uppercase tracking-widest"
                  style={{
                    color:
                      cap.accent === "cyan"
                        ? "var(--accent-cyan)"
                        : "var(--accent-amber)",
                  }}
                >
                  {cap.kicker}
                </div>
                <h3 className="text-xl font-semibold tracking-tight">
                  {cap.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                  {cap.desc}
                </p>
                <div className="border-t border-[var(--border)] pt-3 text-xs text-[var(--foreground)] font-mono">
                  {cap.stack}
                </div>
              </article>
            ))}
          </Reveal>
        </section>

        {/* Interactive 3D Tech Stack */}
        <SkillsSphere />

        {/* Experience & Education */}
        <section
          id="experience"
          className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8"
        >
          <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div
                  className="text-xs font-medium uppercase tracking-widest"
                  style={{ color: "var(--accent-amber)" }}
                >
                  Employment History
                </div>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Engineering experience
                </h2>
              </div>

              <div className="timeline-rail space-y-5 pl-8">
                {EXPERIENCE.map((item) => {
                  const accentVar =
                    item.accent === "cyan"
                      ? "var(--accent-cyan)"
                      : "var(--accent-amber)";
                  return (
                    <article
                      key={item.company}
                      className="relative surface-card rounded-2xl p-6"
                    >
                      <span
                        className="absolute -left-[29px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[var(--background)]"
                        style={{ background: accentVar }}
                        aria-hidden="true"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span
                          className="font-mono uppercase tracking-widest"
                          style={{ color: accentVar }}
                        >
                          {item.period}
                        </span>
                        <span className="text-[var(--muted-foreground)]">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="mt-2 text-xl font-semibold tracking-tight">
                        {item.role}
                      </h3>
                      <div className="text-sm font-medium text-[var(--muted-foreground)]">
                        {item.company}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                        {item.summary}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div>
                <div
                  className="text-xs font-medium uppercase tracking-widest"
                  style={{ color: "var(--accent-cyan)" }}
                >
                  Education &amp; Credentials
                </div>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Academic foundation
                </h2>
              </div>

              <div className="surface-card rounded-2xl p-6 space-y-5">
                {EDUCATION.map((edu, idx) => (
                  <div
                    key={edu.title}
                    className={
                      idx > 0
                        ? "border-t border-[var(--border)] pt-4 space-y-1"
                        : "space-y-1"
                    }
                  >
                    <div
                      className="font-mono text-xs uppercase tracking-widest"
                      style={{
                        color:
                          edu.accent === "cyan"
                            ? "var(--accent-cyan)"
                            : "var(--accent-amber)",
                      }}
                    >
                      {edu.level}
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight">
                      {edu.title}
                    </h3>
                    <p className="text-sm text-[var(--muted-foreground)]">
                      {edu.school}
                    </p>
                  </div>
                ))}
              </div>

              <div className="surface-card rounded-2xl p-6 space-y-4">
                <div className="text-xs font-medium uppercase tracking-widest text-[var(--muted-foreground)]">
                  Languages &amp; Working Style
                </div>
                <div className="space-y-2 text-sm">
                  {LANGUAGES.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex items-center justify-between"
                    >
                      <span className="font-medium">{lang.name}</span>
                      <span className="text-xs text-[var(--muted-foreground)]">
                        {lang.level}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between border-t border-[var(--border)] pt-2.5">
                    <span className="font-medium">Working Style</span>
                    <span
                      className="text-xs"
                      style={{ color: "var(--accent-cyan)" }}
                    >
                      Detail Oriented
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Productized Starter Package */}
        <section
          id="starter"
          className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8"
        >
          <Reveal className="surface-card rounded-3xl p-6 sm:p-9">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8 space-y-3">
                <div
                  className="font-mono text-xs uppercase tracking-widest"
                  style={{ color: "var(--accent-amber)" }}
                >
                  Upwork Project Catalog · Fixed Scope
                </div>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  High-performance Next.js &amp; Python web app
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base">
                  Need a clean, fast production starter or MVP without weeks of scoping? Order directly via Upwork&apos;s fixed-price Project Catalog with rapid{" "}
                  <strong className="font-semibold text-[var(--foreground)]">
                    {PROFILE.starterDelivery}
                  </strong>
                  .
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-xs text-[var(--muted-foreground)]">
                  <span className="rounded-lg border border-[var(--border)] px-2.5 py-1">
                    Next.js Frontend
                  </span>
                  <span className="rounded-lg border border-[var(--border)] px-2.5 py-1">
                    Python Backend API
                  </span>
                  <span className="rounded-lg border border-[var(--border)] px-2.5 py-1">
                    3-Day Delivery
                  </span>
                  <span className="rounded-lg border border-[var(--border)] px-2.5 py-1">
                    Fixed Price Escrow
                  </span>
                </div>
              </div>

              <div className="md:col-span-4 flex flex-col md:items-end justify-between gap-4 border-t md:border-t-0 md:border-l border-[var(--border)] pt-5 md:pt-0 md:pl-7">
                <div className="md:text-right">
                  <div className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]">
                    Starting From
                  </div>
                  <div
                    className="font-mono text-4xl font-semibold tracking-tight tabular-nums"
                    style={{ color: "var(--accent-cyan)" }}
                  >
                    {PROFILE.starterPrice}
                  </div>
                </div>
                <a
                  href={PROFILE.catalogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyan-lux inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold no-underline"
                >
                  <span>View Project Catalog</span>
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
          </Reveal>
        </section>

        {/* Contact Builder */}
        <ContactBuilder />
      </main>

      <footer className="relative z-10 border-t border-[var(--border)] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-xs text-[var(--muted-foreground)] sm:flex-row sm:items-center sm:justify-between">
          <div>
            {PROFILE.name} — Full Stack Developer · Python, React, Next.js &amp; AI/ML.
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--foreground)] hover:underline"
            >
              GitHub
            </a>
            <a
              href={PROFILE.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--foreground)] hover:underline"
            >
              Upwork Profile
            </a>
            <a
              href={PROFILE.catalogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--foreground)] hover:underline"
            >
              $300 Project Catalog
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
