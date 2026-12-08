"use client";

import Image from "next/image";
import { useRef } from "react";
import { LINKS } from "../_lib/site";
import { gsap, useGSAP, MQ } from "./gsap";
import { CTA, Eyebrow } from "./ui";

const RING = "Canal Street Barbell Club • Est. 1993 • Nelsonville, Ohio • ";

/**
 * A lime panel that bursts open from a circle out of the light gallery, with
 * the club mark as a spinning stamp that leans toward the pointer.
 */
export function Merch() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          "[data-panel]",
          { clipPath: "circle(9% at 50% 55%)" },
          { clipPath: "circle(110% at 50% 55%)", ease: "power2.inOut", scrollTrigger: { trigger: el, start: "top 85%", end: "top 5%", scrub: 0.6 } },
        );
        gsap.from("[data-m-title] > span > span", {
          yPercent: 140,
          stagger: 0.1,
          duration: 1.3,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 45%", end: "top 5%", scrub: 0.8 },
        });
        const spin = gsap.to("[data-ring]", { rotate: 360, duration: 24, repeat: -1, ease: "none" });
        gsap.to("[data-ring-wrap]", {
          rotate: 220,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });

        // the stamp leans toward the pointer
        const stamp = el.querySelector<HTMLElement>("[data-stamp]")!;
        const rx = gsap.quickTo(stamp, "rotateX", { duration: 0.8, ease: "power3" });
        const ry = gsap.quickTo(stamp, "rotateY", { duration: 0.8, ease: "power3" });
        const move = (e: PointerEvent) => {
          const r = stamp.getBoundingClientRect();
          ry(((e.clientX - (r.left + r.width / 2)) / r.width) * 26);
          rx((-(e.clientY - (r.top + r.height / 2)) / r.height) * 26);
        };
        el.addEventListener("pointermove", move);
        return () => {
          spin.kill();
          el.removeEventListener("pointermove", move);
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="merch" className="relative z-10 bg-chalk" aria-labelledby="merch-title">
      <div data-panel className="relative overflow-hidden bg-lime text-ink [clip-path:circle(110%_at_50%_55%)]">
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 px-6 py-28 sm:px-10 lg:grid-cols-2 lg:px-14 lg:py-36">
          <div>
            <Eyebrow className="text-ink/60 [&>span]:bg-ink">Club merch</Eyebrow>
            <h2 id="merch-title" data-m-title className="display mt-6 text-[clamp(4rem,10vw,10rem)]">
              <span className="line-mask block">
                <span className="block">Wear</span>
              </span>
              <span className="line-mask block">
                <span className="block">the club.</span>
              </span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-ink/70">
              Rep the Canal Street mark in the gym, around Nelsonville and everywhere in between. Club gear is available in our online shop.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <CTA href={LINKS.shop} external variant="dark">
                Shop merch
              </CTA>
              <CTA href={LINKS.join} external variant="light" icon={false}>
                Become a member
              </CTA>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[560px] [perspective:1000px]" data-cursor="Shop">
            <div data-ring-wrap className="absolute inset-0">
              <svg data-ring viewBox="0 0 400 400" className="size-full" aria-hidden>
                <defs>
                  <path id="merch-ring" d="M200 200m-178 0a178 178 0 1 1 356 0a178 178 0 1 1-356 0" />
                </defs>
                <text className="font-mono" fontSize="17" fill="#0e0e0e">
                  <textPath href="#merch-ring" textLength={1110} lengthAdjust="spacing">
                    {RING.toUpperCase()}
                  </textPath>
                </text>
              </svg>
            </div>
            <a
              data-stamp
              href={LINKS.shop}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-[14%] grid place-items-center rounded-full bg-ink shadow-[0_40px_80px_-20px_rgba(11,10,8,.55)] [transform-style:preserve-3d]"
            >
              <Image src="/brand/logo-white.png" alt="Canal Street Barbell Club logo" width={900} height={825} className="w-[78%] h-auto [transform:translateZ(40px)]" />
              <span className="sr-only">Shop merch (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
