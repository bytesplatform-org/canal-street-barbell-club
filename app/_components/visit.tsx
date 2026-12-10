"use client";

import { useRef } from "react";
import { CLUB, LINKS } from "../_lib/site";
import { gsap, useGSAP, MQ } from "./gsap";
import { CTA, Eyebrow } from "./ui";

const MAP_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(`${CLUB.street}, ${CLUB.city}`)}&z=15&output=embed`;

const DETAILS = [
  { h: "Address", body: `${CLUB.street}\n${CLUB.city}` },
  { h: "Hours", body: "Open 24/7\nEvery day of the year" },
  { h: "Phone", body: CLUB.phone, href: LINKS.phone },
  { h: "Est.", body: `${CLUB.founded}\nReborn in ${CLUB.reopened}` },
];

/**
 * Where to find the club: the details on the left, a dark map that opens
 * out of a small window on the right as you scroll.
 */
export function Visit() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from("[data-v-title] > span > span", {
          yPercent: 140,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 80%", end: "top 30%", scrub: 0.8 },
        });
        gsap.from("[data-detail]", {
          y: 50,
          autoAlpha: 0,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger: "[data-details]", start: "top 90%", end: "top 50%", scrub: 0.8 },
        });
        gsap.fromTo(
          "[data-map]",
          { clipPath: "inset(18% 22% 18% 22% round 200px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            ease: "power2.inOut",
            scrollTrigger: { trigger: "[data-map]", start: "top 95%", end: "center 55%", scrub: 0.8 },
          },
        );
        gsap.from("[data-pin]", {
          scale: 0,
          ease: "back.out(2)",
          scrollTrigger: { trigger: "[data-map]", start: "center 75%", end: "center 55%", scrub: 0.8 },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="visit" className="relative z-10 bg-ink px-5 pt-16 pb-32 sm:px-10 lg:px-14" aria-labelledby="visit-title">
      <div className="mx-auto grid max-w-[1500px] items-center gap-12 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <Eyebrow className="text-bone/70">Visit the club</Eyebrow>
          <h2 id="visit-title" data-v-title className="display mt-6 text-[clamp(3.4rem,7vw,7rem)]">
            <span className="line-mask block">
              <span className="block">Find us on</span>
            </span>
            <span className="line-mask block">
              <span className="block text-gold">Canal Street.</span>
            </span>
          </h2>

          <dl data-details className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/10 pt-10">
            {DETAILS.map((d) => (
              <div key={d.h} data-detail>
                <dt className="font-mono text-[11px] tracking-[0.2em] text-bone/40 uppercase">{d.h}</dt>
                <dd className="mt-2 text-lg leading-snug whitespace-pre-line">
                  {d.href ? (
                    <a href={d.href} className="underline decoration-gold/60 underline-offset-4 hover:decoration-gold">
                      {d.body}
                    </a>
                  ) : (
                    d.body
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <CTA href={LINKS.maps} external>
              Get directions
            </CTA>
            <CTA href={LINKS.phone} variant="glass" icon={false}>
              {`Call ${CLUB.phone}`}
            </CTA>
          </div>
        </div>

        <div data-map className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-coal ring-1 ring-white/10 lg:aspect-[5/4]">
          {/* inverted + desaturated so the map sits in the black/gold palette */}
          <iframe
            src={MAP_SRC}
            title={`Map showing ${CLUB.name} at ${CLUB.street}, ${CLUB.city}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0 [filter:invert(0.92)_hue-rotate(180deg)_grayscale(1)_contrast(0.9)]"
          />
          <a
            data-pin
            href={LINKS.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-5 left-5 flex items-center gap-3 rounded-full bg-gold py-2 pr-5 pl-2 text-ink shadow-[0_12px_30px_-10px_rgba(0,0,0,.6)]"
          >
            <span className="grid size-9 place-items-center rounded-full bg-ink text-gold" aria-hidden>
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
              </svg>
            </span>
            <span className="text-sm font-semibold">{`${CLUB.street}, Nelsonville`}</span>
            <span className="sr-only">(opens Google Maps in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
