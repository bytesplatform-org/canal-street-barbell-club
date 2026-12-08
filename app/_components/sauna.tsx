"use client";

import { useRef } from "react";
import { LINKS } from "../_lib/site";
import { gsap, useGSAP, MQ } from "./gsap";
import { ArrowUpRight, CTA, Eyebrow } from "./ui";

const PLANS = [
  {
    name: "5 session pack",
    price: "19.99",
    unit: "one time",
    points: ["No signup fee", "5 sauna visits", "Sauna access only", "Visits expire 8 weeks after purchase"],
    note: "For when you want to stop in for the heat now and then.",
  },
  {
    name: "1 month unlimited",
    price: "24.99",
    unit: "per month",
    points: ["No signup fee", "Unlimited sauna, 24/7", "Sauna access only", "Renews monthly, billed automatically"],
    note: "A month of unlimited sessions from the day you sign up.",
    best: true,
  },
];

const COMPARE = [
  { who: "Canal Street Barbell Club", what: "5 session pack, sauna only", lo: 19.99, hi: 19.99, tag: "Best value", us: true },
  { who: "Canal Street Barbell Club", what: "1 month unlimited, sauna only", lo: 24.99, hi: 24.99, tag: "Best value", us: true },
  { who: "Other local gym, Nelsonville", what: "Monthly membership, sauna + gym", lo: 50, hi: 65, tag: "2–3× more" },
  { who: "Athens area gym", what: "Monthly membership, sauna + gym", lo: 55, hi: 75, tag: "2–3× more" },
  { who: "Wellness or float spa, SE Ohio", what: "Single session", lo: 30, hi: 40, tag: "~2× more per visit" },
];
const MAX = 80;

const PERKS = [
  { t: "Relax", d: "Ease stress and tension" },
  { t: "Recover", d: "Speed up muscle recovery" },
  { t: "Improve", d: "Support overall wellness" },
  { t: "Anytime", d: "24/7 access on the monthly plan" },
];

const money = (n: number) => `$${n % 1 ? n.toFixed(2) : n}`;

export function Sauna() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from("[data-title] > span", {
          yPercent: 140,
          duration: 1.4,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: "[data-title]", start: "top 90%", end: "top 45%", scrub: 0.8 },
        });
        gsap.from("[data-plan]", {
          y: 140,
          rotate: (i) => (i % 2 ? 5 : -5),
          autoAlpha: 0,
          duration: 1.4,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-plans]", start: "top 95%", end: "top 40%", scrub: 0.8 },
        });
        // comparison bars grow; prices count up with them
        const rows = gsap.utils.toArray<HTMLElement>("[data-row]");
        const bars = gsap.timeline({ scrollTrigger: { trigger: "[data-compare]", start: "top 90%", end: "top 40%", scrub: 0.8 } });
        rows.forEach((row, i) => {
          const bar = row.querySelector("[data-bar]");
          const num = row.querySelector<HTMLElement>("[data-num]")!;
          const lo = Number(num.dataset.lo);
          const hi = Number(num.dataset.hi);
          const v = { p: 0 };
          bars
            .fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.out" }, i * 0.15)
            .to(
              v,
              {
                p: 1,
                duration: 1.6,
                ease: "expo.out",
                onUpdate: () => {
                  num.textContent = lo === hi ? money(+(lo * v.p).toFixed(2)) : `${money(Math.round(lo * v.p))}–${money(Math.round(hi * v.p))}`;
                },
              },
              i * 0.15,
            );
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="sauna" className="relative z-10 overflow-hidden bg-ink px-5 pt-12 pb-28 sm:px-10 lg:px-14 lg:pt-14">
      <div className="relative mx-auto max-w-[1500px]">
        <Eyebrow className="text-bone/70">Relax. Recover. Repeat.</Eyebrow>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <h2 data-title className="display flex flex-wrap gap-x-[0.2em] text-[clamp(4rem,11vw,12rem)]">
            <span className="line-mask block">
              <span className="block">Sauna</span>
            </span>
            <span className="line-mask block">
              <span className="block text-lime">only.</span>
            </span>
          </h2>
          <p className="max-w-[30ch] pb-3 text-lg text-bone/70">No gym membership needed. Sauna-only plans with no signup fee, on your schedule.</p>
        </div>

        <div data-plans className="mt-16 grid gap-4 md:grid-cols-3">
          {PLANS.map((plan) => (
            <article
              data-plan
              key={plan.name}
              className={`relative flex flex-col overflow-hidden rounded-[26px] p-7 ${plan.best ? "bg-lime text-ink" : "bg-ash/90 ring-1 ring-white/10"}`}
            >
              {plan.best && (
                <span className="absolute top-6 right-6 rounded-full bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-lime">Best value</span>
              )}
              <p className={`font-mono text-xs uppercase tracking-[0.18em] ${plan.best ? "text-ink/60" : "text-bone/50"}`}>Sauna only</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">{plan.name}</h3>
              <p className="display mt-8 text-[5.5rem] leading-none">
                <span className="align-top text-4xl">$</span>
                {plan.price}
              </p>
              <p className={`text-sm ${plan.best ? "text-ink/60" : "text-bone/50"}`}>{plan.unit}</p>
              <ul className="mt-7 space-y-2.5 text-[15px]">
                {plan.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3">
                    <span className={`rounded-full size-2.5 shrink-0 ${plan.best ? "bg-ink" : "bg-lime"}`} aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
              <p className={`mt-6 text-sm ${plan.best ? "text-ink/70" : "text-bone/60"}`}>{plan.note}</p>
              <div className="mt-auto pt-8">
                <CTA href={LINKS.join} external variant={plan.best ? "dark" : "lime"}>
                  Get started
                </CTA>
              </div>
            </article>
          ))}

          <a
            data-plan
            href={LINKS.join}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] bg-chalk p-7 text-ink"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink/50">Full club</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">Gym membership</h3>
              <p className="mt-6 max-w-[26ch] text-[15px] text-ink/70">
                Racks, machines and round-the-clock access to the whole floor, billed monthly. See current plans in the member portal.
              </p>
            </div>
            <div className="mt-10 flex items-end justify-between">
              <p className="display text-6xl leading-[0.85]">
                Join
                <br />
                the club
              </p>
              <span className="grid size-14 place-items-center rounded-full bg-ink text-lime transition-transform duration-700 ease-out-expo group-hover:scale-110 group-hover:rotate-45">
                <ArrowUpRight className="size-5" />
              </span>
            </div>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        {/* comparison */}
        <div data-compare className="mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="display text-[clamp(2.4rem,5vw,4.5rem)]">
              Compare local <span className="text-lime">sauna options</span>
            </h3>
            <p className="max-w-sm text-sm text-bone/55">
              Most local options require a full gym membership or charge $30+ for a single session.
            </p>
          </div>
          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {COMPARE.map((c) => (
              <li data-row key={c.what + c.who} className="grid items-center gap-3 py-5 md:grid-cols-[1.1fr_2fr_auto] md:gap-8">
                <div>
                  <p className={`font-medium ${c.us ? "text-lime" : ""}`}>{c.who}</p>
                  <p className="text-sm text-bone/50">{c.what}</p>
                </div>
                <div className="relative h-9 overflow-hidden rounded-full bg-white/[0.04]">
                  <div data-bar className="absolute inset-y-0 left-0 flex origin-left" style={{ width: `${(c.hi / MAX) * 100}%` }}>
                    <div className={`h-full rounded-l-full ${c.us ? "bg-lime" : "bg-bone/25"}`} style={{ width: `${(c.lo / c.hi) * 100}%` }} />
                    {c.hi > c.lo && (
                      <div className="h-full flex-1 rounded-r-full bg-[repeating-linear-gradient(135deg,rgba(239,231,216,.25)_0_6px,transparent_6px_12px)]" />
                    )}
                  </div>
                  <span data-num data-lo={c.lo} data-hi={c.hi} className={`absolute inset-y-0 right-4 flex items-center font-mono text-sm tabular-nums ${c.us ? "text-lime" : "text-bone/80"}`}>
                    {c.lo === c.hi ? money(c.lo) : `${money(c.lo)}–${money(c.hi)}`}
                  </span>
                </div>
                <p className={`text-sm font-medium md:w-40 md:text-right ${c.us ? "text-lime" : "text-bone/60"}`}>{c.tag}</p>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {PERKS.map((perk) => (
            <li key={perk.t} className="flex items-center gap-4 rounded-[20px] bg-white/[0.04] p-5 ring-1 ring-white/10">
              <span className="rounded-full grid size-12 shrink-0 place-items-center bg-lime font-mono text-xs text-ink" aria-hidden>
                {perk.t.slice(0, 2).toUpperCase()}
              </span>
              <div>
                <p className="display text-2xl">{perk.t}</p>
                <p className="text-sm text-bone/55">{perk.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
