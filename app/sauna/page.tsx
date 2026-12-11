import type { Metadata } from "next";
import Image from "next/image";
import { FaqList } from "../_components/faq";
import { Marquee } from "../_components/page/marquee";
import { PageHero } from "../_components/page/hero";
import { PageShell } from "../_components/page/shell";
import { Sauna } from "../_components/sauna";
import { CTA, Eyebrow, Lines, Price } from "../_components/ui";
import { FAQ_GROUPS, GYM_MONTHLY, SAUNA_PLANS } from "../_lib/content";
import { CLUB, LINKS, PHOTOS } from "../_lib/site";

const [PACK, MONTH] = SAUNA_PLANS;

export const metadata: Metadata = {
  title: `Sauna in Nelsonville, OH | Sauna-Only Plans from $${PACK.price} | Canal Street Barbell Club`,
  description: `Sauna in Nelsonville, a short drive from Athens, OH. 5 sessions for $${PACK.price} or unlimited for $${MONTH.price}/month, no gym membership and no signup fee. Open 24/7 at ${CLUB.street}.`,
};

const perVisit = (Number(PACK.price) / 5).toFixed(2);
const breakEven = Math.ceil(Number(MONTH.price) / (Number(PACK.price) / 5));

const STATS = [
  { v: PACK.price, k: "5 sessions", money: true },
  { v: MONTH.price, k: "Unlimited / month", money: true },
  { v: "24/7", k: "On the monthly plan" },
  { v: "$0", k: "Signup fee" },
];

const WHY = [
  { t: "Unwind", d: "Fifteen quiet minutes in the heat at the end of a long day." },
  { t: "After training", d: "Plenty of lifters like to finish a hard session in the sauna." },
  { t: "Beat the cold", d: "An Ohio winter is easier with somewhere properly warm to go." },
  { t: "Your schedule", d: "Monthly members can come in at any hour, any day." },
];

const ACCESS = [
  { t: "Sign up online", d: "Pick the 5 session pack or unlimited monthly in the member portal. No signup fee." },
  { t: "Come in", d: `Head to ${CLUB.street}, Nelsonville. Monthly members can visit 24/7.` },
  { t: "Heat, then home", d: `Each visit on the pack uses one session. Sessions expire 8 weeks after purchase.` },
];

const ETIQUETTE = [
  "Rinse off before you go in.",
  "Sit or lie on a towel, every time.",
  "Keep a session to around 15–20 minutes, less if you're new to it.",
  "Drink water before and after.",
  "No alcohol, glass or food in the sauna.",
  "Keep the door closed so the heat stays in.",
  "Leave straight away if you feel dizzy, sick or faint.",
  "Pregnant, or have a heart condition or high blood pressure? Check with your doctor first.",
];

export default function SaunaPage() {
  return (
    <PageShell>
      <PageHero
        crumb="Sauna"
        lines={["Heat,", "any hour."]}
        image={{ ...PHOTOS.saunaOutside, position: "50% 52%" }}
        intro={
          <p>
            A sauna in Nelsonville, a short drive from Athens, <strong>with no gym membership needed</strong>. Grab a 5 session pack or go unlimited, with no signup fee either way.
          </p>
        }
        actions={
          <>
            <CTA href={LINKS.join} external>
              Sign up now
            </CTA>
            <CTA href="#plans" variant="glass">
              See sauna plans
            </CTA>
          </>
        }
      >
        <dl data-stagger className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] bg-white/10 lg:mt-28 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.k} className="bg-ink p-7 sm:p-9">
              <dd className="text-gold">{s.money ? <Price value={s.v} className="text-[clamp(3.4rem,6vw,6rem)]" /> : <span className="display text-[clamp(3.4rem,6vw,6rem)] leading-none">{s.v}</span>}</dd>
              <dt className="mt-3 font-mono text-[11px] tracking-[0.2em] text-bone/45 uppercase">{s.k}</dt>
            </div>
          ))}
        </dl>
      </PageHero>

      <Marquee words={["Sauna Nelsonville", "Near Athens, OH", "No signup fee", "Open 24/7"]} />

      {/* why */}
      <section className="bg-chalk px-5 py-28 text-ink sm:px-10 lg:px-14 lg:py-36" aria-labelledby="why-title">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <div>
              <Eyebrow className="text-ink/60">Why people come for the heat</Eyebrow>
              <Lines id="why-title" lines={["Relax. Recover.", "Repeat."]} accent={[]} className="mt-6 text-[clamp(3.4rem,8vw,8rem)]" />
            </div>
            <p data-up className="max-w-sm pb-3 text-lg text-ink/65">
              Sauna-only buyers are welcome. You don&apos;t have to lift to use it, and nobody will ask you to.
            </p>
          </div>
          <ul data-stagger="tilt" className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => (
              <li key={w.t} className={`flex min-h-[280px] flex-col justify-between rounded-[26px] p-7 ${i === 0 ? "bg-gold" : "bg-mist ring-1 ring-ink/10"}`}>
                <span className="font-mono text-sm text-ink/50">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-5xl">{w.t}</h3>
                  <p className="mt-3 text-ink/65">{w.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* plans + local comparison, same as the homepage */}
      <div id="plans" className="relative z-10 -mt-10 scroll-mt-10 overflow-hidden rounded-t-[40px] bg-ink pt-16">
        <Sauna />
      </div>

      {/* which plan */}
      <section className="bg-ink px-5 pb-28 sm:px-10 lg:px-14" aria-labelledby="fit-title">
        <div className="mx-auto max-w-[1500px]">
          <Eyebrow className="text-bone/70">Which plan fits</Eyebrow>
          <Lines id="fit-title" lines={["Do the", "math."]} className="mt-6 text-[clamp(3.4rem,8vw,8rem)]" />
          <div data-stagger className="mt-14 grid gap-4 lg:grid-cols-3">
            <article className="rounded-[26px] bg-ash/80 p-8 ring-1 ring-white/10">
              <p className="font-mono text-xs tracking-[0.18em] text-bone/50 uppercase">Now and then</p>
              <p className="mt-6">
                <Price value={perVisit} className="text-7xl text-gold" />
                <span className="ml-2 text-bone/50">a session</span>
              </p>
              <p className="mt-5 text-bone/65">{`The 5 session pack works out to $${perVisit} a visit. Use all five within 8 weeks.`}</p>
            </article>
            <article className="rounded-[26px] bg-gold p-8 text-ink">
              <p className="font-mono text-xs tracking-[0.18em] text-ink/60 uppercase">Regulars</p>
              <p className="display mt-6 text-7xl leading-none">{breakEven}+ visits</p>
              <p className="mt-5 text-ink/70">{`Coming ${breakEven} or more times a month? Unlimited at $${MONTH.price} costs less than buying packs, and you can come in 24/7.`}</p>
            </article>
            <article className="rounded-[26px] bg-chalk p-8 text-ink">
              <p className="font-mono text-xs tracking-[0.18em] text-ink/50 uppercase">Lifting too</p>
              <p className="mt-6">
                <Price value={GYM_MONTHLY[0].price} className="text-7xl" />
                <span className="ml-2 text-ink/50">/mo</span>
              </p>
              <p className="mt-5 text-ink/65">Every gym membership includes the sauna 24/7, plus the whole floor and the showers.</p>
              <div className="mt-6">
                <CTA href="/memberships" variant="dark">
                  Gym memberships
                </CTA>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* how access works + etiquette */}
      <section className="relative z-10 rounded-t-[40px] bg-chalk px-5 py-28 text-ink sm:px-10 lg:px-14 lg:py-36" aria-labelledby="how-title">
        <div className="mx-auto max-w-[1500px]">
          <Eyebrow className="text-ink/60">How it works</Eyebrow>
          <Lines id="how-title" lines={["Sign up.", "Sweat."]} accent={[]} className="mt-6 text-[clamp(3.4rem,8vw,8rem)]" />
          <ol className="relative mt-16 grid gap-4 md:grid-cols-3">
            <div className="pointer-events-none absolute top-7 right-[16%] left-[16%] hidden h-px bg-ink/10 md:block" aria-hidden>
              <div data-rail className="h-full origin-left bg-ink" />
            </div>
            {ACCESS.map((s, i) => (
              <li key={s.t} data-up className="relative flex flex-col items-center text-center">
                <span className="relative z-10 grid size-14 place-items-center rounded-full bg-gold font-mono text-sm ring-8 ring-chalk">{String(i + 1).padStart(2, "0")}</span>
                <div className="mt-8 w-full flex-1 rounded-[26px] bg-mist px-7 py-9 ring-1 ring-ink/10">
                  <h3 className="display text-4xl">{s.t}</h3>
                  <p className="mx-auto mt-4 max-w-[30ch] text-ink/65">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-28 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Eyebrow className="text-ink/60">Sauna etiquette</Eyebrow>
              <Lines lines={["Keep it", "good for all."]} accent={[]} className="mt-6 text-[clamp(3rem,6vw,6rem)]" />
              <p data-up className="mt-6 max-w-sm text-lg text-ink/65">
                It&apos;s a shared room, often with nobody from the club around. A few simple rules keep it clean, safe and pleasant.
              </p>
              <div className="mt-10 grid max-w-md grid-cols-2 gap-3">
                {[PHOTOS.saunaInside, PHOTOS.saunaBenches].map((p, i) => (
                  <div key={p.src} data-clip className={`relative aspect-[3/4] overflow-hidden rounded-[22px] bg-coal ${i ? "mt-10" : ""}`}>
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 220px, 50vw" className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
            <ol data-stagger className="divide-y divide-ink/10 border-y border-ink/10">
              {ETIQUETTE.map((r, i) => (
                <li key={r} className="flex items-baseline gap-6 py-6">
                  <span className="font-mono text-sm text-ink/40">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-xl font-medium tracking-tight">{r}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* questions */}
      <section className="relative z-10 -mt-10 rounded-t-[40px] bg-ink px-5 pt-28 pb-28 sm:px-10 lg:px-14" aria-labelledby="sauna-q">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow className="text-bone/70">Questions</Eyebrow>
            <Lines id="sauna-q" lines={["Before your", "first sweat."]} className="mt-6 text-[clamp(3rem,6vw,6rem)]" />
            <div data-up className="mt-8 flex flex-wrap gap-3">
              <CTA href={LINKS.join} external>
                Sign up now
              </CTA>
              <CTA href={LINKS.phone} variant="glass" icon={false}>
                {`Call ${CLUB.phone}`}
              </CTA>
            </div>
          </div>
          <div data-up>
            <FaqList
              tone="dark"
              items={[
                FAQ_GROUPS[2].items[0],
                FAQ_GROUPS[0].items[4],
                { q: "Can I come in any time?", a: "Monthly sauna members can come in 24/7. The 5 session pack gives you five visits to use within 8 weeks of buying it." },
                { q: "How long should a session be?", a: "Around 15–20 minutes is plenty for most people. If you're new to saunas, start shorter and leave whenever you've had enough." },
              ]}
            />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
