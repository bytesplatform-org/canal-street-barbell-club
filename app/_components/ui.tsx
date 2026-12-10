import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type IconProps = { className?: string };

export const ArrowUpRight = ({ className = "size-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden>
    <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowRight = ({ className = "size-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden>
    <path d="M4 12h16m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowLeft = ({ className = "size-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden>
    <path d="M20 12H4m6 6-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const variants = {
  gold: "bg-gold text-ink",
  dark: "bg-ink text-bone",
  light: "bg-chalk text-ink",
  glass: "bg-white/10 text-bone backdrop-blur-md ring-1 ring-white/15",
} as const;

const dots = {
  gold: "bg-ink text-gold",
  dark: "bg-gold text-ink",
  light: "bg-ink text-chalk",
  glass: "bg-bone text-ink",
} as const;

/**
 * Pill link with a rolling label and an arrow chip, as in the reference.
 * External links open in a new tab.
 */
export function CTA({
  href,
  children,
  variant = "gold",
  external,
  className = "",
  icon = true,
  ...rest
}: {
  href: string;
  children: string;
  variant?: keyof typeof variants;
  external?: boolean;
  icon?: boolean;
} & Omit<ComponentProps<"a">, "children">) {
  // pages on this site go through the router; everything else is a plain link
  const Tag = href.startsWith("/") ? Link : "a";
  return (
    <Tag
      href={href}
      data-magnetic
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center gap-3 rounded-full py-2 pl-5 text-[15px] font-medium tracking-tight transition-[box-shadow] duration-500 ${icon ? "pr-2" : "pr-5"} ${variants[variant]} ${className}`}
      {...rest}
    >
      <span className="roll">
        <span data-text={children}>{children}</span>
      </span>
      {icon && (
        <span
          className={`grid size-8 place-items-center rounded-full transition-transform duration-500 ease-out-expo group-hover:rotate-45 ${dots[variant]}`}
        >
          <ArrowUpRight className="size-3.5" />
        </span>
      )}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </Tag>
  );
}

/** Outlined label chip, e.g. "Sport center" in the reference. */
export function Chip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-current/30 px-4 py-1.5 text-sm tracking-tight ${className}`}
    >
      {children}
    </span>
  );
}

/** Small mono eyebrow with a dot bullet. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] ${className}`}>
      <span className="rounded-full inline-block size-2.5 bg-gold" aria-hidden />
      {children}
    </p>
  );
}

/**
 * Display heading split into masked lines. Scroll headings rise line by line
 * as they enter (see Motion); hero headings rise once on load.
 */
export function Lines({
  lines,
  accent = [],
  as: Tag = "h2",
  hero = false,
  accentClass = "text-gold",
  className = "",
  id,
}: {
  lines: string[];
  accent?: number[];
  as?: "h1" | "h2" | "h3";
  hero?: boolean;
  accentClass?: string;
  className?: string;
  id?: string;
}) {
  return (
    <Tag id={id} {...(hero ? {} : { "data-title": "" })} className={`display ${className}`}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask block">
          <span {...(hero ? { "data-hero-line": "" } : {})} className={`block ${accent.includes(i) ? accentClass : ""}`}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/** A pill-shaped price with the dollar sign raised, as on the sauna cards. */
export function Price({ value, className = "" }: { value: string; className?: string }) {
  return (
    <span className={`display leading-none ${className}`}>
      <span className="align-top text-[0.45em]">$</span>
      {value}
    </span>
  );
}
