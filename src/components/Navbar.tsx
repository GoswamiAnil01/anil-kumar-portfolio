"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#skills", label: "Tech Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#starter", label: "$300 Package" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const sync = () =>
      setIsLight(document.documentElement.classList.contains("light"));
    sync();
    window.addEventListener("themechange", sync);
    return () => window.removeEventListener("themechange", sync);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextLight = !root.classList.contains("light");
    root.classList.toggle("light", nextLight);
    try {
      localStorage.setItem("ak-theme", nextLight ? "light" : "dark");
    } catch {
      // ignore storage errors in restricted browsing contexts
    }
    setIsLight(nextLight);
    window.dispatchEvent(new Event("themechange"));
  };

  return (
    <header className="glass-nav sticky top-0 z-40 w-full">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[var(--foreground)] no-underline shrink-0"
          aria-label={`${PROFILE.name} Home`}
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] font-mono text-xs font-bold tracking-wider"
            style={{ color: "var(--accent-cyan)" }}
          >
            {PROFILE.initials}
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">
              {PROFILE.name}
            </div>
            <div className="text-xs text-[var(--muted-foreground)] hidden sm:block">
              {PROFILE.shortRole}
            </div>
          </div>
        </a>

        <nav
          className="hidden md:flex items-center gap-7 text-xs font-medium uppercase tracking-widest text-[var(--muted-foreground)]"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[var(--foreground)] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--secondary)] transition-colors"
          >
            {isLight ? (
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
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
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
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>

          <a
            href={PROFILE.upworkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cyan-lux inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold no-underline"
          >
            <span>Hire · {PROFILE.hourlyShort}/hr</span>
            <svg
              className="h-3.5 w-3.5"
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

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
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
            ) : (
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[var(--border)] px-4 py-3">
          <div className="flex flex-col gap-1 text-sm font-medium">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-[var(--foreground)] hover:bg-[var(--secondary)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-[var(--foreground)] hover:bg-[var(--secondary)]"
            >
              Contact / Contract-to-Hire
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
