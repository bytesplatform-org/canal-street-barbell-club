import type { Metadata } from "next";
import { PageHero } from "../_components/page/hero";
import { PageShell } from "../_components/page/shell";
import { CTA, Eyebrow, Lines } from "../_components/ui";
import { GYM_PASSES } from "../_lib/content";
import { CLUB, LINKS } from "../_lib/site";

export const metadata: Metadata = {
  title: "Gym Rules and Member Policies | Canal Street Barbell Club",
  description: "House rules for a 24/7 club: no tailgating, re-rack your weights, guests and minors, sauna and tanning, and what to do in an emergency after hours.",
};

/*
 * Draft rules for the owner to confirm, especially the minimum age and the
 * guest policy. Edit the wording here; the page lays itself out.
 */
const GROUPS = [
  {
    id: "access",
    title: "Getting in",
    rules: [
      { t: "No tailgating.", d: "Never let anyone in behind you, even someone you know. Make sure the door shuts after you." },
      { t: "Your access is yours.", d: "Don't lend your key or share your account. You're responsible for anyone you let in." },
      { t: "Everyone needs a plan.", d: `Every person in the club needs their own membership or pass. Bringing a friend? They can buy a $${GYM_PASSES[0].price} day pass online first.` },
      { t: "Under 18?", d: "Members under 18 need a parent or guardian to sign up with them. Ask the club about age limits before you join." },
    ],
  },
  {
    id: "floor",
    title: "On the floor",
    rules: [
      { t: "Re-rack everything.", d: "Plates off the bar, dumbbells back on the rack, pins back in. Leave it how you'd want to find it." },
      { t: "Wipe it down.", d: "Clean benches, pads and handles after you use them." },
      { t: "Use collars and safeties.", d: "Collars on loaded bars, and set the rack safeties whenever you squat or bench alone." },
      { t: "Control the weight.", d: "Lower weights under control. Protect the floor, the equipment and the people around you." },
      { t: "Share the gear.", d: "Let others work in between your sets, especially at busy times." },
      { t: "Dress to train.", d: "Athletic clothes and closed shoes on the floor." },
    ],
  },
  {
    id: "sauna",
    title: "Sauna and tanning",
    rules: [
      { t: "Towel down.", d: "Sit or lie on a towel in the sauna, and rinse off before you go in." },
      { t: "Know your limit.", d: "Keep sauna sessions to around 15–20 minutes and leave if you feel unwell." },
      { t: "Goggles in the bed.", d: "Wear UV eye protection for every tanning session, and wipe the bed down afterwards." },
      { t: "No glass or alcohol.", d: "Not in the sauna, not in the tanning room, not anywhere in the club." },
    ],
  },
  {
    id: "respect",
    title: "Respect",
    rules: [
      { t: "Be decent.", d: "No harassment, intimidation or abusive language, toward anyone." },
      { t: "Ask before you film.", d: "Film your own sets, but don't record other members without their permission." },
      { t: "Report problems.", d: `Broken equipment, a door that won't close, anything that doesn't look right: call the club on ${CLUB.phone}.` },
      { t: "Rules keep it open.", d: "Breaking them can cost you your membership. A 24/7 club only works if everyone looks after it." },
    ],
  },
];

const AFTER_HOURS = [
  "Tell someone when you're training alone late, and keep your phone on you.",
  "Don't max out alone. Use the rack safeties, or come back with a spotter.",
  "Know where the exits are, and keep doorways and walkways clear.",
  "Feel unwell? Stop, sit down, and call for help early.",
];

export default function RulesPage() {
  return (
    <PageShell>
      <PageHero
        crumb="Gym rules"
        lines={["House", "rules."]}
        intro={
          <p>
            The club is open 24/7 and <strong>often there&apos;s nobody from the club on site</strong>. These rules keep it safe, clean and open for everyone.
          </p>
        }
        actions={
          <CTA href={LINKS.join} external>
            Sign up now
          </CTA>
        }
      >
        {/* emergency first, where nobody can miss it */}
        <div data-hero-fade className="mt-16 grid gap-4 lg:mt-24 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-[28px] bg-lime p-8 text-ink sm:p-10">
            <p className="font-mono text-xs tracking-[0.18em] text-ink/60 uppercase">In an emergency</p>
            <p className="display mt-4 text-[clamp(4rem,9vw,8rem)]">Call 911.</p>
            <p className="mt-4 max-w-md text-lg text-ink/75">Then tell the dispatcher where you are:</p>
            <p className="display mt-2 text-[clamp(2rem,3.4vw,3rem)]">
              {CLUB.street}, {CLUB.city}
            </p>
            <p className="mt-6 text-ink/70">
              Once everyone is safe, let the club know on{" "}
              <a href={LINKS.phone} className="font-semibold underline underline-offset-4">
                {CLUB.phone}
              </a>
              .
            </p>
          </div>
          <div className="rounded-[28px] bg-ash/80 p-8 ring-1 ring-white/10 sm:p-10">
            <p className="font-mono text-xs tracking-[0.18em] text-lime uppercase">Training after hours</p>
            <ul className="mt-6 space-y-4 text-lg">
              {AFTER_HOURS.map((a) => (
                <li key={a} className="flex gap-3">
                  <span className="mt-2.5 size-2.5 shrink-0 rounded-full bg-lime" aria-hidden />
                  <span className="text-bone/80">{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageHero>

      <section className="relative z-10 rounded-t-[40px] bg-chalk px-5 py-28 text-ink sm:px-10 lg:px-14 lg:py-36">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[0.55fr_1.45fr]">
          <nav aria-label="Rule sections" className="hidden lg:sticky lg:top-32 lg:block lg:self-start">
            <Eyebrow className="text-ink/60">Sections</Eyebrow>
            <ol className="mt-6 space-y-1">
              {GROUPS.map((g, i) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="group flex items-baseline gap-4 py-2 text-2xl font-semibold tracking-tight hover:text-ink/60">
                    <span className="font-mono text-xs text-ink/40">{String(i + 1).padStart(2, "0")}</span>
                    {g.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-28">
            {GROUPS.map((g, gi) => {
              const offset = GROUPS.slice(0, gi).reduce((n, x) => n + x.rules.length, 0);
              return (
                <div key={g.id} id={g.id} className="scroll-mt-28">
                  <Lines lines={[g.title]} accent={[]} className="text-[clamp(3rem,6vw,6rem)]" />
                  <ol data-stagger className="mt-10 grid gap-4 sm:grid-cols-2">
                    {g.rules.map((r, i) => (
                      <li key={r.t} className="flex flex-col rounded-[24px] bg-mist p-7 ring-1 ring-ink/10">
                        <span className="font-mono text-sm text-ink/40">{String(offset + i + 1).padStart(2, "0")}</span>
                        <h3 className="mt-6 text-2xl font-semibold tracking-tight">{r.t}</h3>
                        <p className="mt-2 text-ink/65">{r.d}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
