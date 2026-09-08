'use client';

import { useEffect, useRef, useCallback } from "react";
import "./mp.css";

// ── Config ────────────────────────────────────────────────────────────────────
const COLS = 42;
const ROWS = 28;
const DOT_GAP = 16; // px (dot size 6 + gap 10 = 16 grid unit)
const RADIUS = 110; // px — glow falloff radius

// Color stops: inner → outer (hue rotation based on time for living feel)
function getColor(proximity: number, hueShift: number): string {
  // proximity: 1 = right on the dot, 0 = at edge of radius
  const h = (200 + hueShift + proximity * 60) % 360;
  const s = 85 + proximity * 15;
  const l = 20 + proximity * 55;
  return `hsl(${h}, ${s}%, ${l}%)`;
}

function getShadow(proximity: number, hueShift: number): string {
  if (proximity < 0.15) return "none";
  const h = (200 + hueShift + proximity * 60) % 360;
  const blur = proximity * 12;
  const alpha = proximity * 0.7;
  return `0 0 ${blur}px hsla(${h}, 90%, 60%, ${alpha})`;
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function MouseProximity() {
  const gridRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const cursorRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const hueRef = useRef(0);

  // Build flat dot refs array
  const dotCount = COLS * ROWS;
  const dotRefs = useRef<(HTMLDivElement | null)[]>(Array(dotCount).fill(null));

  // Animation loop
  const animate = useCallback(() => {
    hueRef.current = (hueRef.current + 0.4) % 360;

    const { x: mx, y: my } = mouseRef.current;

    dotRefs.current.forEach((dot, i) => {
      if (!dot) return;

      const col = i % COLS;
      const row = Math.floor(i / COLS);

      // Centre of this dot in viewport coords
      const gridRect = gridRef.current?.getBoundingClientRect();
      if (!gridRect) return;

      const dotX = gridRect.left + col * DOT_GAP + 3; // +3 = half dot width
      const dotY = gridRect.top + row * DOT_GAP + 3;

      const dx = dotX - mx;
      const dy = dotY - my;
      const dist = Math.sqrt(dx * dx + dy * dy);

      const proximity = Math.max(0, 1 - dist / RADIUS);

      if (proximity > 0) {
        dot.style.background = getColor(proximity, hueRef.current);
        dot.style.boxShadow = getShadow(proximity, hueRef.current);
        dot.style.transform = `scale(${1 + proximity * 1.8})`;
      } else {
        dot.style.background = "#1a2035";
        dot.style.boxShadow = "none";
        dot.style.transform = "scale(1)";
      }
    });

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener("mousemove", onMove);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  return (
    <div className="proximity-root">
      {/* Custom cursor */}
      <div className="proximity-cursor" ref={cursorRef}>
        <div className="cursor-ring" />
        <div className="cursor-dot" />
      </div>

      {/* Dot grid */}
      <div
        className="proximity-grid"
        ref={gridRef}
        style={{
          gridTemplateColumns: `repeat(${COLS}, 6px)`,
          gridTemplateRows: `repeat(${ROWS}, 6px)`,
        }}
      >
        {Array.from({ length: dotCount }, (_, i) => (
          <div
            key={i}
            className="proximity-dot"
            ref={(el) => {
              dotRefs.current[i] = el;
            }}
          />
        ))}
      </div>

      <span className="proximity-label">move your cursor</span>
    </div>
  );
}