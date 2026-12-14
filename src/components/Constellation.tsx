import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  depth: number;
  blush: boolean;
};

type Pulse = { a: number; b: number; t: number };
type Ripple = { x: number; y: number; r: number; a: number };

export function Constellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let frame = 0;
    let tick = 0;
    const pulses: Pulse[] = [];
    const ripples: Ripple[] = [];
    const pointer = { x: -9999, y: -9999, on: false };
    const scroll = { y: 0 };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(Math.min(160, Math.max(110, width / 10)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() < 0.62 ? width * (0.38 + Math.random() * 0.62) : Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 2 + Math.random() * 1.8,
        depth: 0.45 + Math.random() * 1.15,
        blush: Math.random() < 0.55,
      }));
    };

    const wrap = (value: number, size: number) => {
      const mod = value % size;
      return mod < 0 ? mod + size : mod;
    };

    const place = (node: Node) => {
      const drift = reduced ? 0 : scroll.y * 0.045 * node.depth;
      const y = wrap(node.y - drift, height);
      const spin = reduced ? 0 : scroll.y * 0.00008 * node.depth;
      const cos = Math.cos(spin);
      const sin = Math.sin(spin);
      const cx = width * 0.62;
      const cy = height * 0.46;
      const dx = node.x - cx;
      const dy = y - cy;
      return { x: cx + dx * cos - dy * sin, y: cy + dx * sin + dy * cos };
    };

    const burst = (x: number, y: number) => {
      ripples.push({ x, y, r: 10, a: 1 });
      for (const node of nodes) {
        const dx = node.x - x;
        const dy = node.y - y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 220) {
          const push = (1 - dist / 220) * 2.4;
          node.vx += (dx / dist) * push;
          node.vy += (dy / dist) * push;
        }
      }
    };

    const draw = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);
      const reach = 150;

      if (pointer.on) {
        const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 150);
        glow.addColorStop(0, "rgba(255, 186, 206, 0.28)");
        glow.addColorStop(0.45, "rgba(242, 184, 198, 0.1)");
        glow.addColorStop(1, "rgba(242, 184, 198, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 150, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced) {
        for (const node of nodes) {
          if (pointer.on) {
            const dx = pointer.x - node.x;
            const dy = pointer.y - node.y;
            const dist = Math.hypot(dx, dy) || 1;
            if (dist < 180) {
              const force = dist < 64 ? -0.055 : 0.032;
              node.vx += (dx / dist) * force;
              node.vy += (dy / dist) * force;
            }
          }
          node.x += node.vx;
          node.y += node.vy;
          node.vx *= 0.985;
          node.vy *= 0.985;
          if (node.x < -30 || node.x > width + 30) node.vx *= -1;
          if (node.y < -30 || node.y > height + 30) node.vy *= -1;
        }
        if (tick % 55 === 0 && nodes.length > 6) {
          const a = Math.floor(Math.random() * nodes.length);
          const b = (a + 4 + Math.floor(Math.random() * 10)) % nodes.length;
          pulses.push({ a, b, t: 0 });
          if (pulses.length > 8) pulses.shift();
        }
        for (const ripple of ripples) {
          ripple.r += 7;
          ripple.a *= 0.94;
        }
        for (let i = ripples.length - 1; i >= 0; i -= 1) {
          if ((ripples[i]?.a ?? 0) < 0.04) ripples.splice(i, 1);
        }
      }

      for (const ripple of ripples) {
        ctx.strokeStyle = `rgba(255, 214, 224, ${ripple.a})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      const placed = nodes.map(place);

      for (let i = 0; i < placed.length; i += 1) {
        const a = placed[i];
        if (!a) continue;
        for (let j = i + 1; j < placed.length; j += 1) {
          const b = placed[j];
          if (!b) continue;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > reach) continue;
          const near = 1 - d / reach;
          ctx.strokeStyle = `rgba(255, 214, 224, ${0.1 + near * 0.45})`;
          ctx.lineWidth = 0.6 + near * 0.9;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        if (pointer.on) {
          const d = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (d < 180) {
            ctx.strokeStyle = `rgba(255, 186, 206, ${0.75 * (1 - d / 180)})`;
            ctx.lineWidth = 1.4;
            ctx.shadowColor = "rgba(255, 170, 200, 0.85)";
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
            ctx.shadowBlur = 0;
          }
        }
      }

      for (const pulse of pulses) {
        pulse.t += 0.016;
        const a = placed[pulse.a];
        const b = placed[pulse.b];
        if (!a || !b) continue;
        const x = a.x + (b.x - a.x) * pulse.t;
        const y = a.y + (b.y - a.y) * pulse.t;
        ctx.fillStyle = "rgba(255, 244, 246, 0.95)";
        ctx.shadowColor = "rgba(255, 170, 200, 0.9)";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(x, y, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        if ((pulses[i]?.t ?? 1) >= 1) pulses.splice(i, 1);
      }

      for (let i = 0; i < placed.length; i += 1) {
        const point = placed[i];
        const node = nodes[i];
        if (!point || !node) continue;
        const near = pointer.on ? Math.max(0, 1 - Math.hypot(point.x - pointer.x, point.y - pointer.y) / 180) : 0;
        const color = near > 0.05 || node.blush ? "255, 176, 198" : "255, 244, 246";
        const haloRadius = node.r * 6 + near * 22;
        const halo = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, haloRadius);
        halo.addColorStop(0, `rgba(${color}, ${0.5 + near * 0.5})`);
        halo.addColorStop(1, `rgba(${color}, 0)`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(point.x, point.y, haloRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${color}, 0.96)`;
        ctx.beginPath();
        ctx.arc(point.x, point.y, node.r + near * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const pointFrom = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.on = true;
    };
    const onDown = (event: PointerEvent) => {
      pointFrom(event);
      if (!reduced) burst(event.clientX, event.clientY);
    };
    const onUp = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") pointer.on = false;
    };
    const onScroll = () => {
      scroll.y = window.scrollY;
    };
    resize();
    onScroll();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", pointFrom);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    const loop = () => {
      draw();
      frame = requestAnimationFrame(loop);
    };
    if (!reduced) frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", pointFrom);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="constellation constellation-fixed" aria-hidden="true" />;
}
