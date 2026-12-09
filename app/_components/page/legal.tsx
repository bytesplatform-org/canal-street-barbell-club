import type { ReactNode } from "react";
import { PageHero } from "./hero";
import { Eyebrow } from "../ui";

export type LegalSection = { id: string; h: string; body: ReactNode };

/** Long-form legal text: a sticky contents list beside readable sections. */
export function LegalPage({ crumb, lines, updated, intro, sections }: { crumb: string; lines: string[]; updated: string; intro: ReactNode; sections: LegalSection[] }) {
  return (
    <>
      <PageHero crumb={crumb} lines={lines} intro={intro} actions={<p className="font-mono text-xs tracking-[0.18em] text-bone/45 uppercase">Last updated {updated}</p>} />
      <section className="relative z-10 rounded-t-[40px] bg-chalk px-5 py-24 text-ink sm:px-10 lg:px-14 lg:py-32">
        <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-[0.5fr_1.5fr]">
          <nav aria-label="Contents" className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow className="text-ink/60">Contents</Eyebrow>
            <ol className="mt-5 space-y-1 text-[15px]">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex gap-3 py-1.5 text-ink/70 hover:text-ink">
                    <span className="font-mono text-xs text-ink/35 pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                    {s.h}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-[70ch]">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} data-up className="scroll-mt-28 border-t border-ink/10 py-10 first:border-t-0 first:pt-0">
                <h2 className="flex items-baseline gap-4 text-3xl font-semibold tracking-tight">
                  <span className="font-mono text-sm text-ink/35">{String(i + 1).padStart(2, "0")}</span>
                  {s.h}
                </h2>
                <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink/70 [&_a]:text-ink [&_a]:underline [&_a]:decoration-ink/30 [&_a]:underline-offset-4 [&_li]:pl-1 [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
