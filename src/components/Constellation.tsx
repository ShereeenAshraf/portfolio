import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  bokeh: boolean;
  blush: boolean;
};

type Pulse = { a: number; b: number; t: number };

export function Constellation({ variant = "hero" }: { variant?: "hero" | "stage" | "right" | "field" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let frame = 0;
    let tick = 0;
    const pulses: Pulse[] = [];
    const pointer = { x: -9999, y: -9999 };
    const hero = variant === "hero";
    const right = variant === "right";
    const field = variant === "field";

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = hero
        ? Math.round(Math.min(190, Math.max(140, width / 8)))
        : right
          ? Math.round(Math.min(320, Math.max(240, width / 4.5)))
          : field
          ? Math.round(Math.min(210, Math.max(150, width / 7)))
          : Math.round(Math.min(150, Math.max(110, width / 10)));
      nodes = Array.from({ length: count }, () => {
        let x = hero
          ? width * (0.48 + Math.random() * 0.52)
          : right
            ? width * (0.58 + Math.random() * 0.4)
            : Math.random() * width;
        if (!hero && !right && Math.random() < 0.62) {
          x = Math.random() < 0.5 ? Math.random() * width * 0.22 : width * (0.78 + Math.random() * 0.22);
        }
        return {
          x,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          r: 1 + Math.random() * 0.6,
          bokeh: Math.random() < 0.04,
          blush: Math.random() < 0.42,
        };
      });
    };

    const draw = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);
      const parallaxX = pointer.x < 0 ? 0 : (pointer.x - width / 2) * 0.018;
      const parallaxY = pointer.y < 0 ? 0 : (pointer.y - height / 2) * 0.018;
      const reach = hero ? 128 : right || field ? 136 : 124;

      if (!reduced) {
        for (const node of nodes) {
          const dx = pointer.x - node.x;
          const dy = pointer.y - node.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < 180) {
            node.vx += (dx / dist) * 0.01;
            node.vy += (dy / dist) * 0.01;
          }
          node.x += node.vx;
          node.y += node.vy;
          node.vx *= 0.992;
          node.vy *= 0.992;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (hero && node.x < width * 0.48) node.vx = Math.abs(node.vx) + 0.05;
          if (right && node.x < width * 0.34) node.vx = Math.abs(node.vx) + 0.045;
          if (node.y < 0 || node.y > height) node.vy *= -1;
          node.x = Math.max(0, Math.min(width, node.x));
          node.y = Math.max(0, Math.min(height, node.y));
        }
        if (tick % 90 === 0 && nodes.length > 4) {
          const a = Math.floor(Math.random() * nodes.length);
          let b = (a + 3 + Math.floor(Math.random() * 8)) % nodes.length;
          const first = nodes[a];
          const second = nodes[b];
          if (first && second && Math.hypot(first.x - second.x, first.y - second.y) < reach) {
            pulses.push({ a, b, t: 0 });
          }
          if (pulses.length > 5) pulses.shift();
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        if (!a) continue;
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          if (!b) continue;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > reach) continue;
          const edge = Math.min(a.x, b.x) / width;
          if (hero && edge < 0.46) continue;
          if (right && edge < 0.3) continue;
          const fade = hero ? Math.min(1, (edge - 0.46) / 0.18) : right ? Math.min(1, (edge - 0.3) / 0.16) : 1;
          const alpha = (0.22 - (d / reach) * 0.08) * fade;
          ctx.strokeStyle = `rgba(244, 220, 226, ${Math.max(0.08, Math.min(0.25, alpha))})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(a.x + parallaxX, a.y + parallaxY);
          ctx.lineTo(b.x + parallaxX, b.y + parallaxY);
          ctx.stroke();
        }
      }

      for (const pulse of pulses) {
        pulse.t += 0.012;
        const a = nodes[pulse.a];
        const b = nodes[pulse.b];
        if (!a || !b) continue;
        const x = a.x + (b.x - a.x) * pulse.t + parallaxX;
        const y = a.y + (b.y - a.y) * pulse.t + parallaxY;
        ctx.fillStyle = "rgba(255, 236, 242, 0.95)";
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        if ((pulses[i]?.t ?? 1) >= 1) pulses.splice(i, 1);
      }

      for (const node of nodes) {
        const x = node.x + parallaxX;
        const y = node.y + parallaxY;
        const color = node.blush ? "232, 180, 192" : "244, 247, 251";
        if (node.bokeh) {
          const halo = ctx.createRadialGradient(x, y, 0, x, y, node.r * 3);
          halo.addColorStop(0, `rgba(${color}, 0.28)`);
          halo.addColorStop(1, `rgba(${color}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(x, y, node.r * 7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${color}, ${node.bokeh ? 0.95 : 0.82})`;
        ctx.beginPath();
        ctx.arc(x, y, node.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    draw();
    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    window.addEventListener("resize", resize);
    parent.addEventListener("pointermove", onMove);
    parent.addEventListener("pointerleave", onLeave);
    let visible = true;
    const loop = () => {
      frame = 0;
      if (!visible) return;
      draw();
      frame = requestAnimationFrame(loop);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (visible && !frame && !reduced) frame = requestAnimationFrame(loop);
    });
    observer.observe(canvas);
    if (!reduced) frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced, variant]);

  return <canvas ref={canvasRef} className="constellation" aria-hidden="true" />;
}
