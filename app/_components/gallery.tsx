"use client";

import Image from "next/image";
import { useRef } from "react";
import { CLUB, LINKS, PHOTOS } from "../_lib/site";
import { gsap, useGSAP, MQ, ScrollTrigger } from "./gsap";
import { scrollVelocity } from "./smooth-scroll";
import { CTA, Eyebrow } from "./ui";

const ALL = [
  { ...PHOTOS.racks, tag: "Power racks" },
  { ...PHOTOS.hexRoom, tag: "Hex room" },
  { ...PHOTOS.cables, tag: "Cables" },
  { ...PHOTOS.floor, tag: "Machine floor" },
  { ...PHOTOS.machines, tag: "Selectorized" },
  { ...PHOTOS.mirrors, tag: "Leg day" },
  { ...PHOTOS.members, tag: "Members" },
  { ...PHOTOS.neon, tag: "Neon sign" },
  { ...PHOTOS.saunaInside, tag: "Sauna" },
  { ...PHOTOS.roomCardio, tag: "Cardio" },
  { ...PHOTOS.roomBench, tag: "Benches" },
];
/** copies of each column's set; enough that the column always overfills the view while it loops */
const SETS_PER_COL = 4;
// every photo appears in exactly one column
const COLUMNS = [
  [ALL[0], ALL[7], ALL[1], ALL[10]],
  [ALL[3], ALL[6], ALL[4], ALL[8]],
  [ALL[2], ALL[9], ALL[5]],
];

/**
 * Three never-ending columns of club photos drifting in opposite directions,
 * sped up (and reversed) by how fast you scroll.
 */
export function Gallery() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const cols = gsap.utils.toArray<HTMLElement>("[data-col]");
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        let visible = false;
        const st = ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onToggle: (s) => (visible = s.isActive) });

        // one loop = the distance from the first card of set 1 to the first card of set 2,
        // so the wrap lands exactly on an identical frame (gaps included)
        const state = cols.map((col, i) => ({
          col,
          period: 0,
          y: 0,
          dir: i === 1 ? 1 : -1,
          speed: 26 + i * 7,
          phase: i === 1 ? 0.5 : i * 0.25,
          set: gsap.quickSetter(col, "y", "px"),
        }));
        const measure = () =>
          state.forEach((s) => {
            const per = SETS_PER_COL;
            const first = s.col.children[0] as HTMLElement | undefined;
            const next = s.col.children[s.col.children.length / per] as HTMLElement | undefined;
            const old = s.period;
            s.period = first && next ? next.offsetTop - first.offsetTop : 0;
            s.y = old ? (s.y / old) * s.period : -s.period * s.phase;
          });
        measure();
        const ro = new ResizeObserver(measure);
        cols.forEach((c) => ro.observe(c));

        // heading: 1 after scrolling down, -1 after scrolling back up; it sticks until you change direction
        let heading = 1;
        let boost = 0;
        const tick = (_t: number, dt: number) => {
          if (!visible) return;
          const v = scrollVelocity();
          if (Math.abs(v) > 0.2) heading = Math.sign(v);
          const k = Math.min(1, dt / 200);
          boost += (gsap.utils.clamp(-60, 60, v * 2.5) - boost) * k;
          state.forEach((s) => {
            if (!s.period) return;
            s.y += (s.dir * (s.speed * heading + boost * 14) * dt) / 1000;
            s.y = gsap.utils.wrap(-s.period, 0, s.y);
            s.set(s.y);
          });
        };
        gsap.ticker.add(tick);

        gsap.from("[data-g-title] > span > span", {
          yPercent: 140,
          stagger: 0.1,
          duration: 1.3,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 80%", end: "top 25%", scrub: 0.8 },
        });
        // entrance runs on the wrappers so it never fights the loop's transform
        gsap.from("[data-col-wrap]", {
          yPercent: (i) => (i === 1 ? -12 : 12),
          autoAlpha: 0,
          duration: 1.6,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 15%", scrub: 0.8 },
        });

        return () => {
          st.kill();
          ro.disconnect();
          gsap.ticker.remove(tick);
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="gallery"
      className="relative z-10 -mt-10 overflow-clip rounded-t-[40px] bg-chalk text-ink"
      aria-labelledby="gallery-title"
    >
      <div className="mx-auto grid max-w-[1600px] lg:h-svh lg:min-h-[680px] lg:grid-cols-[0.9fr_1.4fr]">
        <div className="flex flex-col justify-between gap-10 px-6 pt-24 pb-12 sm:px-10 lg:px-14 lg:py-24">
          <Eyebrow className="text-ink/60">Inside the club</Eyebrow>
          <div>
            <h2 id="gallery-title" data-g-title className="display text-[clamp(3.6rem,8vw,8.5rem)]">
              <span className="line-mask block">
                <span className="block">Inside</span>
              </span>
              <span className="line-mask block">
                <span className="block text-ink">710 Canal.</span>
              </span>
            </h2>
            <p className="mt-6 max-w-sm text-lg text-ink/65">
              Power racks, rows of machines, mirrors on every wall and the hexagon lights everybody asks about. Come see it at 3 AM or 3 PM.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTA href={LINKS.join} external variant="dark">
                Sign up now
              </CTA>
              <CTA href={LINKS.maps} external variant="light" className="ring-1 ring-ink/15" icon={false}>
                {`${CLUB.street}, Nelsonville`}
              </CTA>
            </div>
          </div>
          <p className="font-mono text-xs tracking-[0.18em] text-ink/40 uppercase">Scroll to speed them up. Scroll back to flip them.</p>
        </div>

        <div className="relative grid h-[90vh] grid-cols-2 gap-3 overflow-hidden px-3 sm:grid-cols-3 lg:h-full [mask-image:linear-gradient(to_bottom,transparent,#000_12%,#000_88%,transparent)]">
          {COLUMNS.map((col, ci) => (
            <div key={ci} data-col-wrap className={ci === 2 ? "hidden sm:block" : undefined}>
              <div data-col className="flex flex-col gap-3 will-change-transform">
                {Array.from({ length: SETS_PER_COL }, () => col).flat().map((ph, i) => (
                  <figure
                    key={`${ph.src}-${i}`}
                    // the loop repeats each set; only the first copy is read out
                    aria-hidden={i >= col.length || undefined}
                    className="group relative aspect-[3/4] overflow-hidden rounded-[22px] bg-ink/10"
                    data-cursor="Look"
                  >
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      fill
                      sizes="(min-width: 1024px) 18vw, (min-width: 640px) 33vw, 50vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-110"
                    />
                    <figcaption className="absolute bottom-3 left-3 rounded-full bg-chalk/90 px-3 py-1 text-xs font-medium backdrop-blur">
                      {ph.tag}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
