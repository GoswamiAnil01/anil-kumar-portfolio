"use client";

import { useEffect, useRef, useState } from "react";
import {
  PROFILE,
  SKILL_FILTERS,
  SKILLS,
  type SkillCategory,
} from "@/data/portfolio";
import { Reveal } from "./Reveal";

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const SKILL_POINTS = SKILLS.map((s, i) => {
  const y = 1 - (i / (SKILLS.length - 1)) * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = GOLDEN_ANGLE * i * 1.12;
  return { ...s, x: Math.cos(theta) * r, y: y * 0.9, z: Math.sin(theta) * r };
});

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function SkillsSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [filter, setFilter] = useState<"all" | SkillCategory>("all");
  const filterRef = useRef<"all" | SkillCategory>("all");

  useEffect(() => {
    filterRef.current = filter;
  }, [filter]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 480;
    let height = 350;
    let yaw = 0;
    let pitch = 0.14;
    let velYaw = 0.004;
    let velPitch = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(240, rect.width);
      height = Math.max(240, rect.height);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const isLight = document.documentElement.classList.contains("light");
      const fg = isLight ? "#111827" : "#f4f4f5";
      const cyan = isLight ? "#0e7490" : "#22d3ee";
      const amber = isLight ? "#b4781f" : "#eab354";
      const wire = isLight
        ? "rgba(17, 24, 39, 0.14)"
        : "rgba(244, 244, 245, 0.15)";
      const arcCyan = isLight
        ? "rgba(14, 116, 144, 0.42)"
        : "rgba(34, 211, 238, 0.46)";
      const activeFilter = filterRef.current;

      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const rx = Math.min(width * 0.36, 185);
      const ry = Math.min(height * 0.39, 145);

      if (!reducedMotion && !dragging) {
        yaw += velYaw;
        pitch += velPitch;
        velYaw += (0.0036 - velYaw) * 0.02;
        velPitch *= 0.94;
        pitch = Math.max(-0.65, Math.min(0.65, pitch));
      }

      ctx.strokeStyle = wire;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry * 0.3, 0, 0, Math.PI * 2);
      ctx.stroke();

      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosX = Math.cos(pitch);
      const sinX = Math.sin(pitch);

      const projected = SKILL_POINTS.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const d = 3.2 / (3.2 + z2);
        return { ...p, sx: cx + x1 * rx * d, sy: cy + y2 * ry * d, z: z2, d };
      }).sort((a, b) => b.z - a.z);

      const matches = projected.filter(
        (p) => activeFilter === "all" || p.category === activeFilter
      );
      if (activeFilter !== "all" && matches.length > 1) {
        ctx.strokeStyle = arcCyan;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        matches.forEach((p, i) =>
          i === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy)
        );
        ctx.stroke();
      }

      projected.forEach((p) => {
        const match = activeFilter === "all" || p.category === activeFilter;
        const alpha = Math.max(0.28, Math.min(1, (1.25 - p.z) * 0.56));
        ctx.globalAlpha = match ? alpha : alpha * 0.18;

        const size = Math.max(12, Math.round(13.2 * p.d));
        ctx.font = `${match && p.z < 0.08 ? "600" : "500"} ${size}px system-ui, -apple-system, sans-serif`;
        const tw = ctx.measureText(p.name).width;
        const boxW = tw + 18;
        const boxH = 25;
        const bx = p.sx - boxW / 2;
        const by = p.sy - boxH / 2;

        ctx.fillStyle =
          match && p.z < 0.05
            ? isLight
              ? "rgba(255,255,255,0.94)"
              : "rgba(24,26,30,0.92)"
            : isLight
              ? "rgba(255,255,255,0.74)"
              : "rgba(22,24,28,0.70)";
        ctx.strokeStyle =
          match && activeFilter !== "all"
            ? cyan
            : match && p.z < 0
              ? p.category === "ai"
                ? amber
                : cyan
              : wire;
        ctx.lineWidth = match && activeFilter !== "all" ? 1.4 : 1;

        roundRect(ctx, bx, by, boxW, boxH, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = fg;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p.name, p.sx, p.sy + 0.5);
        ctx.textAlign = "start";
        ctx.globalAlpha = 1;
      });

      rafId = requestAnimationFrame(draw);
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      yaw += dx * 0.008;
      pitch = Math.max(-0.65, Math.min(0.65, pitch + dy * 0.006));
      velYaw = dx * 0.0025;
      velPitch = dy * 0.0018;
    };

    const onUp = () => {
      dragging = false;
    };

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const visibleSkills =
    filter === "all" ? SKILLS : SKILLS.filter((s) => s.category === filter);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-5">
          <div>
            <div
              className="text-xs font-medium uppercase tracking-widest"
              style={{ color: "var(--accent-cyan)" }}
            >
              Skills Matrix
            </div>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Interactive 3D tech stack
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
              Spin the sphere to explore {PROFILE.name}&apos;s full-stack, database, AI/ML, and DevOps stack — or filter by layer to spotlight matching technologies.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter skills by category"
          >
            {SKILL_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                data-active={filter === item.id}
                onClick={() => setFilter(item.id)}
                className="filter-chip rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {visibleSkills.map((s) => (
              <span
                key={s.name}
                className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-xs font-medium text-[var(--foreground)]"
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="surface-card rounded-3xl p-4 sm:p-5">
            <div className="flex items-center justify-between px-2 pb-2 text-xs text-[var(--muted-foreground)]">
              <span className="font-medium text-[var(--foreground)]">
                3D Fibonacci Tech Constellation
              </span>
              <span className="font-mono">Drag to rotate</span>
            </div>
            <div className="relative w-full h-[330px] sm:h-[390px]">
              <canvas
                ref={canvasRef}
                className="interactive-canvas h-full w-full rounded-2xl"
                aria-label="Interactive 3D spinning sphere displaying frontend, backend, database, AI/ML, and DevOps skills"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
