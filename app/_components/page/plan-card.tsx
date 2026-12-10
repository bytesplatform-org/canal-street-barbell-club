import type { Plan } from "../../_lib/content";
import { LINKS } from "../../_lib/site";
import { CTA, Price } from "../ui";

/** One plan: label, name, price, what's in it, and a Sign up now button. */
export function PlanCard({ plan, label, tone = "dark" }: { plan: Plan; label: string; tone?: "dark" | "light" }) {
  const best = plan.best;
  const surface = best ? "bg-gold text-ink" : tone === "light" ? "bg-mist text-ink ring-1 ring-ink/10" : "bg-ash/90 ring-1 ring-white/10";
  const muted = best || tone === "light" ? "text-ink/60" : "text-bone/50";

  return (
    <article className={`relative flex flex-col overflow-hidden rounded-[26px] p-7 ${surface}`}>
      {best && (
        <span className="absolute top-6 right-6 rounded-full bg-ink px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-gold uppercase">
          Best value
        </span>
      )}
      <p className={`font-mono text-xs tracking-[0.18em] uppercase ${muted}`}>{label}</p>
      <h3 className="mt-2 pr-24 text-2xl font-semibold tracking-tight">{plan.name}</h3>
      <p className="mt-8">
        <Price value={plan.price} className="text-[clamp(4rem,6vw,5.5rem)]" />
      </p>
      <p className={`text-sm ${muted}`}>
        {plan.unit}
        {plan.perMonth && ` · works out to $${plan.perMonth}/mo`}
      </p>
      <ul className="mt-7 space-y-2.5 text-[15px]">
        {plan.points.map((pt) => (
          <li key={pt} className="flex items-center gap-3">
            <span className={`size-2.5 shrink-0 rounded-full ${best ? "bg-ink" : "bg-gold"}`} aria-hidden />
            {pt}
          </li>
        ))}
      </ul>
      {plan.note && <p className={`mt-6 text-sm ${muted}`}>{plan.note}</p>}
      <div className="mt-auto pt-8">
        <CTA href={LINKS.join} external variant={best ? "dark" : tone === "light" ? "dark" : "gold"}>
          Sign up now
        </CTA>
      </div>
    </article>
  );
}
