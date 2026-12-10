import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "../_components/faq";
import { PageHero } from "../_components/page/hero";
import { PlanCard } from "../_components/page/plan-card";
import { PageShell } from "../_components/page/shell";
import { ArrowUpRight, CTA, Eyebrow, Lines, Price } from "../_components/ui";
import { DISCOUNT, FAQ_GROUPS, GYM_INCLUDES, GYM_MONTHLY, GYM_PAID_IN_FULL, GYM_PASSES, SAUNA_PLANS } from "../_lib/content";
import { CLUB, LINKS } from "../_lib/site";

export const metadata: Metadata = {
  title: "Memberships and Prices | Canal Street Barbell Club, Nelsonville OH",
  description: `24/7 gym memberships in Nelsonville from $${GYM_MONTHLY[0].price}/month with 24/7 sauna included, no signup fee. Day passes $${GYM_PASSES[0].price}, sauna-only plans from $${SAUNA_PLANS[0].price}.`,
};

const SIDE = [
  {
    k: "Gym",
    title: "Full club",
    from: GYM_MONTHLY[0].price,
    unit: "/mo",
    lead: "From",
    body: "The whole floor and the sauna, any hour, with showers included.",
    points: [...GYM_INCLUDES, "Day passes and 10 visit packs too"],
    href: "#gym",
    cta: "See gym plans",
    best: true,
  },
  {
    k: "Sauna",
    title: "Sauna only",
    from: SAUNA_PLANS[0].price,
    unit: "",
    lead: "From",
    body: "No gym membership needed. Heat, then home.",
    points: [`5 sessions $${SAUNA_PLANS[0].price}`, `Unlimited $${SAUNA_PLANS[1].price}/mo`, "24/7 on the monthly plan", "No signup fee"],
    href: "/sauna",
    cta: "See sauna plans",
  },
  {
    k: "Service",
    title: "Personal training",
    from: null,
    unit: "",
    lead: "",
    priceLabel: "Call to book",
    body: "One-on-one training at the club.",
    points: ["Sessions at 710 Canal St", "Ask about times and prices", `Call ${CLUB.phone}`],
    href: "/contact",
    cta: "Ask about training",
    primary: { label: `Call ${CLUB.phone}`, href: LINKS.phone },
  },
];

const YES = "✓";
const MATRIX: { row: string; cells: string[] }[] = [
  { row: "Gym floor", cells: [YES, YES, "", ""] },
  { row: "Sauna", cells: [YES, YES, YES, YES] },
  { row: "Showers and bathrooms", cells: [YES, YES, "", ""] },
  { row: "Access", cells: ["24/7", "Day or 8 weeks", "24/7", "8 weeks"] },
  { row: "Signup fee", cells: ["None", "None", "None", "None"] },
  { row: "From", cells: [`$${GYM_MONTHLY[0].price}/mo`, `$${GYM_PASSES[0].price}`, `$${SAUNA_PLANS[1].price}/mo`, `$${SAUNA_PLANS[0].price}`] },
];
const COLS = ["Gym membership", "Day pass / 10 visits", "Sauna monthly", "Sauna 5 pack"];

export default function MembershipsPage() {
  return (
    <PageShell>
      <PageHero
        crumb="Memberships"
        lines={["Pick your", "plan."]}
        intro={
          <p>
            Every price, right here. <strong>No signup fee on any plan</strong>, and every gym membership includes 24/7 sauna access and showers. Sign up online in a few minutes.
          </p>
        }
        actions={
          <>
            <CTA href={LINKS.join} external>
              Sign up now
            </CTA>
            <CTA href={LINKS.phone} variant="glass" icon={false}>
              {`Call ${CLUB.phone}`}
            </CTA>
          </>
        }
      >
        {/* gym, sauna and personal training side by side */}
        <div data-stagger="tilt" className="mt-20 grid gap-4 lg:mt-28 lg:grid-cols-3">
          {SIDE.map((s) => (
            <article
              key={s.k}
              className={`flex flex-col rounded-[28px] p-7 sm:p-9 ${s.best ? "bg-gold text-ink" : "bg-ash/80 ring-1 ring-white/10"}`}
            >
              <div className="flex items-center justify-between">
                <p className={`font-mono text-xs tracking-[0.18em] uppercase ${s.best ? "text-ink/60" : "text-bone/50"}`}>{s.k}</p>
                {s.best && <span className="rounded-full bg-ink px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-gold uppercase">Most popular</span>}
              </div>
              <h2 className="display mt-4 text-5xl">{s.title}</h2>
              <p className="mt-8 flex items-end gap-2">
                {s.from ? (
                  <>
                    <span className={`pb-2 text-sm ${s.best ? "text-ink/60" : "text-bone/50"}`}>{s.lead}</span>
                    <Price value={s.from} className="text-[5.5rem]" />
                    <span className={`pb-2 text-sm ${s.best ? "text-ink/60" : "text-bone/50"}`}>{s.unit}</span>
                  </>
                ) : (
                  <span className="display text-[3.4rem] leading-[0.9]">{"priceLabel" in s ? s.priceLabel : "Call for prices"}</span>
                )}
              </p>
              <p className={`mt-4 ${s.best ? "text-ink/70" : "text-bone/65"}`}>{s.body}</p>
              <ul className="mt-7 space-y-2.5 text-[15px]">
                {s.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3">
                    <span className={`size-2.5 shrink-0 rounded-full ${s.best ? "bg-ink" : "bg-gold"}`} aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-3 pt-10">
                {"primary" in s && s.primary ? (
                  <CTA href={s.primary.href} icon={false}>
                    {s.primary.label}
                  </CTA>
                ) : (
                  <CTA href={LINKS.join} external variant={s.best ? "dark" : "gold"}>
                    Sign up now
                  </CTA>
                )}
                <Link
                  href={s.href}
                  className={`group inline-flex items-center gap-2 px-3 text-sm font-medium ${s.best ? "text-ink" : "text-bone/80 hover:text-bone"}`}
                >
                  <span className="roll">
                    <span data-text={s.cta}>{s.cta}</span>
                  </span>
                  <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </PageHero>

      {/* every gym plan */}
      <section id="gym" className="relative z-10 -mt-10 scroll-mt-24 rounded-t-[40px] bg-chalk px-5 pt-28 pb-24 text-ink sm:px-10 lg:px-14 lg:pt-36">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <div>
              <Eyebrow className="text-ink/60">Gym memberships</Eyebrow>
              <Lines lines={["Month to", "month."]} accent={[]} className="mt-6 text-[clamp(3.4rem,8vw,8rem)]" />
            </div>
            <p data-up className="max-w-sm pb-3 text-lg text-ink/65">
              Billed monthly. The longer the term, the lower the price. When the term ends it keeps going month to month at the same price.
            </p>
          </div>
          <div data-stagger className="mt-16 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {GYM_MONTHLY.map((p) => (
              <PlanCard key={p.name} plan={p} label="Billed monthly" tone="light" />
            ))}
          </div>

          <div className="mt-24 grid gap-x-16 gap-y-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Eyebrow className="text-ink/60">Pay up front, or just visit</Eyebrow>
              <Lines lines={["Paid in full.", "Passes."]} accent={[]} as="h2" className="mt-6 text-[clamp(3rem,6vw,6rem)]" />
              <p data-up className="mt-6 max-w-sm text-lg text-ink/65">
                Pay once and train for 6 or 12 months, or grab a day pass or a 10 visit pack when you only need a few sessions.
              </p>
            </div>
            <div data-stagger className="grid gap-4 sm:grid-cols-2">
              {GYM_PAID_IN_FULL.map((p) => (
                <PlanCard key={p.name} plan={p} label="Paid in full" tone="light" />
              ))}
              {GYM_PASSES.map((p) => (
                <PlanCard key={p.name} plan={p} label="Pass" tone="light" />
              ))}
            </div>
          </div>

          {/* discounts */}
          <div data-up className="mt-24 grid items-center gap-10 overflow-hidden rounded-[32px] bg-ink p-8 text-bone sm:p-12 lg:grid-cols-[1fr_auto]">
            <div>
              <Eyebrow className="text-bone/60">Discounted monthly</Eyebrow>
              <p className="display mt-5 text-[clamp(2.6rem,5vw,4.5rem)]">
                Served, studying or <span className="text-gold">65+?</span>
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {DISCOUNT.who.map((w) => (
                  <li key={w} className="rounded-full border border-white/20 px-4 py-1.5 text-sm">
                    {w}
                  </li>
                ))}
              </ul>
              <p className="mt-5 max-w-lg text-sm text-bone/55">{DISCOUNT.note}</p>
            </div>
            <div className="flex flex-col items-start gap-6 lg:items-end">
              <p className="flex items-end gap-2">
                <Price value={DISCOUNT.price} className="text-[6rem] text-gold" />
                <span className="pb-3 text-sm text-bone/50">/mo</span>
              </p>
              <CTA href={LINKS.join} external>
                Sign up now
              </CTA>
            </div>
          </div>
        </div>
      </section>

      {/* what's in each */}
      <section className="relative z-10 -mt-10 rounded-t-[40px] bg-ink px-5 pt-28 pb-28 sm:px-10 lg:px-14 lg:pt-36">
        <div className="mx-auto max-w-[1500px]">
          <Eyebrow className="text-bone/70">Side by side</Eyebrow>
          <Lines lines={["What's in", "each plan."]} className="mt-6 text-[clamp(3.4rem,8vw,8rem)]" />

          <div data-up className="mt-14 overflow-x-auto rounded-[28px] ring-1 ring-white/10">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">What each plan includes</caption>
              <thead>
                <tr className="bg-white/[0.03]">
                  <th scope="col" className="p-5 font-mono text-[11px] font-normal tracking-[0.18em] text-bone/40 uppercase">
                    Plan
                  </th>
                  {COLS.map((c, i) => (
                    <th key={c} scope="col" className={`p-5 text-base font-semibold ${i === 0 ? "text-gold" : ""}`}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {MATRIX.map((r) => (
                  <tr key={r.row}>
                    <th scope="row" className="p-5 font-normal text-bone/60">
                      {r.row}
                    </th>
                    {r.cells.map((c, i) => (
                      <td key={i} className={`p-5 ${i === 0 ? "bg-gold/[0.06]" : ""}`}>
                        {c === YES ? (
                          <span className="grid size-7 place-items-center rounded-full bg-gold text-sm font-bold text-ink">
                            <span aria-hidden>✓</span>
                            <span className="sr-only">Included</span>
                          </span>
                        ) : c ? (
                          <span className={r.row === "From" ? "display text-3xl" : ""}>{c}</span>
                        ) : (
                          <span className="text-bone/25">
                            <span aria-hidden>—</span>
                            <span className="sr-only">Not included</span>
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-28 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Eyebrow className="text-bone/70">Before you sign up</Eyebrow>
              <Lines lines={["Membership", "questions."]} className="mt-6 text-[clamp(3rem,6vw,6rem)]" />
              <div data-up className="mt-8 flex flex-wrap gap-3">
                <CTA href={LINKS.join} external>
                  Sign up now
                </CTA>
                <CTA href="/faq" variant="glass">
                  All questions
                </CTA>
              </div>
            </div>
            <div data-up>
              <FaqList items={FAQ_GROUPS[0].items} tone="dark" />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
