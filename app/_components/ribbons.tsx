"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ, ScrollTrigger } from "./gsap";
import { scrollVelocity } from "./smooth-scroll";

const WORDS = ["Lift", "Sweat", "Recover", "Repeat"];
const UNIT = WORDS.map((w) => `${w} → `).join("");
const TEXT = UNIT.repeat(6);

/**
 * Two ribbons of words running along curves in opposite directions. The
 * curves bend with scroll speed and with where the section is on screen,
 * so fast scrolling whips them.
 */
export function Ribbons() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const paths = Array.from(el.querySelectorAll<SVGPathElement>("[data-curve]"));
      const texts = Array.from(el.querySelectorAll<SVGTextPathElement>("textPath"));
      const units = texts.map((t) => t.getComputedTextLength() / 6);

      const reduce = window.matchMedia(MQ.reduce).matches;
      let bend = 0;
      let offset = 0;
      let progress = 0.5;
      let visible = false;

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => (progress = self.progress),
        onToggle: (self) => (visible = self.isActive),
      });

      const tick = (_t: number, dt: number) => {
        if (!visible && !reduce) return;
        const v = scrollVelocity();
        const target = gsap.utils.clamp(-170, 170, (progress - 0.5) * -180 + gsap.utils.clamp(-120, 120, v * 9));
        bend += (target - bend) * Math.min(1, dt / 120);
        offset += (dt / 1000) * (70 + Math.abs(v) * 14) * (reduce ? 0 : 1);

        paths.forEach((path, i) => {
          const dir = i ? -1 : 1;
          const b = bend * dir;
          const y = 160 + (i ? 40 : -40);
          path.setAttribute("d", `M -200 ${y - b * 0.3} C 300 ${y + b}, 1140 ${y - b}, 1640 ${y + b * 0.3}`);
        });
        texts.forEach((t, i) => {
          const u = units[i] || 1;
          const o = i ? -u + (offset % u) : -(offset % u);
          t.setAttribute("startOffset", String(o));
        });
      };
      tick(0, 16);
      gsap.ticker.add(tick);

      return () => {
        st.kill();
        gsap.ticker.remove(tick);
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative z-10 overflow-hidden bg-ink py-2" aria-label="Lift, sweat, recover, repeat">
      <svg viewBox="0 0 1440 250" className="block h-auto w-full" aria-hidden>
        <defs>
          <path id="ribbon-a" data-curve d="M -200 120 C 300 120, 1140 120, 1640 120" />
          <path id="ribbon-b" data-curve d="M -200 200 C 300 200, 1140 200, 1640 200" />
        </defs>
        <text className="display" fontSize="112" fill="#a9793e">
          <textPath href="#ribbon-a">{TEXT}</textPath>
        </text>
        <text className="display" fontSize="112" fill="none" stroke="#e4d8bd" strokeWidth="1.4" strokeOpacity="0.55">
          <textPath href="#ribbon-b">{TEXT}</textPath>
        </text>
      </svg>
      <p className="sr-only">Lift, sweat, recover, repeat.</p>
    </section>
  );
}
