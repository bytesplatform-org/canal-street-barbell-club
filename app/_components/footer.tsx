"use client";

import Link from "next/link";
import { useRef } from "react";
import { CLUB, LINKS, MORE, NAV } from "../_lib/site";
import { gsap, useGSAP, MQ } from "./gsap";
import { scrollToTarget } from "./smooth-scroll";
import { ArrowUpRight, CTA, Eyebrow } from "./ui";

const WORD = "Canal Street";

export function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // the footer rises out from under the page above
        gsap.fromTo("[data-inner]", { yPercent: -35 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: true } });
        gsap.from("[data-ch]", {
          yPercent: 140,
          rotate: (i) => (i % 2 ? 8 : -8),
          stagger: { each: 0.035, from: "center" },
          duration: 1.3,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 75%", end: "bottom bottom", scrub: 0.8 },
        });
        gsap.from("[data-f-title] > span > span", {
          yPercent: 140,
          stagger: 0.1,
          duration: 1.3,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%", end: "top 30%", scrub: 0.8 },
        });
      });
    },
    { scope: root },
  );

  const cols = [
    {
      h: "Visit",
      body: (
        <a href={LINKS.maps} target="_blank" rel="noopener noreferrer" className="group inline-flex items-start gap-2 hover:text-lime">
          <span>
            {CLUB.street}
            <br />
            {CLUB.city}
          </span>
          <ArrowUpRight className="mt-1 size-3.5 transition-transform group-hover:rotate-45" />
          <span className="sr-only">Directions (opens in a new tab)</span>
        </a>
      ),
    },
    {
      h: "Call",
      body: (
        <a href={LINKS.phone} className="hover:text-lime">
          {CLUB.phone}
        </a>
      ),
    },
    { h: "Hours", body: <span>Open 24 hours, 7 days a week</span> },
    {
      h: "Follow",
      body: (
        <a href={LINKS.facebook} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 hover:text-lime">
          Facebook <ArrowUpRight className="size-3.5 transition-transform group-hover:rotate-45" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ),
    },
  ];

  return (
    <footer ref={root} id="contact" className="relative overflow-hidden bg-ink">
      <div data-inner className="px-5 pt-28 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-wrap items-end justify-between gap-10">
            <div>
              <Eyebrow className="text-bone/60">Nelsonville, Ohio</Eyebrow>
              <h2 data-f-title className="display mt-6 text-[clamp(3.6rem,9vw,9rem)]">
                <span className="line-mask block">
                  <span className="block">Your key</span>
                </span>
                <span className="line-mask block">
                  <span className="block text-lime">is waiting.</span>
                </span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <CTA href={LINKS.join} external>
                Sign up now
              </CTA>
              <CTA href={LINKS.shop} external variant="glass">
                Shop merch
              </CTA>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-8 border-t border-white/10 pt-10 md:grid-cols-4">
            {cols.map((c) => (
              <div key={c.h}>
                <p className="font-mono text-[11px] tracking-[0.2em] text-bone/40 uppercase">{c.h}</p>
                <div className="mt-3 text-lg leading-snug">{c.body}</div>
              </div>
            ))}
          </div>

          <nav aria-label="All pages" className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-8 text-sm text-bone/60">
            {[...NAV, ...MORE].map((p) => (
              <Link key={p.href} href={p.href} className="hover:text-lime">
                {p.label}
              </Link>
            ))}
          </nav>
        </div>

        <p
          data-word
          aria-label={WORD}
          className="display mt-16 flex justify-center overflow-hidden text-[clamp(4rem,17.5vw,22rem)] leading-[0.8] whitespace-pre text-bone select-none"
        >
          {WORD.split("").map((ch, i) => (
            <span
              key={i}
              data-ch
              aria-hidden
              className="inline-block transition-[color,translate] duration-500 ease-out-expo hover:-translate-y-[6%] hover:text-lime"
            >
              {ch}
            </span>
          ))}
        </p>

        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6 text-sm text-bone/45">
          <p>© {CLUB.name}. Est. {CLUB.founded}.</p>
          <button type="button" onClick={() => scrollToTarget("#top")} className="group inline-flex items-center gap-2 hover:text-bone">
            <span className="roll">
              <span data-text="Back to top">Back to top</span>
            </span>
            <span aria-hidden>↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
