"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, useGSAP, MQ } from "./gsap";
import { setScrollLocked } from "./smooth-scroll";
import { finishIntro, introDone } from "../_lib/intro";
import { CLUB } from "../_lib/site";

type Hex = { x: number; y: number; d: number };

const R = 64; // hex radius in css px

function hexPoints(r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
}

function buildGrid(w: number, h: number): Hex[] {
  const dx = Math.sqrt(3) * R;
  const dy = 1.5 * R;
  const out: Hex[] = [];
  const cx = w / 2;
  const cy = h / 2;
  for (let row = -1; row * dy < h + dy; row++) {
    for (let col = -1; col * dx < w + dx; col++) {
      const x = col * dx + (row % 2 ? dx / 2 : 0);
      const y = row * dy;
      out.push({ x, y, d: Math.hypot(x - cx, y - cy) });
    }
  }
  return out;
}

/**
 * Opening curtain: a wall of black hex tiles, the club mark, and the year
 * counting up from 1993 on a lime bar. The tiles then shrink and spin away
 * from the middle, revealing the site underneath.
 */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [grid, setGrid] = useState<{ w: number; h: number; hexes: Hex[] } | null>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      // played already in this tab (coming back from another page), or reduced motion
      if (introDone() || window.matchMedia(MQ.reduce).matches) {
        finishIntro();
        setGone(true);
        return;
      }
      setScrollLocked(true);
      const w = window.innerWidth;
      const h = window.innerHeight;
      setGrid({ w, h, hexes: buildGrid(w, h) });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      // gone already: Next keeps a visited page alive and re-runs its effects when you come back
      if (!grid || !root.current) return;
      const el = root.current;
      const year = el.querySelector<HTMLElement>("[data-year]")!;
      const counter = { v: CLUB.founded };
      const now = new Date().getFullYear();
      const maxD = Math.max(...grid.hexes.map((g) => g.d));

      gsap.set(el, { backgroundColor: "transparent" });
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      // the mark animates in with CSS (see .mark-in), which runs off the main thread
      // and stays smooth while the page is still hydrating and warming up WebGL
      tl.from("[data-meta] > *", { yPercent: 140, stagger: 0.08, duration: 0.8 }, 0.2)
        .to(
          counter,
          {
            v: now,
            duration: 1.5,
            ease: "power2.inOut",
            onUpdate: () => {
              year.textContent = String(Math.round(counter.v));
            },
          },
          0.35,
        )
        .fromTo("[data-bar]", { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0.35)
        .to("[data-center]", { autoAlpha: 0, scale: 1.08, duration: 0.6, ease: "power2.in" }, ">-0.05")
        .add(() => finishIntro(), "<0.3")
        .to(
          "[data-hex]",
          {
            scale: 0,
            rotate: 60,
            transformOrigin: "50% 50%",
            duration: 0.9,
            ease: "power3.inOut",
            stagger: (i) => (grid.hexes[i].d / maxD) * 0.75 + Math.random() * 0.12,
          },
          "<0.1",
        )
        .add(() => {
          setScrollLocked(false);
          setGone(true);
        });
    },
    { dependencies: [grid], scope: root },
  );

  if (gone) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[100] bg-ink" role="status" aria-label="Loading Canal Street Barbell Club">
      {grid && (
        <svg className="absolute inset-0 size-full" viewBox={`0 0 ${grid.w} ${grid.h}`} aria-hidden>
          {grid.hexes.map((hx, i) => (
            <polygon key={i} data-hex points={hexPoints(R * 1.03)} transform={`translate(${hx.x} ${hx.y})`} fill="#0e0e0e" />
          ))}
        </svg>
      )}
      <div data-center className="absolute inset-0 grid place-items-center">
        <div className="flex flex-col items-center">
          <Image data-mark src="/brand/logo-white.png" alt="" width={900} height={825} preload className="mark-in h-auto w-[min(46vw,240px)]" />
          <div className="mt-8 w-[min(60vw,280px)]">
            <div data-meta className="flex justify-between overflow-hidden font-mono text-[11px] uppercase tracking-[0.2em] text-bone/60">
              <span>Est.</span>
              <span data-year className="tabular-nums text-lime">
                {CLUB.founded}
              </span>
            </div>
            <div className="mt-3 h-px bg-bone/15">
              <div data-bar className="h-full origin-left bg-lime" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
