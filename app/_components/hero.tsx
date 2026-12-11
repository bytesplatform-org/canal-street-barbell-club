"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { startHeroPhoto, type HeroPhotoControls } from "../_gl/hero-photo";
import { afterIntro } from "../_lib/intro";
import { SAUNA_PLANS } from "../_lib/content";
import { CLUB, LINKS, PHOTOS } from "../_lib/site";
import { gsap, useGSAP, MQ } from "./gsap";
import { ArrowLeft, ArrowRight, ArrowUpRight, CTA } from "./ui";

const NOTES = [
  "Your key works at 3 AM. So does the squat rack. Train on your own clock.",
  "Sauna after leg day. Your muscles will thank you for the heat.",
  "Personal training at the club. Call to book a session with a coach.",
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const controls = useRef<HeroPhotoControls>({ reveal: 0, exit: 0 });
  const [note, setNote] = useState(0);
  const [glReady, setGlReady] = useState(false);

  useGSAP(
    () => {
      const el = root.current!;
      const c = controls.current;
      const img = el.querySelector<HTMLImageElement>("[data-photo] img")!;
      const stop = startHeroPhoto(canvas.current!, img, c, {
        onReady: () => setGlReady(true),
        onFail: () => setGlReady(false),
      });

      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.set("[data-line] > span", { yPercent: 140 });
        gsap.set("[data-rise]", { y: 30, autoAlpha: 0 });
        gsap.set("[data-card]", { y: 70, autoAlpha: 0, rotateX: -22, transformOrigin: "50% 100%" });

        // afterIntro fires from inside the loader's gsap context, so resolve
        // our own elements here rather than passing bare selector strings
        const q = gsap.utils.selector(el);
        let settled = false; // true once the intro has finished
        const stopIntro = afterIntro(() => {
          const tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: () => (settled = true) });
          tl.to(c, { reveal: 1, duration: 2.4, ease: "power2.out" }, 0)
            .to(q("[data-line] > span"), { yPercent: 0, duration: 1.3, stagger: 0.1 }, 0.45)
            .to(q("[data-rise]"), { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.08 }, 0.85)
            .to(q("[data-card]"), { y: 0, autoAlpha: 1, rotateX: 0, duration: 1.3, stagger: 0.1 }, 1.0);
        });

        // leaving: the photo pushes in and dims, the frame sinks back, the copy lifts away.
        // Cards fade one by one (never their shared parent): opacity or a transform
        // left on an ancestor turns it into a backdrop root and the glass card
        // loses its blur. Back at the top, every leftover inline style is cleared.
        const exitTargets = q("[data-frame], [data-copy], [data-card]");
        const out = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
            onUpdate: (self) => {
              if (settled && self.progress < 0.002) gsap.set(exitTargets, { clearProps: "transform,opacity,visibility,borderRadius" });
            },
          },
        });
        out.to(c, { exit: 1, ease: "none" }, 0)
          .to(q("[data-frame]"), { scale: 0.92, borderRadius: 48, ease: "none" }, 0)
          .to(q("[data-copy]"), { yPercent: -40, autoAlpha: 0, ease: "none" }, 0)
          .to(q("[data-card]"), { yPercent: 30, autoAlpha: 0, ease: "none" }, 0);

        return () => stopIntro();
      });
      mm.add(MQ.reduce, () => {
        c.reveal = 1;
      });

      return () => stop();
    },
    { scope: root },
  );

  const step = (dir: 1 | -1) => setNote((n) => (n + dir + NOTES.length) % NOTES.length);

  // advance every 3s; any change (auto or a click) restarts the countdown
  useEffect(() => {
    const id = setTimeout(() => setNote((n) => (n + 1) % NOTES.length), 3000);
    return () => clearTimeout(id);
  }, [note]);

  return (
    <section ref={root} id="top" className="sticky top-0 h-svh min-h-[640px] bg-chalk p-2 sm:p-3" aria-label="Welcome">
      <div data-frame className="relative h-full overflow-hidden rounded-[22px] bg-ink sm:rounded-[28px] [perspective:1200px]">
        <div data-photo className={`absolute inset-0 transition-opacity duration-700 ${glReady ? "opacity-0" : "opacity-100"}`}>
          <Image
            src="/images/hero-racks.jpg"
            alt="Two black power racks in front of the mirror wall under the hexagon lights, with the club logo mat on the floor"
            fill
            sizes="100vw"
            loading="eager"
            preload
            fetchPriority="high"
            className="object-cover object-[55%_55%]"
          />
        </div>
        <canvas ref={canvas} className="absolute inset-0 size-full" aria-hidden />
        {/* the photo is bright (white walls, lit ceiling), so shade behind the headline and the cards */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/10" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-ink/75 to-transparent" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/80 to-transparent" aria-hidden />

        <div data-copy className="absolute inset-x-0 top-[17%] px-5 sm:top-[19%] sm:px-10 lg:px-14">
          <h1 className="text-[clamp(2.6rem,5.4vw,5.9rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-bone">
            <span data-line className="line-mask block">
              <span className="block">Lift heavier.</span>
            </span>
            <span data-line className="line-mask block">
              <span className="block">Sweat it out.</span>
            </span>
            <span data-line className="line-mask block">
              <span className="block">Open 24/7.</span>
            </span>
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span data-rise>
              <CTA href={LINKS.join} external>
                Sign up now
              </CTA>
            </span>
            <span data-rise>
              <CTA href="#club" variant="glass" icon={false} className="!bg-white/[0.08]">
                More about the club
              </CTA>
            </span>
          </div>
        </div>

        <div
          data-cards
          className="absolute inset-x-3 bottom-3 grid grid-cols-1 gap-3 sm:inset-x-5 sm:bottom-5 md:grid-cols-3 lg:inset-x-6 lg:bottom-6"
        >
          {/* since 1993 */}
          <div data-card className="hidden rounded-[20px] bg-chalk p-5 text-ink md:block">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[PHOTOS.neon, PHOTOS.saunaOutside, PHOTOS.roomIron].map((p) => (
                  <div key={p.src} className="relative size-11 overflow-hidden rounded-full bg-ash ring-2 ring-chalk">
                    <Image src={p.src} alt={p.alt} fill sizes="44px" className="object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-2xl leading-none font-semibold tracking-tight">Est. {CLUB.founded}</p>
                <p className="mt-1 text-xs text-ink/55">Reborn on Canal Street in {CLUB.reopened}</p>
              </div>
            </div>
            <p className="mt-4 text-[13px] leading-snug text-ink/65">
              Old school reputation with a reborn design. Racks, plates, a 24/7 sauna and a key that works around the clock.
            </p>
          </div>

          {/* glass notes slider */}
          <div data-card className="hidden flex-col justify-between rounded-[20px] bg-white/[0.08] p-4 ring-1 ring-white/10 backdrop-blur-xl md:flex">
            <div className="flex items-start gap-3">
              <button type="button" onClick={() => step(-1)} className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25" aria-label="Previous note">
                <ArrowLeft className="size-3.5" />
              </button>
              <div className="relative min-h-[3.9em] flex-1 overflow-hidden text-center text-[14px] leading-snug font-medium text-white" aria-live="polite">
                {NOTES.map((n, i) => (
                  <p
                    key={n}
                    className={`absolute inset-0 transition-all duration-700 ease-out-expo ${i === note ? "translate-y-0 opacity-100" : i < note ? "-translate-y-full opacity-0" : "translate-y-full opacity-0"}`}
                    aria-hidden={i !== note}
                  >
                    {n}
                  </p>
                ))}
              </div>
              <button type="button" onClick={() => step(1)} className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25" aria-label="Next note">
                <ArrowRight className="size-3.5" />
              </button>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-white/60">
              <span>Nelsonville, Ohio</span>
              <span className="flex items-center gap-3">
                <span className="font-mono tabular-nums tracking-[0.12em]">
                  <span className="text-white">{String(note + 1).padStart(2, "0")}</span> / {String(NOTES.length).padStart(2, "0")}
                </span>
                <span className="flex gap-1">
                  {NOTES.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setNote(i)}
                      aria-label={`Show note ${i + 1}`}
                      aria-current={i === note}
                      className={`h-1 rounded-full transition-all duration-500 ${i === note ? "w-6 bg-gold" : "w-3 bg-white/25 hover:bg-white/50"}`}
                    />
                  ))}
                </span>
              </span>
            </div>
          </div>

          {/* sauna offer */}
          <a data-card href="#sauna" className="group relative flex flex-col justify-end overflow-hidden rounded-[20px] bg-gold p-5 text-ink">
            <span className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-ink text-gold transition-transform duration-500 ease-out-expo group-hover:rotate-45">
              <ArrowUpRight className="size-4" />
            </span>
            <p className="pr-12 text-[1.6rem] leading-tight font-semibold tracking-tight">{`Sauna only from $${SAUNA_PLANS[0].price}`}</p>
            <p className="mt-1 text-[13px] text-ink/65">Five visits, no signup fee. Just you and the heat.</p>
          </a>
        </div>
      </div>
    </section>
  );
}
