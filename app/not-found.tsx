import type { Metadata } from "next";
import { PageShell } from "./_components/page/shell";
import { CTA } from "./_components/ui";
import { LINKS } from "./_lib/site";

export const metadata: Metadata = {
  title: "Page not found | Canal Street Barbell Club",
};

/** A barbell whose plates read 4 0 4. */
function Bar() {
  const plate = (label: string, big: boolean) => (
    <span
      className={`display grid shrink-0 place-items-center rounded-[14px] bg-gold text-ink ${big ? "h-[clamp(9rem,22vw,17rem)] w-[clamp(3.2rem,7vw,5.5rem)] text-[clamp(2.6rem,5vw,4.4rem)]" : "h-[clamp(6.5rem,16vw,12rem)] w-[clamp(2.4rem,5vw,4rem)] text-[clamp(2rem,3.6vw,3.2rem)]"}`}
    >
      {label}
    </span>
  );
  return (
    <div data-hero-fade className="relative flex items-center justify-center" aria-hidden>
      <span className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 rounded-full bg-bone/80" />
      <span className="relative flex items-center gap-2">
        {plate("4", true)}
        {plate("0", false)}
      </span>
      <span className="relative w-[clamp(6rem,24vw,22rem)]" />
      <span className="relative flex items-center gap-2">
        {plate("0", false)}
        {plate("4", true)}
      </span>
    </div>
  );
}

export default function NotFound() {
  return (
    <PageShell>
      <section id="top" className="flex min-h-svh flex-col justify-center bg-ink px-5 pt-36 pb-24 sm:px-10 lg:px-14">
        <div className="mx-auto w-full max-w-[1500px]">
          <Bar />
          <div className="mt-16 flex flex-col items-center text-center">
            <h1 className="display text-[clamp(4.5rem,13vw,13rem)]">
              <span className="line-mask block">
                <span data-hero-line className="block">
                  Wrong <span className="text-gold">rack.</span>
                </span>
              </span>
            </h1>
            <p data-hero-fade className="mt-6 max-w-md text-lg text-bone/70">
              This page isn&apos;t where it should be. Maybe it got moved, maybe the link was mistyped. Re-rack and go again.
            </p>
            <div data-hero-fade className="mt-9 flex flex-wrap justify-center gap-3">
              <CTA href={LINKS.join} external>
                Sign up now
              </CTA>
              <CTA href="/" variant="glass">
                Back home
              </CTA>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
