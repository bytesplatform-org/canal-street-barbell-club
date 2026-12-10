"use client";

import Image from "next/image";
import { useRef } from "react";
import { PHOTOS } from "../_lib/site";
import { gsap, useGSAP, MQ } from "./gsap";
import { Eyebrow } from "./ui";

/**
 * "RAW [photo] IRON": a small photo window sits between two words. As you
 * scroll, the words are pushed apart and the window opens to fill the screen,
 * then a line of copy rises over the photo.
 */
export function SplitExpand() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.8 },
        });
        tl.fromTo(
          "[data-window]",
          { clipPath: "inset(31% 39% 31% 39% round 28px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1, ease: "power2.inOut" },
        )
          .fromTo("[data-window] img", { scale: 1.45 }, { scale: 1, duration: 1, ease: "power2.inOut" }, 0)
          .to("[data-left]", { xPercent: -60, autoAlpha: 0, duration: 0.7, ease: "power2.in" }, 0.05)
          .to("[data-right]", { xPercent: 60, autoAlpha: 0, duration: 0.7, ease: "power2.in" }, 0.05)
          .fromTo("[data-shade]", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.75)
          .fromTo("[data-over] [data-l] > span", { yPercent: 140 }, { yPercent: 0, stagger: 0.08, duration: 0.45, ease: "power3.out" }, 0.9)
          .fromTo("[data-over] [data-fade]", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 1.15)
          .to({}, { duration: 0.35 });
      });
      mm.add(MQ.reduce, () => {
        gsap.set("[data-window]", { clipPath: "inset(0% 0% 0% 0%)" });
        gsap.set("[data-left], [data-right]", { autoAlpha: 0 });
        gsap.set("[data-shade]", { opacity: 1 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-[320vh] bg-ink" aria-label="Raw iron">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div data-window className="absolute inset-0 [clip-path:inset(31%_39%_31%_39%_round_28px)]" data-cursor="Scroll">
          <Image src={PHOTOS.floor.src} alt={PHOTOS.floor.alt} fill sizes="100vw" className="object-cover" />
          <div data-shade className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30 opacity-0" />
        </div>

        <p
          data-left
          className="display pointer-events-none absolute top-1/2 right-[calc(61%+2vw)] -translate-y-1/2 text-[clamp(3.5rem,13vw,15rem)] text-bone"
        >
          Raw
        </p>
        <p
          data-right
          className="display pointer-events-none absolute top-1/2 left-[calc(61%+2vw)] -translate-y-1/2 text-[clamp(3.5rem,13vw,15rem)] text-gold"
        >
          Iron
        </p>

        <div data-over className="absolute inset-x-0 bottom-0 px-5 pb-14 sm:px-10 lg:px-14 lg:pb-20">
          <div data-fade className="mb-6">
            <Eyebrow className="text-bone/70">Built for lifting, not for selfies</Eyebrow>
          </div>
          <h2 className="display max-w-[14ch] text-[clamp(3rem,8vw,8.5rem)]">
            <span data-l className="line-mask block">
              <span className="block">No gimmicks.</span>
            </span>
            <span data-l className="line-mask block">
              <span className="block">
                Just <span className="text-gold">iron</span>
              </span>
            </span>
            <span data-l className="line-mask block">
              <span className="block">& a key.</span>
            </span>
          </h2>
          <p data-fade className="mt-6 max-w-md text-base text-bone/75 sm:text-lg">
            Racks, plates and rows of machines, open every hour of every day. Come in when it suits your life, not ours.
          </p>
        </div>
      </div>
    </section>
  );
}
