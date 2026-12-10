import type { Metadata } from "next";
import { PageHero } from "../_components/page/hero";
import { PlanCard } from "../_components/page/plan-card";
import { PageShell } from "../_components/page/shell";
import { CTA, Eyebrow, Lines } from "../_components/ui";
import { TANNING } from "../_lib/content";
import { CLUB, LINKS } from "../_lib/site";

export const metadata: Metadata = {
  title: "Tanning in Nelsonville, OH | Canal Street Barbell Club",
  description: `Tanning bed at Canal Street Barbell Club, ${CLUB.street}, Nelsonville. Packages, session safety and how tanning works at the club. Call ${CLUB.phone}.`,
};

const ASK = ["Current packages and prices", "Bed type and session lengths", "Whether you need a gym membership", "The best time to come in"];

const DETAILS = [
  { k: "Bed type", v: TANNING.bed },
  { k: "Session length", v: TANNING.sessionLength },
  { k: "Where", v: `${CLUB.street}, Nelsonville` },
];

const SAFETY = [
  { t: "Goggles, every time", d: "Wear UV eye protection for the whole session. Closing your eyes isn't enough." },
  { t: "Start short", d: "Build up session length slowly, especially if you burn easily." },
  { t: "48 hours apart", d: "Leave at least two days between sessions so your skin can recover." },
  { t: "Skip it if you're burnt", d: "Never tan on red or peeling skin. Wait until it has fully healed." },
  { t: "Check your meds", d: "Some medicines and skincare make skin more sensitive to UV. Ask your pharmacist if you're unsure." },
  { t: "Clean bed, clean skin", d: "Take off makeup and fragrance first, and wipe the bed down when you're done." },
];

export default function TanningPage() {
  const hasPackages = TANNING.packages.length > 0;

  return (
    <PageShell>
      <PageHero
        crumb="Tanning"
        lines={["Tan on", "your time."]}
        intro={
          <p>
            A tanning bed on site at the club in Nelsonville. <strong>Call for current packages</strong>, then read the safety basics below before your first session.
          </p>
        }
        actions={
          <>
            <CTA href={LINKS.phone} icon={false}>
              {`Call ${CLUB.phone}`}
            </CTA>
            <CTA href={LINKS.join} external variant="glass">
              Sign up now
            </CTA>
          </>
        }
      >
        <dl data-stagger className="mt-20 grid gap-px overflow-hidden rounded-[28px] bg-white/10 sm:grid-cols-3 lg:mt-28">
          {DETAILS.map((d) => (
            <div key={d.k} className="bg-ink p-7 sm:p-9">
              <dt className="font-mono text-[11px] tracking-[0.2em] text-bone/45 uppercase">{d.k}</dt>
              <dd className="mt-3 text-2xl font-semibold tracking-tight">{d.v ?? <span className="text-bone/60">Ask the club</span>}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* packages */}
      <section className="relative z-10 rounded-t-[40px] bg-chalk px-5 py-28 text-ink sm:px-10 lg:px-14 lg:py-36" aria-labelledby="pkg-title">
        <div className="mx-auto max-w-[1500px]">
          <Eyebrow className="text-ink/60">Packages</Eyebrow>
          <Lines id="pkg-title" lines={["Tanning", "packages."]} accent={[]} className="mt-6 text-[clamp(3.4rem,8vw,8rem)]" />

          {hasPackages ? (
            <div data-stagger className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TANNING.packages.map((p) => (
                <PlanCard key={p.name} plan={p} label="Tanning" tone="light" />
              ))}
            </div>
          ) : (
            <div data-up className="mt-16 grid items-center gap-10 overflow-hidden rounded-[32px] bg-gold p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <p className="font-mono text-xs tracking-[0.18em] text-ink/60 uppercase">Current packages</p>
                <p className="display mt-4 text-[clamp(3rem,6vw,6rem)]">One call, all the answers.</p>
                <a href={LINKS.phone} className="display mt-6 inline-block text-[clamp(2.4rem,4vw,3.6rem)] underline decoration-4 underline-offset-8 hover:decoration-ink/40">
                  {CLUB.phone}
                </a>
              </div>
              <div className="rounded-[24px] bg-ink p-7 text-bone">
                <p className="font-mono text-[11px] tracking-[0.2em] text-bone/50 uppercase">Ask about</p>
                <ul className="mt-5 space-y-3 text-lg">
                  {ASK.map((a) => (
                    <li key={a} className="flex items-center gap-3">
                      <span className="size-2.5 shrink-0 rounded-full bg-gold" aria-hidden />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* safety */}
      <section className="relative z-10 -mt-10 rounded-t-[40px] bg-ink px-5 pt-28 pb-28 sm:px-10 lg:px-14 lg:pt-36" aria-labelledby="safety-title">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <div>
              <Eyebrow className="text-bone/70">Tanning safety</Eyebrow>
              <Lines id="safety-title" lines={["Glow, don't", "burn."]} className="mt-6 text-[clamp(3.4rem,8vw,8rem)]" />
            </div>
            <p data-up className="max-w-sm pb-3 text-lg text-bone/65">
              Indoor tanning is UV exposure, the same as the sun. These rules apply to every session.
            </p>
          </div>
          <ul data-stagger="tilt" className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SAFETY.map((s, i) => (
              <li key={s.t} className="flex min-h-[240px] flex-col justify-between rounded-[26px] bg-ash/80 p-7 ring-1 ring-white/10">
                <span className="font-mono text-sm text-gold">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-4xl">{s.t}</h3>
                  <p className="mt-3 text-bone/65">{s.d}</p>
                </div>
              </li>
            ))}
          </ul>

          <div data-up className="mt-16 rounded-[26px] p-7 ring-1 ring-white/15 sm:p-9">
            <p className="font-mono text-[11px] tracking-[0.2em] text-gold uppercase">Under 18?</p>
            <p className="mt-3 max-w-3xl text-lg text-bone/75">
              Ohio has extra rules for tanning under 18, including parental consent. Call the club before your first session and we&apos;ll tell you what&apos;s needed.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
