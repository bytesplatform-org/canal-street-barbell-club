import type { Metadata } from "next";
import Image from "next/image";
import { Marquee } from "../_components/page/marquee";
import { PageHero } from "../_components/page/hero";
import { PageShell } from "../_components/page/shell";
import { CTA, Eyebrow, Lines } from "../_components/ui";
import { CLUB, LINKS, PHOTOS } from "../_lib/site";

export const metadata: Metadata = {
  title: "Our Story | Canal Street Barbell Club, Nelsonville OH, Est. 1993",
  description: `Canal Street Barbell Club first opened in Nelsonville in ${CLUB.founded} and reopened in ${CLUB.reopened} with a fresh look. Old school reputation with a reborn design: a 24/7 gym with a sauna and personal training.`,
};

/*
 * The founder chapter and archive photos are waiting on the owner.
 * Add a chapter to CHAPTERS (between 1993 and the reopening) once we have
 * names and dates, and drop scanned photos into public/images/archive/.
 */
const CHAPTERS = [
  {
    year: String(CLUB.founded),
    title: "Doors open on Canal Street.",
    body: `Canal Street Barbell Club opens in Nelsonville, Ohio: a place to lift, built around the barbell.`,
  },
  {
    year: "The quiet years",
    title: "The doors close.",
    body: "The club shut its doors for a while, but Nelsonville never forgot the barbell club on Canal Street.",
  },
  {
    year: String(CLUB.reopened),
    title: "Reborn on Canal Street.",
    body: "More than 30 years after it first opened, the club is back with a fresh look and a new brand: racks, machines, a 24/7 sauna, personal training and club merch, open around the clock at 710 Canal St.",
  },
  {
    year: "Next",
    title: "Your first session.",
    body: "Sign up online in a few minutes and come in whenever it suits you.",
  },
];

const VALUES = [
  { n: "01", t: "Iron first", d: "Racks, bars, plates and machines that do the job. No gimmicks." },
  { n: "02", t: "Any hour", d: "Open 24/7, because nobody's schedule is nine to five anymore." },
  { n: "03", t: "Nelsonville's own", d: `A local club, first opened on Canal Street in ${CLUB.founded}. Not a chain.` },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        crumb="Our story"
        lines={["Est.", `${CLUB.founded}.`]}
        intro={
          <>
            <p className="display text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[0.95] text-bone">Old school reputation with a reborn design.</p>
            <p className="mt-5">
              Long before 24/7 gyms were everywhere, Nelsonville had a barbell club on Canal Street. <strong>Reborn more than 30 years later</strong>, it&apos;s back with a fresh look and a new brand for {CLUB.reopened}.
            </p>
          </>
        }
        actions={
          <CTA href={LINKS.join} external>
            Sign up now
          </CTA>
        }
        image={{ src: PHOTOS.racks.src, alt: PHOTOS.racks.alt, position: "50% 60%" }}
      />

      {/* numbers */}
      <section className="bg-ink px-5 pb-24 sm:px-10 lg:px-14" aria-label="The club in numbers">
        <dl data-stagger className="mx-auto grid max-w-[1500px] grid-cols-2 gap-px overflow-hidden rounded-[28px] bg-white/10 lg:grid-cols-4">
          {[
            { k: "Founded", v: <span data-count={CLUB.founded}>{CLUB.founded}</span> },
            { k: "Reborn", v: <span data-count={CLUB.reopened}>{CLUB.reopened}</span> },
            { k: "Open", v: "24/7" },
            { k: "Address", v: "710" },
          ].map((s) => (
            <div key={s.k} className="bg-ink p-7 sm:p-9">
              <dt className="font-mono text-[11px] tracking-[0.2em] text-bone/40 uppercase">{s.k}</dt>
              <dd className="display mt-4 text-[clamp(3.4rem,6vw,6rem)] text-gold tabular-nums">{s.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Marquee words={["Est. 1993", "Reborn 2026", "Canal Street", "Nelsonville, Ohio", "Open 24/7"]} />

      {/* timeline */}
      <section className="bg-chalk px-5 py-28 text-ink sm:px-10 lg:px-14 lg:py-36" aria-labelledby="story-title">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow className="text-ink/60">The story so far</Eyebrow>
            <Lines id="story-title" lines={["Built on", "Canal Street."]} accent={[]} className="mt-6 text-[clamp(3.4rem,7vw,7rem)]" />
            <p data-up className="mt-6 max-w-sm text-lg text-ink/65">
              The club first opened in {CLUB.founded}, closed for a while, and is back for {CLUB.reopened} with round-the-clock access, a 24/7 sauna and personal training. The address and the barbell haven&apos;t changed.
            </p>
          </div>

          <ol className="relative">
            {/* the rail fills as you read down */}
            <div className="absolute top-2 bottom-2 left-[11px] w-px bg-ink/10" aria-hidden>
              <div data-rail="y" className="h-full w-full origin-top bg-ink" />
            </div>
            {CHAPTERS.map((c) => (
              <li key={c.year} data-up className="relative pb-16 pl-14 last:pb-0">
                <span className="absolute top-1.5 left-0 grid size-6 place-items-center rounded-full bg-gold ring-8 ring-chalk" aria-hidden>
                  <span className="size-2 rounded-full bg-ink" />
                </span>
                <p className="font-mono text-xs tracking-[0.2em] text-ink/50 uppercase">{c.year}</p>
                <h3 className="display mt-3 text-[clamp(2.4rem,4.5vw,4rem)]">{c.title}</h3>
                <p className="mt-4 max-w-[46ch] text-lg text-ink/65">{c.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* what hasn't changed */}
      <section className="relative z-10 -mt-10 rounded-t-[40px] bg-ink px-5 pt-28 pb-28 sm:px-10 lg:px-14 lg:pt-36" aria-labelledby="values-title">
        <div className="mx-auto max-w-[1500px]">
          <Eyebrow className="text-bone/70">What hasn&apos;t changed</Eyebrow>
          <Lines id="values-title" lines={["Three things", "that came back."]} className="mt-6 text-[clamp(3.4rem,8vw,8rem)]" />
          <ul data-stagger="tilt" className="mt-16 grid gap-4 md:grid-cols-3">
            {VALUES.map((v) => (
              <li key={v.n} className="flex min-h-[300px] flex-col justify-between rounded-[26px] bg-ash/80 p-8 ring-1 ring-white/10">
                <span className="font-mono text-sm text-gold">{v.n}</span>
                <div>
                  <h3 className="display text-5xl">{v.t}</h3>
                  <p className="mt-4 max-w-[30ch] text-bone/65">{v.d}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* photos then and now */}
          <div className="mt-28 grid items-center gap-12 lg:grid-cols-2">
            <div className="grid grid-cols-2 gap-3">
              {[PHOTOS.members, PHOTOS.floor].map((p, i) => (
                <div key={p.src} data-clip className={`relative overflow-hidden rounded-[24px] bg-coal ${i ? "mt-16 aspect-[3/4]" : "aspect-[3/4]"}`}>
                  <div data-parallax="10" className="absolute -inset-y-[14%] inset-x-0">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                  </div>
                </div>
              ))}
            </div>
            <div>
              <Eyebrow className="text-bone/70">The club archive</Eyebrow>
              <Lines lines={["Got an old", "club photo?"]} accent={[1]} className="mt-6 text-[clamp(3rem,6vw,6rem)]" />
              <p data-up className="mt-6 max-w-md text-lg text-bone/65">
                We&apos;re putting together the club&apos;s history. If you trained here in the &apos;90s or 2000s and have photos, flyers or stories, send them our way on Facebook.
              </p>
              <div data-up className="mt-8 flex flex-wrap gap-3">
                <CTA href={LINKS.facebook} external>
                  Share on Facebook
                </CTA>
                <CTA href="/gallery" variant="glass">
                  See the club today
                </CTA>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
