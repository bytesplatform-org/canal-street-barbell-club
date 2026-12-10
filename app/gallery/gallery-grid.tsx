"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { setScrollLocked } from "../_components/smooth-scroll";
import { ArrowLeft, ArrowRight } from "../_components/ui";

export type Shot = { src: string; alt: string; tag: string; caption: string; span: string; aspect: string; position?: string };

/**
 * Editorial photo grid; each photo opens from a small window as you scroll and
 * drifts inside its frame. Click for a full-screen view with arrows and keys.
 */
export function GalleryGrid({ shots }: { shots: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const show = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setOpen(i);
  };
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length)), [shots.length]);

  useEffect(() => {
    const d = dialog.current!;
    if (open !== null && !d.open) {
      d.showModal();
      setScrollLocked(true);
    }
    if (open === null && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => {
    const d = dialog.current!;
    const onClose = () => {
      setScrollLocked(false);
      setOpen(null);
      lastFocus.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    d.addEventListener("close", onClose);
    d.addEventListener("keydown", onKey);
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("keydown", onKey);
    };
  }, [step]);

  const cur = open === null ? null : shots[open];

  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-12">
        {shots.map((s, i) => (
          <li key={s.src} className={s.span}>
            <figure>
              <button
                type="button"
                onClick={() => show(i)}
                data-clip
                data-cursor="View"
                className={`group relative block w-full overflow-hidden rounded-[28px] bg-coal ${s.aspect}`}
              >
                <span data-parallax="7" className="absolute -inset-y-[10%] inset-x-0 block">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    loading={i < 2 ? "eager" : undefined}
                    sizes="(min-width: 640px) 60vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-105"
                    style={{ objectPosition: s.position ?? "50% 50%" }}
                  />
                </span>
                <span className="absolute top-4 left-4 rounded-full bg-ink/70 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-bone uppercase backdrop-blur">
                  {String(i + 1).padStart(2, "0")} · {s.tag}
                </span>
                <span className="sr-only">Open larger view</span>
              </button>
              <figcaption data-up className="mt-4 flex items-baseline justify-between gap-6 px-1">
                <span className="display text-3xl">{s.tag}</span>
                <span className="max-w-[40ch] text-right text-sm text-bone/55">{s.caption}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={cur ? `${cur.tag}: ${cur.alt}` : "Photo"}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-ink/95 p-0 text-bone backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
      >
        {cur && (
          <div className="flex h-full flex-col p-4 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs tracking-[0.18em] text-bone/60 uppercase">
                {String(open! + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")} · {cur.tag}
              </p>
              <button type="button" onClick={close} autoFocus className="rounded-full bg-bone px-5 py-2.5 text-sm font-medium text-ink">
                Close
              </button>
            </div>
            <div className="relative my-6 flex-1">
              <Image key={cur.src} src={cur.src} alt={cur.alt} fill sizes="100vw" className="animate-[fade-in_.5s_ease-out] object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4">
              <p className="max-w-xl text-bone/70">{cur.caption}</p>
              <div className="flex gap-2">
                <button type="button" onClick={() => step(-1)} className="grid size-12 place-items-center rounded-full bg-white/10 hover:bg-gold hover:text-ink">
                  <ArrowLeft />
                  <span className="sr-only">Previous photo</span>
                </button>
                <button type="button" onClick={() => step(1)} className="grid size-12 place-items-center rounded-full bg-white/10 hover:bg-gold hover:text-ink">
                  <ArrowRight />
                  <span className="sr-only">Next photo</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
