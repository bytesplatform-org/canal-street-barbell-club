/** A gold band of words running sideways forever; CSS only. */
export function Marquee({ words, className = "" }: { words: string[]; className?: string }) {
  const run = (hidden: boolean) => (
    <div className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {words.map((w, i) => (
        <span key={i} className="flex items-center gap-10">
          <span className="display text-[clamp(2.4rem,5vw,4.5rem)] whitespace-nowrap">{w}</span>
          <span className="inline-block size-4 rotate-45 bg-ink" aria-hidden />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden bg-gold py-5 text-ink ${className}`}>
      <div className="flex w-max animate-[marquee-x_28s_linear_infinite]">
        {run(false)}
        {run(true)}
      </div>
    </div>
  );
}
