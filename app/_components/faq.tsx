"use client";

import { useId, useRef, useState } from "react";
import { CLUB, LINKS } from "../_lib/site";
import { gsap, useGSAP, MQ } from "./gsap";
import { CTA, Eyebrow } from "./ui";

const QA = [
  {
    q: "Are you really open 24/7?",
    a: "Yes. The club is open 24 hours a day, every day of the year, so you can train before work, after a late shift or at 3 AM.",
  },
  {
    q: "Can I use the sauna without a gym membership?",
    a: "Yes. Sauna-only plans start at $19.99 for a 5 session pack (visits expire 8 weeks after purchase), or $24.99 a month for unlimited sessions. Neither has a signup fee.",
  },
  {
    q: "How do I sign up?",
    a: "Online, through the member portal. It only takes a few minutes, and current membership plans are listed there.",
  },
  {
    q: "Do you have tanning?",
    a: `Yes, there's a tanning bed on site. Call the club on ${CLUB.phone} for current tanning options.`,
  },
  {
    q: "Where can I buy club merch?",
    a: "In the member shop online. Wear the Canal Street mark in the gym or out of it.",
  },
  {
    q: "Where are you?",
    a: `${CLUB.street}, ${CLUB.city}. The club has been on Canal Street since ${CLUB.founded}.`,
  },
];

/** Straight answers to the questions people ask before joining. One open at a time. */
export function Faq() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);
  const id = useId();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from("[data-q-title] > span > span", {
          yPercent: 140,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 80%", end: "top 30%", scrub: 0.8 },
        });
        gsap.from("[data-qa]", {
          y: 60,
          autoAlpha: 0,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: { trigger: "[data-qas]", start: "top 90%", end: "center 60%", scrub: 0.8 },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="faq" className="bg-chalk px-5 pt-28 pb-12 text-ink sm:px-10 lg:px-14 lg:pt-36" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow className="text-ink/60">Questions</Eyebrow>
          <h2 id="faq-title" data-q-title className="display mt-6 text-[clamp(3.4rem,7vw,7rem)]">
            <span className="line-mask block">
              <span className="block">Good</span>
            </span>
            <span className="line-mask block">
              <span className="block">questions.</span>
            </span>
          </h2>
          <p className="mt-6 max-w-sm text-lg text-ink/65">Anything else, call the club and ask.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CTA href={LINKS.phone} variant="dark" icon={false}>
              {`Call ${CLUB.phone}`}
            </CTA>
          </div>
        </div>

        <ul data-qas className="divide-y divide-ink/10 border-y border-ink/10">
          {QA.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} data-qa>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-${i}`}
                    className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                  >
                    <span className="text-xl font-semibold tracking-tight sm:text-2xl">{item.q}</span>
                    <span
                      className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-500 ${isOpen ? "bg-lime text-ink" : "bg-ink/5 text-ink group-hover:bg-ink/10"}`}
                      aria-hidden
                    >
                      <span className="relative block size-3.5">
                        <span className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 rounded bg-current" />
                        <span
                          className={`absolute top-0 left-1/2 h-full w-0.5 -translate-x-1/2 rounded bg-current transition-transform duration-500 ease-out-expo ${isOpen ? "scale-y-0" : ""}`}
                        />
                      </span>
                    </span>
                  </button>
                </h3>
                {/* grid-rows 0fr → 1fr animates the height without measuring */}
                <div
                  id={`${id}-${i}`}
                  role="region"
                  className={`grid transition-[grid-template-rows] duration-700 ease-out-expo ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className={`max-w-[60ch] pb-8 text-lg text-ink/65 transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0"}`}>{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
