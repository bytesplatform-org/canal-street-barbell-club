import Image from "next/image";
import type { ReactNode } from "react";
import { Lines } from "../ui";

/**
 * Inner-page opener: a crumb, a huge masked title that rises on load, a short
 * intro and actions, then an optional wide photo that opens out as you scroll.
 */
export function PageHero({
  crumb,
  lines,
  accent = [lines.length - 1],
  intro,
  actions,
  image,
  children,
}: {
  crumb: string;
  lines: string[];
  accent?: number[];
  intro: ReactNode;
  actions?: ReactNode;
  image?: { src: string; alt: string; position?: string };
  children?: ReactNode;
}) {
  return (
    <section id="top" className="relative bg-ink px-5 pt-36 pb-20 sm:px-10 lg:px-14 lg:pt-44">
      <div className="mx-auto max-w-[1500px]">
        <p data-hero-fade className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-bone/50 uppercase">
          <span className="inline-block size-2.5 rounded-full bg-gold" aria-hidden />
          <span className="hidden sm:inline">Canal Street Barbell Club</span> <span aria-hidden className="hidden sm:inline">/</span> <span className="text-bone/80">{crumb}</span>
        </p>
        <div className="mt-8 grid items-end gap-x-16 gap-y-10 lg:grid-cols-[1.35fr_1fr]">
          <Lines as="h1" hero lines={lines} accent={accent} className="text-[clamp(4rem,12vw,13rem)]" />
          <div className="pb-3">
            <div data-hero-fade className="max-w-[44ch] text-lg text-bone/70 [&_strong]:font-medium [&_strong]:text-bone">
              {intro}
            </div>
            {actions && (
              <div data-hero-fade className="mt-8 flex flex-wrap gap-3">
                {actions}
              </div>
            )}
          </div>
        </div>

        {image && (
          <div data-clip className="relative mt-16 aspect-[4/3] overflow-hidden rounded-[28px] bg-coal sm:aspect-[16/8] lg:mt-24">
            <div data-parallax="8" className="absolute -inset-y-[12%] inset-x-0">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                preload
                sizes="(min-width: 1500px) 1500px, 100vw"
                className="object-cover"
                style={{ objectPosition: image.position ?? "50% 50%" }}
              />
            </div>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
