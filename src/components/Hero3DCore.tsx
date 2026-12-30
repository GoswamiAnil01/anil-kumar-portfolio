"use client";

import { useEffect, useRef, useState } from "react";
import { ARCH_LAYERS, PROFILE } from "@/data/portfolio";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const LATTICE: Vec3[] = Array.from({ length: 96 }, (_, i) => {
  const y = 1 - (i / 95) * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = GOLDEN_ANGLE * i;
  return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
});

const RINGS = [
  { tiltX: 0.45, radius: 1.24, speed: 0.85, accent: "cyan" as const },
  { tiltX: -0.62, radius: 1.36, speed: -0.62, accent: "amber" as const },
];

function rot3D(p: Vec3, ry: number, rx: number): Vec3 {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  return {
    x: x1,
    y: p.y * cosX - z1 * sinX,
    z: p.y * sinX + z1 * cosX,
  };
}

function proj(p: Vec3, scale: number, fov: number, cx: number, cy: number) {
  const d = fov / (fov + p.z);
  return { sx: cx + p.x * scale * d, sy: cy + p.y * scale * d, d, z: p.z };
}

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

export function Hero3DCore() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const targetRef = useRef<{ yaw: number; pitch: number } | null>(null);

  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 400;
    let height = 400;
    let yaw = 0.45;
    let pitch = 0.24;
    let velYaw = 0.0042;
    let velPitch = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let tClock = 0;
    let rafId = 0;
    let projNodes: Array<{
      idx: number;
      sx: number;
      sy: number;
      d: number;
      z: number;
      label: string;
      accent: "cyan" | "amber";
    }> = [];

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(220, rect.width);
      height = Math.max(220, rect.height);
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
      const arcAmber = isLight
        ? "rgba(180, 120, 31, 0.44)"
        : "rgba(234, 179, 84, 0.46)";

      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width, height) * 0.305;
      const fov = 3.6;

      const glow = ctx.createRadialGradient(
        cx - scale * 0.25,
        cy - scale * 0.28,
        scale * 0.08,
        cx,
        cy,
        scale * 1.18
      );
      glow.addColorStop(
        0,
        isLight ? "rgba(14,116,144,0.16)" : "rgba(34,211,238,0.16)"
      );
      glow.addColorStop(
        0.58,
        isLight ? "rgba(180,120,31,0.08)" : "rgba(234,179,84,0.09)"
      );
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.2, 0, Math.PI * 2);
      ctx.fill();

      if (!reducedMotion) {
        tClock += 0.012;
        if (!dragging) {
          if (targetRef.current) {
            yaw += (targetRef.current.yaw - yaw) * 0.08;
            pitch += (targetRef.current.pitch - pitch) * 0.08;
            if (Math.abs(targetRef.current.yaw - yaw) < 0.015) {
              targetRef.current = null;
            }
          } else {
            yaw += velYaw;
            pitch += velPitch;
            velYaw += (0.0038 - velYaw) * 0.02;
            velPitch *= 0.94;
            pitch = Math.max(-0.85, Math.min(0.85, pitch));
          }
        }
      }

      RINGS.forEach((ring) => {
        const steps = 80;
        ctx.lineWidth = 1.25;
        for (let i = 0; i < steps; i++) {
          const a1 = (i / steps) * Math.PI * 2;
          const a2 = ((i + 1) / steps) * Math.PI * 2;
          const p1 = rot3D(
            { x: Math.cos(a1) * ring.radius, y: 0, z: Math.sin(a1) * ring.radius },
            yaw * 0.6 + tClock * ring.speed * 0.14,
            pitch + ring.tiltX
          );
          const p2 = rot3D(
            { x: Math.cos(a2) * ring.radius, y: 0, z: Math.sin(a2) * ring.radius },
            yaw * 0.6 + tClock * ring.speed * 0.14,
            pitch + ring.tiltX
          );
          const pr1 = proj(p1, scale, fov, cx, cy);
          const pr2 = proj(p2, scale, fov, cx, cy);
          const alpha = Math.max(
            0.08,
            Math.min(0.55, (1.2 - (p1.z + p2.z) * 0.45) * 0.4)
          );
          ctx.strokeStyle =
            ring.accent === "cyan"
              ? isLight
                ? `rgba(14,116,144,${alpha})`
                : `rgba(34,211,238,${alpha})`
              : isLight
                ? `rgba(180,120,31,${alpha})`
                : `rgba(234,179,84,${alpha})`;
          ctx.beginPath();
          ctx.moveTo(pr1.sx, pr1.sy);
          ctx.lineTo(pr2.sx, pr2.sy);
          ctx.stroke();
        }

        const pa = tClock * ring.speed * 1.15;
        const bead = rot3D(
          { x: Math.cos(pa) * ring.radius, y: 0, z: Math.sin(pa) * ring.radius },
          yaw * 0.6 + tClock * ring.speed * 0.14,
          pitch + ring.tiltX
        );
        const pb = proj(bead, scale, fov, cx, cy);
        ctx.fillStyle = ring.accent === "cyan" ? cyan : amber;
        ctx.beginPath();
        ctx.arc(pb.sx, pb.sy, 3.2 * pb.d, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.strokeStyle = wire;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, scale, 0, Math.PI * 2);
      ctx.stroke();

      [-0.36, 0, 0.36].forEach((sy, idx) => {
        const half = 0.42;
        const corners = [
          { x: -half, y: sy, z: -half },
          { x: half, y: sy, z: -half },
          { x: half, y: sy, z: half },
          { x: -half, y: sy, z: half },
        ].map((pt) => proj(rot3D(pt, yaw + idx * 0.08, pitch), scale, fov, cx, cy));
        ctx.strokeStyle = idx === 1 ? arcCyan : wire;
        ctx.lineWidth = idx === 1 ? 1.2 : 0.9;
        ctx.beginPath();
        corners.forEach((c, i) =>
          i === 0 ? ctx.moveTo(c.sx, c.sy) : ctx.lineTo(c.sx, c.sy)
        );
        ctx.closePath();
        ctx.stroke();
      });

      LATTICE.map((p) => proj(rot3D(p, yaw, pitch), scale, fov, cx, cy))
        .sort((a, b) => b.z - a.z)
        .forEach((p) => {
          const alpha = Math.max(0.11, Math.min(0.75, (1.15 - p.z) * 0.42));
          ctx.fillStyle = isLight
            ? `rgba(17,24,39,${alpha})`
            : `rgba(244,244,245,${alpha})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(1.0, 2.0 * p.d), 0, Math.PI * 2);
          ctx.fill();
        });

      projNodes = ARCH_LAYERS.map((l, idx) => {
        const r = 1.04;
        const x = Math.cos(l.lat) * Math.cos(l.lon) * r;
        const y = Math.sin(l.lat) * r;
        const z = Math.cos(l.lat) * Math.sin(l.lon) * r;
        const p = proj(rot3D({ x, y, z }, yaw, pitch), scale, fov, cx, cy);
        return { idx, label: l.label, accent: l.accent, ...p };
      });

      const currentActive = activeIdxRef.current;
      for (let i = 0; i < projNodes.length; i++) {
        const a = projNodes[i];
        const b = projNodes[(i + 1) % projNodes.length];
        const mx = (a.sx + b.sx) / 2;
        const my = (a.sy + b.sy) / 2 - scale * 0.18;
        ctx.strokeStyle = i % 2 === 0 ? arcCyan : arcAmber;
        ctx.lineWidth =
          i === currentActive || (i + 1) % projNodes.length === currentActive
            ? 2.1
            : 1.05;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.quadraticCurveTo(mx, my, b.sx, b.sy);
        ctx.stroke();
      }

      projNodes
        .slice()
        .sort((a, b) => b.z - a.z)
        .forEach((l) => {
          const isAct = l.idx === currentActive;
          const front = Math.max(0.32, Math.min(1, (1.3 - l.z) * 0.65));
          const col = l.accent === "cyan" ? cyan : amber;

          ctx.fillStyle =
            l.accent === "cyan"
              ? isLight
                ? `rgba(14,116,144,${isAct ? 0.28 : 0.14})`
                : `rgba(34,211,238,${isAct ? 0.3 : 0.14})`
              : isLight
                ? `rgba(180,120,31,${isAct ? 0.28 : 0.14})`
                : `rgba(234,179,84,${isAct ? 0.3 : 0.14})`;
          ctx.beginPath();
          ctx.arc(l.sx, l.sy, (isAct ? 14 : 9) * l.d, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = isAct ? 1 : front;
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(l.sx, l.sy, (isAct ? 6.2 : 4.2) * l.d, 0, Math.PI * 2);
          ctx.fill();

          if (l.z < 0.72 || isAct) {
            ctx.font = `${isAct ? "600" : "500"} 12px system-ui, -apple-system, sans-serif`;
            const tw = ctx.measureText(l.label).width;
            const lx = Math.max(8, Math.min(width - tw - 22, l.sx + 9));
            const ly = Math.max(18, Math.min(height - 12, l.sy - 11));
            ctx.fillStyle = isLight
              ? "rgba(255,255,255,0.92)"
              : "rgba(20,22,26,0.88)";
            ctx.strokeStyle = isAct ? col : wire;
            ctx.lineWidth = 1;
            roundRect(ctx, lx, ly - 10, tw + 14, 21, 7);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = fg;
            ctx.textBaseline = "middle";
            ctx.fillText(l.label, lx + 7, ly + 0.5);
          }
          ctx.globalAlpha = 1;
        });

      rafId = requestAnimationFrame(draw);
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      targetRef.current = null;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);

      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      for (const node of projNodes) {
        if (Math.hypot(mx - node.sx, my - node.sy) < 24) {
          setActiveIdx(node.idx);
          break;
        }
      }
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      yaw += dx * 0.008;
      pitch = Math.max(-0.85, Math.min(0.85, pitch + dy * 0.007));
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

  const current = ARCH_LAYERS[activeIdx];

  return (
    <div className="surface-card relative rounded-3xl p-3 sm:p-4">
      <div className="glass-sheen absolute inset-0 rounded-3xl" aria-hidden="true" />
      <div className="relative flex items-center justify-between gap-2 px-2 pb-2 text-xs text-[var(--muted-foreground)]">
        <span className="font-medium uppercase tracking-widest text-[var(--foreground)]">
          3D Architecture Core
        </span>
        <span className="font-mono text-xs">Drag or swipe to orbit</span>
      </div>

      <div className="relative w-full aspect-square max-w-[440px] mx-auto">
        <canvas
          ref={canvasRef}
          className="interactive-canvas h-full w-full rounded-2xl"
          aria-label={`Interactive 3D visualization of ${PROFILE.name}'s full-stack architecture connecting Frontend, APIs, AI/ML, Databases, and Cloud DevOps`}
        />
      </div>

      <div className="relative mt-2 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3">
        <div className="min-w-0">
          <div className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]">
            Selected Layer
          </div>
          <div className="truncate text-sm font-semibold text-[var(--foreground)]">
            {current.full}
          </div>
          <div className="text-xs text-[var(--muted-foreground)]">
            {current.desc}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5" aria-label="Select architecture layer">
          {ARCH_LAYERS.map((layer, idx) => (
            <button
              key={layer.id}
              type="button"
              onClick={() => {
                setActiveIdx(idx);
                targetRef.current = {
                  yaw: -layer.lon + 0.25,
                  pitch: layer.lat * 0.55,
                };
              }}
              aria-label={`Inspect ${layer.full}`}
              className="rounded-lg border px-2 py-1 text-xs font-mono font-medium text-[var(--foreground)] transition-colors"
              style={{
                borderColor:
                  idx === activeIdx ? "var(--accent-cyan)" : "var(--border)",
                background:
                  idx === activeIdx ? "var(--accent-cyan-soft)" : "transparent",
              }}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
