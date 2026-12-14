import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number };
type Rgb = [number, number, number];

const pearl: Rgb = [244, 247, 251];
const blush: Rgb = [232, 180, 192];

export function Constellation({ faint = false }: { faint?: boolean }) {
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
    const pointer = { x: -9999, y: -9999 };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = faint
        ? Math.round(Math.min(26, Math.max(14, width / 48)))
        : Math.round(Math.min(54, Math.max(28, width / 28)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const node of nodes) {
        if (!reduced) {
          const dx = pointer.x - node.x;
          const dy = pointer.y - node.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < 160) {
            node.vx += (dx / dist) * 0.012;
            node.vy += (dy / dist) * 0.012;
          }
          node.x += node.vx;
          node.y += node.vy;
          node.vx *= 0.992;
          node.vy *= 0.992;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
          node.x = Math.max(0, Math.min(width, node.x));
          node.y = Math.max(0, Math.min(height, node.y));
        }
      }
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          if (!a || !b) continue;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          const reach = faint ? 110 : 150;
          if (d < reach) {
            const tone = (i + j) % 4 === 0 ? blush : pearl;
            const alpha = 0.34 * (1 - d / reach);
            ctx.strokeStyle = `rgba(${tone[0]}, ${tone[1]}, ${tone[2]}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      nodes.forEach((node, index) => {
        const tone = index % 5 === 0 ? blush : pearl;
        ctx.fillStyle = `rgba(${tone[0]}, ${tone[1]}, ${tone[2]}, ${faint ? 0.8 : 0.9})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, faint ? 1.3 : 1.8, 0, Math.PI * 2);
        ctx.fill();
      });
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
  }, [faint, reduced]);

  return <canvas ref={canvasRef} className="constellation" aria-hidden="true" />;
}
