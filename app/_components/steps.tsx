"use client";

import { useRef } from "react";
import { SAUNA_PLANS } from "../_lib/content";
import { CLUB, LINKS } from "../_lib/site";
import { gsap, useGSAP, MQ } from "./gsap";
import { ArrowUpRight, CTA, Eyebrow } from "./ui";

const STEPS = [
  {
    t: "Sign up online",
    d: "Create your membership in the member portal. It takes a few minutes.",
    link: { label: "Sign up now", href: LINKS.join, external: true },
  },
  {
    t: "Pick your plan",
    d: `A full gym membership billed monthly, or a sauna-only plan from $${SAUNA_PLANS[0].price} with no signup fee.`,
    link: { label: "See sauna plans", href: "#sauna", external: false },
  },
  {
    t: "Come in any hour",
    d: `Open 24/7 at ${CLUB.street}, Nelsonville. Before work, after a late shift or at 3 AM.`,
    link: { label: "Get directions", href: LINKS.maps, external: true },
  },
];

/**
 * How to join, in three steps. A gold rail draws across the steps as you
 * scroll and each node lights up as the rail reaches it; all scrubbed.
 */
export function Steps() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from("[data-s-title] > span > span", {
          yPercent: 140,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 80%", end: "top 30%", scrub: 0.8 },
        });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: "[data-steps]", start: "top 85%", end: "bottom 60%", scrub: 0.8 },
        });
        tl.fromTo("[data-rail]", { scaleX: 0 }, { scaleX: 1, duration: 3 }, 0);
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step, i) => {
          tl.from(step, { y: 80, autoAlpha: 0, duration: 0.9, ease: "power2.out" }, i * 0.9)
            .fromTo(
              step.querySelector("[data-node]"),
              { backgroundColor: "#242424", color: "#e4d8bd", scale: 0.8 },
              { backgroundColor: "#a9793e", color: "#0b0b0b", scale: 1, duration: 0.4 },
              i * 1.2 + 0.2,
            );
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="join"
      className="relative z-10 -mt-10 overflow-hidden rounded-t-[40px] bg-ink px-5 pt-28 pb-24 sm:px-10 lg:px-14 lg:pt-36"
      aria-labelledby="steps-title"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <div>
            <Eyebrow className="text-bone/70">How to join</Eyebrow>
            <h2 id="steps-title" data-s-title className="display mt-6 text-[clamp(3.4rem,8vw,8rem)]">
              <span className="line-mask block">
                <span className="block">Three steps.</span>
              </span>
              <span className="line-mask block">
                <span className="block text-gold">Then lift.</span>
              </span>
            </h2>
          </div>
          <CTA href={LINKS.join} external className="mb-3">
            Sign up now
          </CTA>
        </div>

        <ol data-steps className="relative mt-20 grid gap-4 md:grid-cols-3">
          {/* the rail runs behind the step nodes on wide screens */}
          <div className="pointer-events-none absolute top-7 right-[16%] left-[16%] hidden h-px bg-white/10 md:block" aria-hidden>
            <div data-rail className="h-full origin-left bg-gold" />
          </div>

          {STEPS.map((s, i) => (
            <li key={s.t} data-step className="relative flex flex-col items-center text-center">
              <span data-node className="relative z-10 grid size-14 place-items-center rounded-full bg-gold font-mono text-sm text-ink ring-8 ring-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="mt-8 flex w-full flex-1 flex-col items-center rounded-[26px] bg-ash/70 px-7 py-9 ring-1 ring-white/10">
                <h3 className="display text-4xl">{s.t}</h3>
                <p className="mt-4 max-w-[30ch] text-bone/65">{s.d}</p>
                <a
                  href={s.link.href}
                  {...(s.link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-gold"
                >
                  <span className="roll">
                    <span data-text={s.link.label}>{s.link.label}</span>
                  </span>
                  <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                  {s.link.external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
