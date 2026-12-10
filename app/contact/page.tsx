import type { Metadata } from "next";
import { PageHero } from "../_components/page/hero";
import { PageShell } from "../_components/page/shell";
import { ArrowUpRight, CTA, Eyebrow, Lines } from "../_components/ui";
import { Visit } from "../_components/visit";
import { CLUB, LINKS } from "../_lib/site";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Canal Street Barbell Club | 710 Canal St, Nelsonville OH",
  description: `Call ${CLUB.phone}, visit ${CLUB.street}, ${CLUB.city}, or send Canal Street Barbell Club a message. Open 24/7.`,
};

const WAYS = [
  { h: "Call", body: CLUB.phone, href: LINKS.phone, note: "Fastest for questions about memberships, the sauna or personal training." },
  { h: "Visit", body: `${CLUB.street}\n${CLUB.city}`, href: LINKS.maps, external: true, note: "Open 24 hours, every day of the year." },
  { h: "Follow", body: "Facebook", href: LINKS.facebook, external: true, note: "Follow the club on Facebook." },
];

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        crumb="Contact"
        lines={["Get in", "touch."]}
        intro={
          <p>
            Questions about a membership, the sauna or personal training? <strong>Call the club</strong>, stop by any hour, or send a message below.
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
      />

      <section className="bg-ink px-5 pb-28 sm:px-10 lg:px-14" aria-labelledby="message-title">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow className="text-bone/70">Reach the club</Eyebrow>
            <Lines id="message-title" lines={["Three ways", "to reach us."]} className="mt-6 text-[clamp(2.8rem,5vw,5rem)]" />
            <ul data-stagger className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {WAYS.map((w) => (
                <li key={w.h}>
                  <a
                    href={w.href}
                    {...(w.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group grid grid-cols-[5rem_1fr_auto] items-start gap-4 py-6"
                  >
                    <span className="pt-1.5 font-mono text-[11px] tracking-[0.2em] text-bone/40 uppercase">{w.h}</span>
                    <span>
                      <span className="block text-2xl leading-tight font-semibold tracking-tight whitespace-pre-line transition-colors group-hover:text-gold">
                        {w.body}
                      </span>
                      <span className="mt-1 block text-sm text-bone/50">{w.note}</span>
                    </span>
                    <span className="grid size-10 place-items-center rounded-full bg-white/5 transition-[transform,background-color] duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-gold group-hover:text-ink">
                      <ArrowUpRight className="size-4" />
                    </span>
                    {w.external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div data-up>
            <ContactForm />
          </div>
        </div>
      </section>

      <Visit />
    </PageShell>
  );
}
