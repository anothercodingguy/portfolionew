"use client";

import { useEffect, useRef, useState, useCallback } from "react";

// ── Types ───────────────────────────────────────────────────────
interface GrassBlade {
  x: number;
  baseY: number;
  height: number;
  width: number;
  curve: number;
  phase: number;
  speed: number;
  color: string;
}

interface PinkDot {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  phase: number;
  speed: number;
  driftX: number;
  driftY: number;
}

interface Butterfly {
  x: number;
  y: number;
  size: number;
  wingPhase: number;
  wingSpeed: number;
  driftPhase: number;
  driftRadius: number;
  color: string;
  baseX: number;
  baseY: number;
}

// ── Color palette ───────────────────────────────────────────────
const GRASS_COLORS = [
  "rgba(46, 90, 39, 0.25)",
  "rgba(74, 139, 63, 0.20)",
  "rgba(86, 156, 72, 0.18)",
  "rgba(60, 110, 48, 0.22)",
  "rgba(100, 170, 80, 0.15)",
];

const DOT_COLORS = [
  "rgba(201, 93, 99, 0.5)",
  "rgba(232, 160, 164, 0.4)",
  "rgba(212, 140, 62, 0.3)",
  "rgba(201, 93, 99, 0.35)",
];

const BUTTERFLY_COLORS = [
  "#d48c3e",
  "#c95d63",
  "#e6b97a",
  "#c95d63",
];

// ── Helper generators ───────────────────────────────────────────
function generateGrass(w: number, h: number): GrassBlade[] {
  const blades: GrassBlade[] = [];
  const count = Math.floor(w / 3);

  for (let i = 0; i < count; i++) {
    const side = Math.random();
    let x: number;

    if (side < 0.3) {
      // Left cluster
      x = Math.random() * w * 0.25;
    } else if (side < 0.6) {
      // Right cluster
      x = w * 0.75 + Math.random() * w * 0.25;
    } else if (side < 0.75) {
      // Sparse middle-left
      x = w * 0.25 + Math.random() * w * 0.25;
    } else if (side < 0.9) {
      // Sparse middle-right
      x = w * 0.5 + Math.random() * w * 0.25;
    } else {
      // Very sparse center
      x = w * 0.3 + Math.random() * w * 0.4;
    }

    blades.push({
      x,
      baseY: h,
      height: 40 + Math.random() * 160,
      width: 1 + Math.random() * 2.5,
      curve: (Math.random() - 0.5) * 40,
      phase: Math.random() * Math.PI * 2,
      speed: 0.3 + Math.random() * 0.7,
      color: GRASS_COLORS[Math.floor(Math.random() * GRASS_COLORS.length)],
    });
  }
  return blades;
}

function generateDots(w: number, h: number): PinkDot[] {
  const dots: PinkDot[] = [];
  const count = Math.floor((w * h) / 4000);

  for (let i = 0; i < count; i++) {
    dots.push({
      x: Math.random() * w,
      y: Math.random() * h,
      radius: 1 + Math.random() * 3,
      opacity: 0.2 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      speed: 0.2 + Math.random() * 0.5,
      driftX: (Math.random() - 0.5) * 0.3,
      driftY: (Math.random() - 0.5) * 0.2,
    });
  }
  return dots;
}

function generateButterflies(w: number, h: number): Butterfly[] {
  const flies: Butterfly[] = [];
  const count = 6 + Math.floor(Math.random() * 5);

  for (let i = 0; i < count; i++) {
    const bx = Math.random() * w;
    const by = 60 + Math.random() * (h - 200);
    flies.push({
      x: bx,
      y: by,
      baseX: bx,
      baseY: by,
      size: 4 + Math.random() * 6,
      wingPhase: Math.random() * Math.PI * 2,
      wingSpeed: 2 + Math.random() * 3,
      driftPhase: Math.random() * Math.PI * 2,
      driftRadius: 20 + Math.random() * 40,
      color: BUTTERFLY_COLORS[Math.floor(Math.random() * BUTTERFLY_COLORS.length)],
    });
  }
  return flies;
}

// ── Draw functions ──────────────────────────────────────────────
function drawGrassBlade(ctx: CanvasRenderingContext2D, blade: GrassBlade, time: number, mouseX: number, mouseY: number) {
  const sway = Math.sin(time * blade.speed + blade.phase) * 6;

  // Mouse influence — blades bend away gently
  const dx = blade.x - mouseX;
  const dy = blade.baseY - mouseY;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const influence = Math.max(0, 1 - dist / 200) * 20;
  const mouseAngle = dx > 0 ? influence : -influence;

  ctx.beginPath();
  ctx.strokeStyle = blade.color;
  ctx.lineWidth = blade.width;
  ctx.lineCap = "round";

  const tipX = blade.x + blade.curve + sway + mouseAngle;
  const tipY = blade.baseY - blade.height;
  const cpX = blade.x + (blade.curve + sway + mouseAngle) * 0.5;
  const cpY = blade.baseY - blade.height * 0.6;

  ctx.moveTo(blade.x, blade.baseY);
  ctx.quadraticCurveTo(cpX, cpY, tipX, tipY);
  ctx.stroke();
}

function drawDot(ctx: CanvasRenderingContext2D, dot: PinkDot, time: number) {
  const pulse = 0.7 + Math.sin(time * dot.speed + dot.phase) * 0.3;
  const x = dot.x + Math.sin(time * 0.3 + dot.phase) * dot.driftX * 10;
  const y = dot.y + Math.cos(time * 0.2 + dot.phase) * dot.driftY * 10;
  const color = DOT_COLORS[Math.floor(dot.phase) % DOT_COLORS.length];

  ctx.beginPath();
  ctx.arc(x, y, dot.radius * pulse, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.globalAlpha = dot.opacity * pulse;
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawButterfly(ctx: CanvasRenderingContext2D, b: Butterfly, time: number) {
  const wingAngle = Math.sin(time * b.wingSpeed + b.wingPhase) * 0.6;
  const x = b.baseX + Math.sin(time * 0.4 + b.driftPhase) * b.driftRadius;
  const y = b.baseY + Math.cos(time * 0.3 + b.driftPhase) * b.driftRadius * 0.5;

  b.x = x;
  b.y = y;

  ctx.save();
  ctx.translate(x, y);

  // Body
  ctx.beginPath();
  ctx.ellipse(0, 0, 1, b.size * 0.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#3d2c1e";
  ctx.fill();

  // Left wing
  ctx.save();
  ctx.scale(Math.cos(wingAngle), 1);
  ctx.beginPath();
  ctx.ellipse(-b.size * 0.4, -b.size * 0.15, b.size * 0.7, b.size * 0.45, -0.3, 0, Math.PI * 2);
  ctx.fillStyle = b.color;
  ctx.globalAlpha = 0.7;
  ctx.fill();
  ctx.restore();

  // Right wing
  ctx.save();
  ctx.scale(-Math.cos(wingAngle + 0.3), 1);
  ctx.beginPath();
  ctx.ellipse(-b.size * 0.4, -b.size * 0.15, b.size * 0.7, b.size * 0.45, -0.3, 0, Math.PI * 2);
  ctx.fillStyle = b.color;
  ctx.globalAlpha = 0.7;
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

function drawVerticalLine(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const x = w * 0.68;
  ctx.beginPath();
  ctx.moveTo(x, 0);
  ctx.lineTo(x, h);
  ctx.strokeStyle = "rgba(61, 44, 30, 0.08)";
  ctx.lineWidth = 1;
  ctx.stroke();
}

// ── Component ───────────────────────────────────────────────────
export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const animRef = useRef<number>(0);
  const dataRef = useRef<{
    grass: GrassBlade[];
    dots: PinkDot[];
    butterflies: Butterfly[];
  } | null>(null);
  const [showTooltip, setShowTooltip] = useState(true);

  const handleMouse = useCallback((e: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    setShowTooltip(false);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.parentElement!.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.scale(dpr, dpr);

      // Regenerate elements on resize
      dataRef.current = {
        grass: generateGrass(rect.width, rect.height),
        dots: generateDots(rect.width, rect.height),
        butterflies: generateButterflies(rect.width, rect.height),
      };
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouse);

    const animate = (timestamp: number) => {
      const time = timestamp / 1000;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;

      ctx.clearRect(0, 0, w, h);

      if (!dataRef.current) return;

      // Vertical divider
      drawVerticalLine(ctx, w, h);

      // Pink dots
      for (const dot of dataRef.current.dots) {
        drawDot(ctx, dot, time);
      }

      // Grass
      for (const blade of dataRef.current.grass) {
        drawGrassBlade(ctx, blade, time, mouseRef.current.x, mouseRef.current.y);
      }

      // Butterflies
      for (const butterfly of dataRef.current.butterflies) {
        drawButterfly(ctx, butterfly, time);
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, [handleMouse]);

  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      />

      {/* Hero content */}
      <div className="relative z-10 flex flex-col items-start justify-center h-full px-8 md:px-16 lg:px-24 max-w-5xl">
        <h1
          className="font-brush text-[clamp(4rem,12vw,10rem)] leading-[0.9] text-accent tracking-tight"
          style={{
            textShadow: "0 2px 4px rgba(46, 90, 39, 0.1)",
          }}
        >
          Suyash
        </h1>
        <p className="font-serif text-lg md:text-xl text-foreground/80 mt-4 italic max-w-md">
          is an engineer that loves building systems, researching AI & creating things
        </p>
      </div>

      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute top-1/3 right-[20%] z-20 hidden md:block animate-pulse">
          <span className="bg-foreground/80 text-cream text-sm font-serif italic px-4 py-2 rounded-full shadow-md">
            move your cursor for some fun
          </span>
        </div>
      )}

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-xs text-muted font-serif tracking-wide">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-muted to-transparent" />
      </div>
    </section>
  );
}
