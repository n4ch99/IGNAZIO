import { useEffect, useRef, type RefObject } from 'react';
import type { Lang } from '../data/portfolioData';

export function FluidCursorCanvas({ lang }: { lang: Lang }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const langRef = useRef<Lang>(lang);

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const pointer = { x: width / 2, y: height / 2, active: false };
    const follower = { x: width / 2, y: height / 2 };
    const trail: Array<{ x: number; y: number; alpha: number; radius: number }> = [];
    let cursorLabel = '';
    let isHoverInteractive = false;

    const handleMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      trail.push({ x: e.clientX, y: e.clientY, alpha: 0.45, radius: 14 });
      if (trail.length > 18) trail.shift();

      const target = e.target as HTMLElement | null;
      const labeledEl = target?.closest('[data-cursor-label]') as HTMLElement | null;
      if (labeledEl) {
        cursorLabel =
          langRef.current === 'en'
            ? labeledEl.getAttribute('data-cursor-label-en') ||
              labeledEl.getAttribute('data-cursor-label') ||
              ''
            : labeledEl.getAttribute('data-cursor-label') || '';
      } else {
        cursorLabel = '';
      }

      isHoverInteractive = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, label')
      );
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < trail.length; i++) {
        const pt = trail[i];
        pt.alpha *= 0.9;
        pt.radius *= 0.96;
        if (pt.alpha > 0.01) {
          const grad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.radius);
          grad.addColorStop(0, `rgba(255, 46, 46, ${pt.alpha * 0.35})`);
          grad.addColorStop(1, 'rgba(255, 46, 46, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (pointer.active) {
        follower.x += (pointer.x - follower.x) * 0.2;
        follower.y += (pointer.y - follower.y) * 0.2;

        if (cursorLabel) {
          ctx.font = '600 10px "JetBrains Mono", monospace';
          const textWidth = ctx.measureText(cursorLabel).width;
          const pillW = textWidth + 24;
          const pillH = 28;
          const px = follower.x - pillW / 2;
          const py = follower.y - pillH / 2 - 22;

          ctx.fillStyle = 'rgba(17, 17, 19, 0.92)';
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(px, py, pillW, pillH, 999);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#F4F4F5';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(cursorLabel, follower.x, py + pillH / 2);
        } else {
          const ringRadius = isHoverInteractive ? 18 : 10;
          ctx.strokeStyle = isHoverInteractive
            ? 'rgba(255, 46, 46, 0.85)'
            : 'rgba(244, 244, 245, 0.45)';
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.arc(follower.x, follower.y, ringRadius, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-50"
    />
  );
}

export function HeroGridCanvas({
  containerRef,
  className = 'absolute inset-0 w-full h-full pointer-events-none z-[1]',
}: {
  containerRef: RefObject<HTMLElement | null>;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = containerRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = 64;
    const mouse = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    section.addEventListener('mousemove', handleMouseMove);
    section.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', resize);
    resize();

    let rafId = 0;
    const render = () => {
      const rect = section.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      if (mouse.active && rect.width > 0 && rect.height > 0) {
        const radius = 210;
        const startCol = Math.max(0, Math.floor((mouse.x - radius) / cellSize));
        const endCol = Math.ceil((mouse.x + radius) / cellSize);
        const startRow = Math.max(0, Math.floor((mouse.y - radius) / cellSize));
        const endRow = Math.ceil((mouse.y + radius) / cellSize);

        for (let c = startCol; c <= endCol; c++) {
          for (let r = startRow; r <= endRow; r++) {
            const cx = c * cellSize + cellSize * 0.5;
            const cy = r * cellSize + cellSize * 0.5;
            const dist = Math.hypot(cx - mouse.x, cy - mouse.y);
            if (dist < radius) {
              const intensity = Math.pow(1 - dist / radius, 2);
              ctx.fillStyle = `rgba(255, 46, 46, ${(intensity * 0.14).toFixed(4)})`;
              ctx.fillRect(c * cellSize + 1, r * cellSize + 1, cellSize - 2, cellSize - 2);
              ctx.strokeStyle = `rgba(255, 255, 255, ${(intensity * 0.18).toFixed(4)})`;
              ctx.lineWidth = 1;
              ctx.strokeRect(
                c * cellSize + 0.5,
                r * cellSize + 0.5,
                cellSize - 1,
                cellSize - 1
              );
            }
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      section.removeEventListener('mousemove', handleMouseMove);
      section.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', resize);
    };
  }, [containerRef]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}

export function CtaNodeGridCanvas({
  cardRef,
}: {
  cardRef: RefObject<HTMLDivElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    const canvas = canvasRef.current;
    if (!card || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const spacing = 34;
    const mouse = { x: -9999, y: -9999, active: false };
    let time = 0;

    const resize = () => {
      const w = card.clientWidth;
      const h = card.clientHeight;
      if (w <= 0 || h <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => resize());
      ro.observe(card);
    }
    window.addEventListener('resize', resize);
    resize();

    let rafId = 0;
    const render = () => {
      const w = card.clientWidth;
      const h = card.clientHeight;
      if (w === 0 || h === 0) {
        rafId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, w, h);
      time += 0.022;

      const cols = Math.ceil(w / spacing) + 3;
      const rows = Math.ceil(h / spacing) + 3;
      const offsetX = (w - (cols - 3) * spacing) * 0.5 - spacing;
      const offsetY = (h - (rows - 3) * spacing) * 0.5 - spacing;
      const points: Array<Array<{ x: number; y: number; boost: number }>> = [];

      for (let r = 0; r < rows; r++) {
        const rowPts: Array<{ x: number; y: number; boost: number }> = [];
        for (let c = 0; c < cols; c++) {
          const baseX = offsetX + c * spacing;
          const baseY = offsetY + r * spacing;

          let dx = Math.sin(time + r * 0.45 + c * 0.3) * 2.2;
          let dy = Math.cos(time + c * 0.45 + r * 0.3) * 2.2;
          let boost = 0;

          if (mouse.active) {
            const distX = baseX - mouse.x;
            const distY = baseY - mouse.y;
            const dist = Math.hypot(distX, distY);
            const maxDist = 185;
            if (dist < maxDist && dist > 0.001) {
              const force = Math.pow(1 - dist / maxDist, 2);
              dx += (distX / dist) * force * 26;
              dy += (distY / dist) * force * 26;
              boost = force;
            }
          }

          rowPts.push({ x: baseX + dx, y: baseY + dy, boost });
        }
        points.push(rowPts);
      }

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = points[r][c];
          if (c + 1 < cols) {
            const right = points[r][c + 1];
            const maxBoost = Math.max(p.boost, right.boost);
            const alpha = 0.075 + maxBoost * 0.28;
            ctx.strokeStyle =
              maxBoost > 0.15
                ? `rgba(255, 46, 46, ${alpha.toFixed(3)})`
                : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(right.x, right.y);
            ctx.stroke();
          }
          if (r + 1 < rows) {
            const down = points[r + 1][c];
            const maxBoost = Math.max(p.boost, down.boost);
            const alpha = 0.075 + maxBoost * 0.28;
            ctx.strokeStyle =
              maxBoost > 0.15
                ? `rgba(255, 46, 46, ${alpha.toFixed(3)})`
                : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(down.x, down.y);
            ctx.stroke();
          }
        }
      }

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = points[r][c];
          const radius = 1.3 + p.boost * 2.5;
          ctx.fillStyle =
            p.boost > 0.18
              ? `rgba(255, 46, 46, ${(0.38 + p.boost * 0.62).toFixed(3)})`
              : `rgba(244, 244, 245, ${(0.2 + p.boost * 0.5).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
      ro?.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [cardRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full block"
    />
  );
}
