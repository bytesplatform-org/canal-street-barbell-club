"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { SAUNA_PLANS } from "../_lib/content";
import { CLUB, LINKS, PHOTOS } from "../_lib/site";
import { gsap, useGSAP, MQ } from "./gsap";
import { ArrowUpRight, Eyebrow } from "./ui";

/* Line icons drawn with pathLength=1 so they can be stroked on. */
const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className="size-12 shrink-0 text-bone" aria-hidden>
    {children}
  </svg>
);
const p = (d: string) => <path data-draw pathLength={1} d={d} />;

const icons = {
  clock: (
    <Icon>
      {p("M24 6a18 18 0 1 0 0 36 18 18 0 1 0 0-36")}
      {p("M24 14v10l7 5")}
    </Icon>
  ),
  steam: (
    <Icon>
      {p("M14 30c-3-4 3-6 0-10s3-6 0-10")}
      {p("M24 30c-3-4 3-6 0-10s3-6 0-10")}
      {p("M34 30c-3-4 3-6 0-10s3-6 0-10")}
      {p("M8 38h32")}
    </Icon>
  ),
  plus: (
    <Icon>
      {p("M24 6v36M6 24h36")}
    </Icon>
  ),
  plate: (
    <Icon>
      {p("M4 24h40")}
      {p("M10 14v20M15 10v28M33 10v28M38 14v20")}
    </Icon>
  ),
  tag: (
    <Icon>
      {p("M6 22V8h14l22 22-14 14z")}
      {p("M14 14a1 1 0 1 0 0 .1")}
    </Icon>
  ),
  pin: (
    <Icon>
      {p("M24 42s14-12 14-23a14 14 0 1 0-28 0c0 11 14 23 14 23z")}
      {p("M24 14a5 5 0 1 0 0 10 5 5 0 1 0 0-10")}
    </Icon>
  ),
};

function Tile({ className = "", children, href }: { className?: string; children: ReactNode; href?: string }) {
  const cls = `group relative isolate overflow-hidden rounded-[22px] bg-ash/80 p-5 sm:p-6 ring-1 ring-white/5 ${className}`;
  const spot = (
    <span
      className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      style={{ background: "radial-gradient(240px circle at var(--mx,50%) var(--my,50%), rgba(169,121,62,.22), transparent 70%)" }}
      aria-hidden
    />
  );
  if (href?.startsWith("/"))
    return (
      <Link data-tile href={href} className={cls}>
        {spot}
        {children}
      </Link>
    );
  if (href)
    return (
      <a data-tile href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {spot}
        {children}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  return (
    <div data-tile className={cls}>
      {spot}
      {children}
    </div>
  );
}

export function Bento() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      // pointer spotlight on every tile
      const move = (e: PointerEvent) => {
        const t = (e.target as HTMLElement).closest<HTMLElement>("[data-tile]");
        if (!t) return;
        const r = t.getBoundingClientRect();
        t.style.setProperty("--mx", `${e.clientX - r.left}px`);
        t.style.setProperty("--my", `${e.clientY - r.top}px`);
      };
      el.addEventListener("pointermove", move);

      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: "[data-grid]", start: "top 90%", end: "center 55%", scrub: 0.8 } });
        tl.from("[data-tile]", {
          y: 90,
          rotateX: -35,
          autoAlpha: 0,
          transformOrigin: "50% 100%",
          duration: 1.3,
          ease: "expo.out",
          stagger: { each: 0.07, from: "center" },
        })
          .fromTo("[data-draw]", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut", stagger: 0.04 }, 0.3)
          .fromTo(
            "[data-center]",
            { clipPath: "inset(32% 30% 32% 30% round 200px)" },
            { clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.6, ease: "expo.inOut" },
            0,
          )
          .from("[data-center] img", { scale: 1.5, duration: 2, ease: "expo.out" }, 0)
          .from("[data-crest]", { scale: 0.55, rotate: -40, autoAlpha: 0, duration: 1.3, ease: "expo.out" }, 0.6);

        // the crest drifts against the photo while scrolling
        gsap.to("[data-mono]", {
          yPercent: -8,
          ease: "none",
          scrollTrigger: { trigger: "[data-grid]", start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      return () => el.removeEventListener("pointermove", move);
    },
    { scope: root },
  );

  return (
    <section ref={root} id="amenities" className="relative z-10 rounded-b-[40px] bg-chalk px-3 pt-28 pb-16 text-ink sm:px-5 lg:pt-36">
      <div className="mx-auto mb-12 flex max-w-[1500px] flex-wrap items-end justify-between gap-6 px-2 sm:px-5 lg:px-9">
        <div>
          <Eyebrow className="text-ink/60">What&apos;s inside</Eyebrow>
          <h2 className="display mt-5 text-[clamp(3rem,7vw,7rem)]">
            Everything <span className="rounded-xl bg-gold px-2">you need.</span>
            <br />
            Nothing you don&apos;t.
          </h2>
        </div>
        <p className="max-w-sm text-ink/60">
          A full gym floor, a 24/7 sauna and personal training under one roof on Canal Street, with simple monthly memberships. Tanning is coming soon.
        </p>
      </div>

      <div data-grid className="mx-auto grid max-w-[1500px] gap-3 rounded-[32px] bg-ink p-3 text-bone [perspective:1400px] sm:grid-cols-2 lg:grid-cols-6 lg:grid-rows-[repeat(3,minmax(170px,auto))]">
        {/* left column */}
        <Tile className="flex items-start gap-5 lg:col-span-2">
          {icons.clock}
          <div>
            <p className="text-xl leading-tight font-medium sm:text-2xl">Open 24/7, all year.</p>
            <p className="mt-2 text-sm text-bone/60">Before work, after the late shift or at 3 AM. Members train on their own clock.</p>
          </div>
        </Tile>
        <Tile className="flex items-start gap-5 lg:col-span-2 lg:row-start-2">
          {icons.plus}
          <div>
            <p className="text-xl leading-tight font-medium sm:text-2xl">Monthly memberships.</p>
            <p className="mt-2 text-sm text-bone/60">Sign up online through the member portal in a few minutes.</p>
          </div>
        </Tile>
        <Tile className="flex items-end lg:row-start-3">
          <p className="display text-[5.5rem] leading-[0.8] text-gold">
            <span className="block text-sm font-normal tracking-[0.2em] text-bone/60 font-mono normal-case">Est.</span>
            {CLUB.founded}
          </p>
        </Tile>
        <Tile className="flex items-end lg:row-start-3">
          <div className="flex items-end gap-4">
            {icons.plate}
            <p className="text-lg leading-tight font-medium">Free weights & power racks</p>
          </div>
        </Tile>

        {/* centre photo with monogram */}
        <div
          data-tile
          className="relative min-h-[420px] overflow-hidden rounded-[22px] sm:col-span-2 lg:col-span-2 lg:col-start-3 lg:row-span-3 lg:row-start-1"
          data-cursor="1993"
        >
          <div data-center className="absolute inset-0">
            <Image src={PHOTOS.hexRoom.src} alt={PHOTOS.hexRoom.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-ink/20 via-transparent to-ink/50" />
          </div>
          {/* club crest over a darkened photo */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(14,14,14,.15),rgba(14,14,14,.72)_70%)]" />
          <div data-mono className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div data-crest className="relative w-[64%] max-w-[340px]">
              <Image src="/brand/logo-color.png" alt="Canal Street Barbell Club crest" width={900} height={825} sizes="340px" className="relative h-auto w-full drop-shadow-[0_18px_40px_rgba(0,0,0,.55)]" />
            </div>
          </div>
        </div>

        {/* right column */}
        <Tile className="flex flex-col items-center justify-center gap-3 text-center lg:col-start-5">
          {icons.steam}
          <p className="text-xl font-medium">Sauna</p>
        </Tile>
        <Tile href="/contact" className="flex items-center justify-center text-center lg:col-start-6">
          <p className="text-xl leading-tight font-medium">
            Personal
            <br />
            training
          </p>
        </Tile>
        <Tile href={LINKS.shop} className="flex items-start gap-5 lg:col-span-2 lg:col-start-5 lg:row-start-2">
          {icons.tag}
          <div className="flex-1">
            <p className="text-xl leading-tight font-medium sm:text-2xl">Club merch.</p>
            <p className="mt-2 text-sm text-bone/60">Wear the Canal Street mark. Order from the member shop.</p>
          </div>
          <ArrowUpRight className="size-5 text-gold transition-transform duration-500 group-hover:rotate-45" />
        </Tile>
        <Tile className="flex items-end lg:col-start-5 lg:row-start-3">
          <p className="text-lg leading-tight font-medium">
            Sauna-only plans
            <br />
            <span className="text-gold">{`from $${SAUNA_PLANS[0].price}`}</span>
          </p>
        </Tile>
        <a
          data-tile
          href={LINKS.maps}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-end justify-between overflow-hidden rounded-[22px] bg-gold p-5 text-ink sm:p-6 lg:col-start-6 lg:row-start-3"
        >
          <p className="display text-4xl leading-[0.85]">
            710
            <br />
            Canal St
          </p>
          <span className="grid size-9 place-items-center rounded-full bg-ink text-gold transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight className="size-4" />
          </span>
          <span className="sr-only">Directions (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
