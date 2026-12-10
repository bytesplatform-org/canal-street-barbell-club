import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../_components/page/hero";
import { PageShell } from "../_components/page/shell";
import { ArrowUpRight, CTA, Eyebrow, Lines } from "../_components/ui";
import { SAUNA_PLANS } from "../_lib/content";
import { CLUB, LINKS } from "../_lib/site";

export const metadata: Metadata = {
  title: "Tanning, Coming Soon | Canal Street Barbell Club, Nelsonville OH",
  description: `Tanning is coming soon to Canal Street Barbell Club, ${CLUB.street}, Nelsonville. Follow the club on Facebook to hear when it opens.`,
};

// what members can use at the club while tanning is on its way
const NOW = [
  {
    k: "Sauna",
    t: "24/7 sauna",
    d: `Included with every gym membership, or sauna-only from $${SAUNA_PLANS[0].price}.`,
    href: "/sauna",
    cta: "See the sauna",
  },
  {
    k: "Service",
    t: "Personal training",
    d: "One-on-one sessions at the club. Call to ask about times and prices.",
    href: "/contact",
    cta: "Ask about training",
  },
];

export default function TanningPage() {
  return (
    <PageShell>
      <PageHero
        crumb="Tanning"
        lines={["Tanning.", "Coming soon."]}
        intro={
          <p>
            Tanning is on its way to the club on Canal Street. <strong>Follow the club on Facebook</strong> to hear the moment it opens.
          </p>
        }
        actions={
          <>
            <CTA href={LINKS.facebook} external>
              Follow on Facebook
            </CTA>
            <CTA href={LINKS.join} external variant="glass">
              Sign up now
            </CTA>
          </>
        }
      />

      <section className="relative z-10 rounded-t-[40px] bg-chalk px-5 py-28 text-ink sm:px-10 lg:px-14 lg:py-36" aria-labelledby="now-title">
        <div className="mx-auto max-w-[1500px]">
          <Eyebrow className="text-ink/60">Until then</Eyebrow>
          <Lines id="now-title" lines={["Already at", "the club."]} accent={[]} className="mt-6 text-[clamp(3.4rem,8vw,8rem)]" />

          <ul data-stagger className="mt-16 grid gap-4 md:grid-cols-2">
            {NOW.map((n, i) => (
              <li key={n.k}>
                <Link
                  href={n.href}
                  className={`group flex min-h-[280px] flex-col justify-between rounded-[26px] p-8 ${i === 0 ? "bg-gold" : "bg-mist ring-1 ring-ink/10"}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.18em] text-ink/60 uppercase">{n.k}</span>
                    <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
                  </div>
                  <div>
                    <h2 className="display text-5xl">{n.t}</h2>
                    <p className="mt-4 max-w-[40ch] text-ink/70">{n.d}</p>
                    <p className="mt-6 text-sm font-medium underline decoration-ink/30 underline-offset-4">{n.cta}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
