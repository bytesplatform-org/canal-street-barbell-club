"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LINKS, PHOTOS } from "../_lib/site";
import { gsap, useGSAP, MQ, SplitText } from "./gsap";
import { ArrowLeft, ArrowRight, ArrowUpRight, Chip, CTA } from "./ui";

const ZONES = [
  { ...PHOTOS.racks, name: "Power zone", caption: "Racks, bars and plates for squats, presses and pulls." },
  { ...PHOTOS.floor, name: "Machine floor", caption: "Row after row of pin-loaded machines." },
  { ...PHOTOS.roomIron, name: "Free weights", caption: "Benches, bars and plate trees for pressing days." },
  { ...PHOTOS.saunaOutside, name: "The sauna", caption: "A wooden sauna on the gym floor, open 24/7 for members." },
];

/** Which slot a zone sits in for a given active index (see .zone-card in globals.css). */
const slotOf = (i: number, index: number) => (i - index + ZONES.length) % ZONES.length;

/**
 * A sliding track: the big card shrinks away into the bottom-left corner while
 * the small card grows and slides over to take its place, and the next card
 * slides in from the right edge into the small slot. Reversed for "previous".
 */
function ZoneTrack({ index, prev }: { index: number; prev: number }) {
  return (
    <div className="zone-track">
      {ZONES.map((z, i) => {
        const slot = slotOf(i, index);
        const was = slotOf(i, prev);
        // recycled cards jump between the hidden slots instead of crossing the frame
        const instant = (was === 3 && slot === 2) || (was === 2 && slot === 3);
        return (
          <div key={z.src} data-slot={slot} data-instant={instant || undefined} aria-hidden={slot > 1} className="zone-card bg-ash">
            <Image
              src={z.src}
              alt={z.alt}
              fill
              sizes="(min-width: 1024px) 30vw, 90vw"
              className={`object-cover transition-transform duration-[1100ms] ease-in-out-quart ${slot === 3 ? "scale-110" : "scale-100"}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
            <span className="absolute top-4 left-4 rounded-full bg-chalk px-4 py-1.5 text-sm font-medium whitespace-nowrap text-ink">{z.name}</span>
            <p
              className={`absolute bottom-5 left-5 w-[16ch] text-lg leading-tight font-medium text-white transition-all duration-700 ${slot <= 1 ? "translate-y-0 opacity-100 delay-500" : "translate-y-6 opacity-0"}`}
            >
              {z.caption}
            </p>
            <span
              className={`absolute right-5 bottom-5 grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-opacity duration-500 ${slot === 0 ? "opacity-100 delay-500" : "opacity-0"}`}
            >
              <ArrowUpRight className="size-4" />
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function Club() {
  const root = useRef<HTMLElement>(null);
  const [{ index, prev }, setNav] = useState({ index: 0, prev: 0 });
  const step = (dir: 1 | -1) => setNav((n) => ({ index: (n.index + dir + ZONES.length) % ZONES.length, prev: n.index }));

  // advance every 3s; any change (auto or an arrow click) restarts the countdown
  useEffect(() => {
    const id = setTimeout(() => setNav((n) => ({ index: (n.index + 1) % ZONES.length, prev: n.index })), 3000);
    return () => clearTimeout(id);
  }, [index]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // statement lights up word by word as it scrolls through
        const split = SplitText.create("[data-statement]", { type: "words", wordsClass: "word" });
        gsap.fromTo(
          split.words,
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: "[data-statement]", start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
        // highlighter sweep behind the key phrase
        gsap.fromTo(
          "[data-mark]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "expo.inOut",
            duration: 1.2,
            scrollTrigger: { trigger: "[data-statement]", start: "top 60%", end: "top 30%", scrub: 0.8 },
          },
        );
        gsap.from("[data-zones] > *", {
          y: 120,
          rotate: (i) => (i ? 6 : -4),
          autoAlpha: 0,
          duration: 1.4,
          ease: "expo.out",
          stagger: 0.15,
          scrollTrigger: { trigger: "[data-zones]", start: "top 95%", end: "top 40%", scrub: 0.8 },
        });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="club"
      className="relative z-10 rounded-[36px] bg-chalk px-5 pt-24 pb-28 text-ink shadow-[0_-30px_80px_rgba(0,0,0,.35)] sm:px-10 lg:px-14 lg:pt-32"
    >
      <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-10">
        <div className="flex flex-col justify-between gap-10">
          <Chip className="self-start text-ink">The club</Chip>
          <div>
            <p data-statement className="text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.08] font-semibold tracking-tight text-balance">
              Welcome to Canal Street Barbell Club. First opened in 1993, reborn in 2026 and now open{" "}
              <span className="relative isolate inline-block whitespace-nowrap">
                <span data-mark className="absolute inset-x-[-0.12em] inset-y-[0.08em] -z-10 origin-left rounded-md bg-gold" aria-hidden />
                <span className="relative">24 hours a day</span>
              </span>{" "}
              with a 24/7 sauna, personal training and real iron.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <CTA href={LINKS.join} external>
                Sign up now
              </CTA>
              <CTA href="#amenities" variant="dark" icon={false}>
                What&apos;s inside
              </CTA>
            </div>
          </div>
        </div>

        <div data-zones className="zones relative">
          <ZoneTrack index={index} prev={prev} />
          <div className="zone-controls">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-xs tracking-[0.2em] text-ink/50 tabular-nums">
                0{index + 1} <span className="text-ink/25">/ 0{ZONES.length}</span>
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  data-magnetic
                  className="grid size-12 place-items-center rounded-full border border-ink/40 transition-colors hover:bg-ink hover:text-chalk"
                  aria-label="Previous zone"
                >
                  <ArrowLeft />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  data-magnetic
                  className="grid size-12 place-items-center rounded-full bg-ink text-chalk transition-colors hover:bg-gold hover:text-ink"
                  aria-label="Next zone"
                >
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
