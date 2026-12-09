"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { holdIntro, releaseIntro } from "../_lib/intro";
import { MORE, NAV } from "../_lib/site";
import { gsap, MQ, ScrollTrigger } from "./gsap";

const NAMES: Record<string, string> = Object.fromEntries([["/", "Home"], ...[...NAV, ...MORE].map((p) => [p.href, p.label])]);
const nameFor = (path: string) => NAMES[path] ?? "Lost?";

/** curved leading edge while a panel is moving, flat once it fills the screen */
const CURVE_TOP = "50% 50% 0 0 / 14vh 14vh 0 0";
const CURVE_BOTTOM = "0 0 50% 50% / 0 0 14vh 14vh";
const FLAT = "0 0 0 0 / 0 0 0 0";

/**
 * Page-to-page curtain. Any click on a link to another page of this site plays
 * it: a lime sheet then a black one sweep up with a curved edge, the crest and
 * the destination's name rise in, the route changes underneath, and the
 * sheets carry on up and away. Back/forward gets the same lift. Off under
 * prefers-reduced-motion.
 */
export function PageTransition() {
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const [label, setLabel] = useState("");
  // covering: sheets on their way in or route loading; lifting: sheets on their way out
  const state = useRef<{ phase: "idle" | "covering" | "lifting"; tl: gsap.core.Timeline | null }>({ phase: "idle", tl: null });
  const shown = useRef(pathname);

  // cover, then navigate
  useEffect(() => {
    const motion = window.matchMedia(MQ.motion);

    const onClick = (e: MouseEvent) => {
      if (!motion.matches || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;

      e.preventDefault();
      // mid-cover, the first click wins; mid-lift, a new click starts over
      if (state.current.phase === "covering") return;
      const href = url.pathname + url.search + url.hash;
      state.current.phase = "covering";
      setLabel(nameFor(url.pathname));
      holdIntro();
      router.prefetch(href);

      const el = root.current!;
      const q = gsap.utils.selector(el);
      gsap.set(el, { autoAlpha: 1 });
      gsap.set(q("[data-sheet]"), { yPercent: 100, borderRadius: CURVE_TOP });
      gsap.set(q("[data-mark]"), { autoAlpha: 0, scale: 0.8, rotate: -12 });
      gsap.set(q("[data-name]"), { yPercent: 120 });
      gsap.set(q("[data-meta]"), { autoAlpha: 0 });
      gsap.set(q("[data-bar]"), { scaleX: 0 });

      state.current.tl?.kill();
      state.current.tl = gsap
        .timeline({ defaults: { ease: "power4.inOut" }, onComplete: () => router.push(href) })
        .to(q("[data-sheet]"), { yPercent: 0, borderRadius: FLAT, duration: 0.85, stagger: 0.09 }, 0)
        .to(q("[data-mark]"), { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.8, ease: "expo.out" }, 0.5)
        .to(q("[data-name]"), { yPercent: 0, duration: 0.8, ease: "expo.out" }, 0.55)
        .to(q("[data-meta]"), { autoAlpha: 1, duration: 0.4, ease: "none" }, 0.65)
        .to(q("[data-bar]"), { scaleX: 0.85, duration: 1.6, ease: "power2.out" }, 0.6);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // the new page is in: hold its hero back before it paints, then lift
  useLayoutEffect(() => {
    // only real route changes (Strict Mode re-runs this with the same path)
    if (shown.current === pathname) return;
    shown.current = pathname;
    if (!window.matchMedia(MQ.motion).matches) return;
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const s = state.current;

    // back/forward: nothing covered the screen, so cover it now
    if (s.phase !== "covering") {
      s.tl?.kill();
      setLabel(nameFor(pathname));
      holdIntro();
      gsap.set(el, { autoAlpha: 1 });
      gsap.set(q("[data-sheet]"), { yPercent: 0, borderRadius: FLAT });
      gsap.set(q("[data-mark]"), { autoAlpha: 1, scale: 1, rotate: 0 });
      gsap.set(q("[data-name]"), { yPercent: 0 });
      gsap.set(q("[data-meta]"), { autoAlpha: 1 });
      gsap.set(q("[data-bar]"), { scaleX: 0.85 });
    }
    s.phase = "lifting";

    // let the new page lay out and measure its scroll triggers under the cover
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        s.tl?.kill();
        s.tl = gsap
          .timeline({
            defaults: { ease: "power4.inOut" },
            onComplete: () => {
              gsap.set(el, { autoAlpha: 0 });
              s.phase = "idle";
            },
          })
          .to(q("[data-bar]"), { scaleX: 1, duration: 0.35, ease: "power2.out" }, 0)
          .to(q("[data-name]"), { yPercent: -120, duration: 0.6, ease: "power3.in" }, 0.25)
          .to(q("[data-mark]"), { autoAlpha: 0, scale: 0.9, rotate: 10, duration: 0.5, ease: "power3.in" }, 0.25)
          .to(q("[data-meta]"), { autoAlpha: 0, duration: 0.3, ease: "none" }, 0.25)
          // black sheet leaves first, then the lime one, each bending at the trailing edge
          .to(q("[data-sheet]").reverse(), { yPercent: -100, borderRadius: CURVE_BOTTOM, duration: 0.9, stagger: 0.09 }, 0.6)
          .add(() => releaseIntro(), 0.95);
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return (
    <div ref={root} aria-hidden className="pointer-events-none invisible fixed inset-0 z-[95] overflow-hidden">
      <div data-sheet className="absolute inset-0 bg-lime" />
      <div data-sheet className="absolute inset-0 grid place-items-center overflow-hidden bg-ink">
        <div className="flex flex-col items-center px-6 text-center">
          <Image data-mark src="/brand/logo-white.png" alt="" width={900} height={825} sizes="140px" className="h-auto w-[min(26vw,120px)]" />
          <div className="line-mask mt-8">
            <p data-name className="display text-[clamp(3.6rem,11vw,10rem)] text-bone">
              {label}
            </p>
          </div>
          <div data-meta className="mt-8 w-[min(60vw,280px)]">
            <div className="flex justify-between font-mono text-[11px] tracking-[0.2em] text-bone/50 uppercase">
              <span>Canal St.</span>
              <span className="text-lime">Est. 1993</span>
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
