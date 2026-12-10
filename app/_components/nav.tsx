"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger, MQ } from "./gsap";
import { afterIntro } from "../_lib/intro";
import { LINKS, NAV } from "../_lib/site";
import { CTA } from "./ui";

/**
 * Sits on top of the hero like the reference, then splits into three small
 * frosted capsules (crest, links, actions) once the hero is gone, hiding while you scroll down and
 * coming back when you scroll up. On small screens a full-screen menu.
 */
export function Nav() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.set(el, { yPercent: -120 });
        const stop = afterIntro(() => gsap.to(el, { yPercent: 0, duration: 1.1, ease: "expo.out", delay: 0.6 }));
        const st = ScrollTrigger.create({
          start: () => window.innerHeight * 0.9,
          end: "max",
          onToggle: (self) => el.classList.toggle("is-solid", self.isActive),
          onUpdate: (self) => {
            if (!self.isActive) return;
            gsap.to(el, { yPercent: self.direction === 1 ? -130 : 0, duration: 0.5, ease: "power3.out", overwrite: "auto" });
          },
        });
        return () => {
          stop();
          st.kill();
        };
      });
    },
    { scope: root },
  );

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", open);
  }, [open]);

  return (
    <>
      <header ref={root} className="group/nav fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-7 sm:pt-6">
        <nav
          aria-label="Main"
          className="mx-auto flex items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]"
        >
          {/* over the hero these groups float bare; once scrolled each becomes its own glass capsule */}
          <Link href="/" className="flex items-center justify-self-start rounded-full p-1.5 transition-[background-color,box-shadow,backdrop-filter] duration-500 group-[.is-solid]/nav:bg-ink/90 group-[.is-solid]/nav:shadow-[0_10px_40px_-12px_rgba(0,0,0,.55)] group-[.is-solid]/nav:ring-1 group-[.is-solid]/nav:ring-white/10 group-[.is-solid]/nav:backdrop-blur-xl" aria-label="Canal Street Barbell Club, home">
            <Image src="/brand/logo-color.png" alt="" width={900} height={825} className="h-11 w-auto" />
            <span className="display hidden max-w-[140px] overflow-hidden pl-3 text-xl leading-none tracking-wide whitespace-nowrap transition-[max-width,opacity,padding] duration-500 group-[.is-solid]/nav:max-w-0 group-[.is-solid]/nav:pl-0 group-[.is-solid]/nav:opacity-0 sm:block">
              Canal St.
              <br />
              <span className="text-gold">Barbell</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-8 rounded-full px-7 py-3.5 text-sm lg:flex transition-[background-color,box-shadow,backdrop-filter] duration-500 group-[.is-solid]/nav:bg-ink/90 group-[.is-solid]/nav:shadow-[0_10px_40px_-12px_rgba(0,0,0,.55)] group-[.is-solid]/nav:ring-1 group-[.is-solid]/nav:ring-white/10 group-[.is-solid]/nav:backdrop-blur-xl">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="group relative inline-block py-1 text-bone/80 transition-colors hover:text-bone aria-[current=page]:text-gold"
                >
                  <span className="roll">
                    <span data-text={item.label}>{item.label}</span>
                  </span>
                  {"soon" in item && (
                    <span className="ml-1.5 rounded-full bg-gold/15 px-1.5 py-0.5 align-middle font-mono text-[9px] tracking-[0.14em] text-gold uppercase">Soon</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 justify-self-end rounded-full p-1.5 transition-[background-color,box-shadow,backdrop-filter] duration-500 group-[.is-solid]/nav:bg-ink/90 group-[.is-solid]/nav:shadow-[0_10px_40px_-12px_rgba(0,0,0,.55)] group-[.is-solid]/nav:ring-1 group-[.is-solid]/nav:ring-white/10 group-[.is-solid]/nav:backdrop-blur-xl">
            <a
              href={LINKS.shop}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden px-4 py-2 text-sm text-bone/80 hover:text-bone sm:inline-block"
            >
              <span className="roll">
                <span data-text="Shop merch">Shop merch</span>
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <CTA href={LINKS.join} external variant="light" icon={false} className="hidden !py-2.5 sm:inline-flex">
              Sign up now
            </CTA>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center rounded-full bg-bone text-ink lg:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span className="relative block h-3 w-5" aria-hidden>
                <span className={`absolute left-0 h-0.5 w-full bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-0.5 w-full bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col justify-end bg-ink px-6 pb-10 transition-[clip-path] duration-700 ease-in-out-quart lg:hidden ${open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"}`}
        aria-hidden={!open}
      >
        <ul className="space-y-1">
          {NAV.map((item, i) => (
            <li key={item.href} className="line-mask">
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className={`display block text-[14vw] transition-transform aria-[current=page]:text-gold duration-700 ease-out-expo ${open ? "translate-y-0" : "translate-y-full"}`}
                style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
              >
                {item.label}
                {"soon" in item && <span className="ml-3 align-middle font-mono text-sm tracking-[0.14em] text-gold uppercase">Soon</span>}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <CTA href={LINKS.join} external tabIndex={open ? 0 : -1}>
            Sign up now
          </CTA>
          <CTA href={LINKS.shop} external variant="glass" tabIndex={open ? 0 : -1}>
            Shop merch
          </CTA>
        </div>
      </div>
    </>
  );
}
