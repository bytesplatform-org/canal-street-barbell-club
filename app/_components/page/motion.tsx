"use client";

import { useRef, type ReactNode } from "react";
import { afterIntro } from "../../_lib/intro";
import { gsap, useGSAP, MQ } from "../gsap";

/**
 * The homepage's motion vocabulary for the inner pages, driven by data
 * attributes so the pages themselves stay server components.
 *
 * On load (heroes):
 *   [data-hero-line]   masked line rises in        [data-hero-fade]  fades and lifts in
 * Scrubbed to scroll (play forward and back like the homepage):
 *   [data-title]       its masked lines rise        [data-up]         lifts and fades in
 *   [data-stagger]     its children rise in turn    [data-clip]       opens out of a small window
 *   [data-parallax=n]  drifts n% across its parent  [data-rail(=y)]   draws left to right (or downward)
 *   [data-count=n]     counts up to n
 */
export function Motion({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const all = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, el);
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        // ---- load ---- (y: 0 drops the offset GSAP would otherwise read from the CSS pre-hide)
        // held while a page transition still covers the screen
        const intro = gsap.timeline({ paused: true, delay: 0.15 });
        intro
          .fromTo(all("[data-hero-line]"), { yPercent: 140, y: 0 }, { yPercent: 0, y: 0, duration: 1.3, ease: "expo.out", stagger: 0.09 }, 0)
          .fromTo(all("[data-hero-fade]"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.08 }, 0.35);

        // ---- scroll, all scrubbed ----
        all("[data-title]").forEach((t) =>
          gsap.from(t.querySelectorAll(":scope > span > span"), {
            yPercent: 140,
            stagger: 0.1,
            ease: "expo.out",
            scrollTrigger: { trigger: t, start: "top 92%", end: "top 55%", scrub: 0.8 },
          }),
        );

        all("[data-up]").forEach((u) =>
          gsap.from(u, {
            y: 70,
            autoAlpha: 0,
            ease: "power2.out",
            scrollTrigger: { trigger: u, start: "top 96%", end: "top 70%", scrub: 0.8 },
          }),
        );

        all("[data-stagger]").forEach((group) =>
          gsap.from(group.children, {
            y: 110,
            rotate: (i) => (group.dataset.stagger === "tilt" ? (i % 2 ? 4 : -4) : 0),
            autoAlpha: 0,
            stagger: 0.12,
            ease: "expo.out",
            scrollTrigger: { trigger: group, start: "top 95%", end: "top 45%", scrub: 0.8 },
          }),
        );

        all("[data-clip]").forEach((c) =>
          gsap.fromTo(
            c,
            { clipPath: "inset(14% 18% 14% 18% round 220px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 28px)",
              ease: "power2.inOut",
              scrollTrigger: { trigger: c, start: "top 98%", end: "center 60%", scrub: 0.8 },
            },
          ),
        );

        all("[data-parallax]").forEach((p) => {
          const n = Number(p.dataset.parallax) || 10;
          gsap.fromTo(
            p,
            { yPercent: -n },
            { yPercent: n, ease: "none", scrollTrigger: { trigger: p.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        all("[data-rail]").forEach((r) => {
          const axis = r.dataset.rail === "y" ? "scaleY" : "scaleX";
          gsap.fromTo(
            r,
            { [axis]: 0 },
            { [axis]: 1, ease: "none", scrollTrigger: { trigger: r.parentElement, start: "top 75%", end: "bottom 60%", scrub: 0.8 } },
          );
        });

        all("[data-count]").forEach((n) => {
          const to = Number(n.dataset.count);
          const dp = (n.dataset.count!.split(".")[1] ?? "").length;
          const v = { x: 0 };
          gsap.to(v, {
            x: to,
            ease: "power2.out",
            onUpdate: () => {
              n.textContent = v.x.toFixed(dp);
            },
            scrollTrigger: { trigger: n, start: "top 95%", end: "top 60%", scrub: 0.8 },
          });
        });
        const stop = afterIntro(() => intro.play());
        return () => stop();
      });

      // reduced motion: make sure nothing the CSS pre-hid stays hidden
      mm.add(MQ.reduce, () => {
        gsap.set(all("[data-hero-line]"), { yPercent: 0, y: 0 });
        gsap.set(all("[data-hero-fade]"), { autoAlpha: 1 });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
