"use client";

import { useEffect, useRef } from "react";

interface RayConfig {
  /** Base angle in degrees (Canvas coords: 90 = straight down, 180 = straight left) */
  baseDeg: number;
  /** Gentle angular sway amplitude in degrees */
  swayDeg: number;
  /** Length multiplier relative to screen diagonal */
  lengthScale: number;
  /** Beam half-width multiplier relative to screen min-dimension */
  widthScale: number;
  /** Peak opacity */
  alpha: number;
  /** Animation speed in radians/sec */
  speed: number;
  /** Phase offset */
  phase: number;
  /** RGB triplet for bright core */
  coreRgb: string;
  /** RGB triplet for atmospheric outer glow */
  outerRgb: string;
}

interface DustParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  tint: "white" | "ice" | "blue";
}

// Layered volumetric shafts radiating from top-right corner (inspired by Framer Light FX)
const RAYS: RayConfig[] = [
  // Wide atmospheric volumetric haze unifying the corner light cone
  {
    baseDeg: 138,
    swayDeg: 1.6,
    lengthScale: 1.05,
    widthScale: 0.44,
    alpha: 0.22,
    speed: 0.16,
    phase: 0.2,
    coreRgb: "86, 154, 245",
    outerRgb: "24, 62, 132",
  },
  // Long upper-left sweeping ray (matches top-most shaft in Light FX)
  {
    baseDeg: 152,
    swayDeg: 2.3,
    lengthScale: 1.08,
    widthScale: 0.155,
    alpha: 0.34,
    speed: 0.24,
    phase: 1.1,
    coreRgb: "136, 194, 255",
    outerRgb: "48, 112, 212",
  },
  // Bright primary diagonal hero beam
  {
    baseDeg: 138,
    swayDeg: 2.0,
    lengthScale: 0.96,
    widthScale: 0.135,
    alpha: 0.44,
    speed: 0.29,
    phase: 2.4,
    coreRgb: "164, 212, 255",
    outerRgb: "64, 132, 232",
  },
  // Narrow crisp core highlight inside primary diagonal beam
  {
    baseDeg: 141,
    swayDeg: 2.7,
    lengthScale: 0.82,
    widthScale: 0.068,
    alpha: 0.34,
    speed: 0.35,
    phase: 3.7,
    coreRgb: "212, 236, 255",
    outerRgb: "92, 160, 248",
  },
  // Secondary mid-lower shaft fanning downward-left
  {
    baseDeg: 123,
    swayDeg: 2.2,
    lengthScale: 0.86,
    widthScale: 0.115,
    alpha: 0.36,
    speed: 0.26,
    phase: 4.5,
    coreRgb: "130, 188, 255",
    outerRgb: "46, 108, 208",
  },
  // Steep right-edge vertical-diagonal ray
  {
    baseDeg: 109,
    swayDeg: 1.9,
    lengthScale: 0.78,
    widthScale: 0.095,
    alpha: 0.28,
    speed: 0.22,
    phase: 5.4,
    coreRgb: "118, 178, 252",
    outerRgb: "38, 94, 188",
  },
];

function createParticles(width: number, height: number): DustParticle[] {
  const area = width * height;
  const count = Math.max(65, Math.min(125, Math.round(area / 15500)));
  const particles: DustParticle[] = [];

  for (let i = 0; i < count; i++) {
    const r = Math.random();
    const tint: DustParticle["tint"] =
      r < 0.58 ? "white" : r < 0.86 ? "ice" : "blue";

    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.6 + Math.pow(Math.random(), 2.2) * 1.9,
      // Slow organic upward/diagonal drift
      vx: -(0.04 + Math.random() * 0.11),
      vy: -(0.02 + Math.random() * 0.09),
      baseAlpha: 0.22 + Math.random() * 0.55,
      twinkleSpeed: 0.6 + Math.random() * 1.6,
      twinklePhase: Math.random() * Math.PI * 2,
      tint,
    });
  }

  return particles;
}

export function LightFxBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = createParticles(width, height);
    let rafId = 0;
    let hidden = document.hidden;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawFrame = (timeSec: number) => {
      const diag = Math.hypot(width, height);
      const minDim = Math.min(width, height);

      // 1. Deep obsidian base backdrop
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#06080d";
      ctx.fillRect(0, 0, width, height);

      // Light source anchor tucked cleanly at top-right corner
      const ox = width * 1.015;
      const oy = -height * 0.025;

      // 2. Ambient top-right volumetric bloom
      const ambientRadius = diag * 0.78;
      const ambientGrad = ctx.createRadialGradient(ox, oy, 0, ox, oy, ambientRadius);
      ambientGrad.addColorStop(0, "rgba(130, 188, 255, 0.30)");
      ambientGrad.addColorStop(0.24, "rgba(62, 126, 224, 0.16)");
      ambientGrad.addColorStop(0.55, "rgba(22, 52, 108, 0.06)");
      ambientGrad.addColorStop(1, "rgba(6, 8, 13, 0)");
      ctx.fillStyle = ambientGrad;
      ctx.fillRect(0, 0, width, height);

      // 3. Animated volumetric light shafts (additive screen blend)
      ctx.globalCompositeOperation = "screen";

      for (const ray of RAYS) {
        const sway = reducedMotion
          ? 0
          : Math.sin(timeSec * ray.speed + ray.phase) * ray.swayDeg;
        const pulse = reducedMotion
          ? 1
          : 0.86 + 0.14 * Math.sin(timeSec * (ray.speed * 1.45) + ray.phase * 1.7);

        const angleRad = ((ray.baseDeg + sway) * Math.PI) / 180;
        const length = diag * ray.lengthScale;
        const halfWidth = minDim * ray.widthScale;
        const alpha = ray.alpha * pulse;

        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(angleRad);
        ctx.scale(length, halfWidth);

        const grad = ctx.createRadialGradient(0.05, 0, 0, 0.28, 0, 1);
        grad.addColorStop(0, `rgba(${ray.coreRgb}, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.28, `rgba(${ray.coreRgb}, ${(alpha * 0.56).toFixed(3)})`);
        grad.addColorStop(0.62, `rgba(${ray.outerRgb}, ${(alpha * 0.18).toFixed(3)})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0.28, 0, 1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 4. Crisp corner hotspot emitter
      const spotRadius = minDim * 0.32;
      const spotGrad = ctx.createRadialGradient(ox, oy, 0, ox, oy, spotRadius);
      spotGrad.addColorStop(0, "rgba(218, 238, 255, 0.42)");
      spotGrad.addColorStop(0.3, "rgba(128, 188, 255, 0.18)");
      spotGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = spotGrad;
      ctx.fillRect(0, 0, width, height);

      // 5. Twinkling stars & luminous dust motes (brighter inside the light cone)
      ctx.globalCompositeOperation = "source-over";
      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -8) p.x = width + 8;
          if (p.y < -8) p.y = height + 8;
        }

        // Boost visibility subtly when a mote floats through the top-right diagonal cone
        const dx = p.x - ox;
        const dy = p.y - oy;
        const dist = Math.hypot(dx, dy);
        const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
        const inConeAngle = Math.max(0, 1 - Math.abs(angleDeg - 136) / 34);
        const inConeDist = Math.max(0, 1 - dist / (diag * 0.92));
        const beamBoost = 1 + inConeAngle * inConeDist * 0.85;

        const twinkle = reducedMotion
          ? 0.85
          : 0.45 + 0.55 * Math.sin(timeSec * p.twinkleSpeed + p.twinklePhase);
        const alpha = Math.min(0.95, p.baseAlpha * twinkle * beamBoost);

        const color =
          p.tint === "white"
            ? `rgba(240, 246, 255, ${alpha.toFixed(3)})`
            : p.tint === "ice"
              ? `rgba(176, 218, 255, ${alpha.toFixed(3)})`
              : `rgba(116, 178, 255, ${alpha.toFixed(3)})`;

        // Soft halo on larger motes
        if (p.radius > 1.35) {
          ctx.fillStyle = `rgba(155, 206, 255, ${(alpha * 0.24).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 6. Soft bottom dark vignette so lower sections keep sharp contrast
      const bottomFade = ctx.createLinearGradient(0, height * 0.74, 0, height);
      bottomFade.addColorStop(0, "rgba(6, 8, 13, 0)");
      bottomFade.addColorStop(1, "rgba(6, 8, 13, 0.72)");
      ctx.fillStyle = bottomFade;
      ctx.fillRect(0, height * 0.74, width, height * 0.26);
    };

    resize();

    if (reducedMotion) {
      const onReducedResize = () => {
        resize();
        drawFrame(0);
      };
      drawFrame(0);
      window.addEventListener("resize", onReducedResize);
      return () => {
        window.removeEventListener("resize", onReducedResize);
      };
    }

    const start = performance.now();
    const tick = (now: number) => {
      if (!hidden) {
        drawFrame((now - start) / 1000);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    const onVisibility = () => {
      hidden = document.hidden;
    };

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
