import { useEffect, useRef } from "react";

type Path = {
  color: string;
  width: number;
  base: number; // vertical position, 0..1
  amp: number; // wave height, 0..1 of canvas height
  freq: number;
  speed: number;
  phase: number;
};

const TOKENS = ["--navy", "--teal", "--gold", "--brand-blue"] as const;

/** Decorative flowing lines behind the hero: "Massar" means path. */
export function PathsCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const colors = TOKENS.map((name) => styles.getPropertyValue(name).trim() || "#1B6B93");
    const paths: Path[] = Array.from({ length: 9 }, (_, i) => ({
      color: colors[i % colors.length] ?? "#1B6B93",
      width: 1 + (i % 3) * 0.6,
      base: 0.14 + i * 0.09,
      amp: 0.05 + ((i * 7) % 5) * 0.018,
      freq: 1.1 + ((i * 3) % 4) * 0.35,
      speed: 0.1 + ((i * 5) % 6) * 0.03,
      phase: i * 1.7,
    }));

    let width = 0;
    let height = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const yAt = (p: Path, x: number, time: number) => {
      const u = x / Math.max(width, 1);
      const wave =
        Math.sin(u * Math.PI * 2 * p.freq + p.phase + time * p.speed) +
        0.5 * Math.sin(u * Math.PI * 2 * p.freq * 0.47 - time * p.speed * 1.6 + p.phase * 2);
      return (p.base + (p.amp * wave) / 1.5) * height;
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const p of paths) {
        ctx.beginPath();
        for (let x = -20; x <= width + 20; x += 12) {
          const y = yAt(p, x, time);
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = p.width;
        ctx.stroke();

        // A point travelling along the path.
        const travel = ((time * p.speed * 0.35 + p.phase / 10) % 1) * (width + 40) - 20;
        ctx.beginPath();
        ctx.arc(travel, yAt(p, travel, time), p.width + 2, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.75;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    resize();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const loop = (ms: number) => {
      draw(ms / 1000);
      frame = requestAnimationFrame(loop);
    };
    if (reduced) draw(4);
    else frame = requestAnimationFrame(loop);

    const observer = new ResizeObserver(() => {
      resize();
      if (reduced) draw(4);
    });
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
