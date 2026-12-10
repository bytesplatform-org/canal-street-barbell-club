import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "../_components/faq";
import { PageHero } from "../_components/page/hero";
import { PageShell } from "../_components/page/shell";
import { CTA, Eyebrow, Lines } from "../_components/ui";
import { FAQ_GROUPS } from "../_lib/content";
import { CLUB, LINKS } from "../_lib/site";

export const metadata: Metadata = {
  title: "FAQ | Canal Street Barbell Club, Nelsonville OH",
  description: "Prices, contracts, discounts, 24/7 access, guests, the sauna and personal training: answers to the questions people ask before joining Canal Street Barbell Club.",
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

export default function FaqPage() {
  // FAQPage structured data, so answers can show up in search results
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_GROUPS.flatMap((g) => g.items).map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        crumb="FAQ"
        lines={["Good", "questions."]}
        intro={
          <p>
            Prices, contracts, access, guests, the sauna and personal training. <strong>Anything we missed?</strong> Call the club and ask.
          </p>
        }
        actions={
          <>
            <CTA href={LINKS.phone} icon={false}>
              {`Call ${CLUB.phone}`}
            </CTA>
            <CTA href="/contact" variant="glass">
              Send a message
            </CTA>
          </>
        }
      >
        <nav aria-label="Topics" data-hero-fade className="mt-16 flex flex-wrap gap-2">
          {FAQ_GROUPS.map((g) => (
            <a key={g.title} href={`#${slug(g.title)}`} className="rounded-full px-5 py-2.5 text-sm ring-1 ring-white/15 transition-colors hover:bg-gold hover:text-ink hover:ring-gold">
              {g.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="relative z-10 rounded-t-[40px] bg-chalk px-5 py-28 text-ink sm:px-10 lg:px-14 lg:py-36">
        <div className="mx-auto max-w-[1500px] space-y-28">
          {FAQ_GROUPS.map((g, gi) => (
            <div key={g.title} id={slug(g.title)} className="grid scroll-mt-28 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <Eyebrow className="text-ink/60">{`${String(gi + 1).padStart(2, "0")} / ${String(FAQ_GROUPS.length).padStart(2, "0")}`}</Eyebrow>
                <Lines lines={[g.title]} accent={[]} className="mt-5 text-[clamp(3rem,6vw,6rem)]" />
              </div>
              <div data-up>
                <FaqList items={g.items} first={gi === 0 ? 0 : -1} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 -mt-10 rounded-t-[40px] bg-ink px-5 pt-28 pb-28 sm:px-10 lg:px-14">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-end justify-between gap-10">
          <div>
            <Eyebrow className="text-bone/70">Ready?</Eyebrow>
            <Lines lines={["Questions", "answered."]} className="mt-6 text-[clamp(3.4rem,8vw,8rem)]" />
            <p data-up className="mt-6 max-w-md text-lg text-bone/65">
              See every plan side by side on the{" "}
              <Link href="/memberships" className="text-bone underline decoration-gold underline-offset-4">
                memberships page
              </Link>
              , or sign up now.
            </p>
          </div>
          <div data-up className="flex flex-wrap gap-3">
            <CTA href={LINKS.join} external>
              Sign up now
            </CTA>
            <CTA href="/rules" variant="glass">
              Gym rules
            </CTA>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
