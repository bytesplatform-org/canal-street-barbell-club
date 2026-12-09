"use client";

/**
 * A tiny gate between the curtains and everything that animates in after them.
 * The intro calls `finishIntro()` as the hex curtain starts to lift; a page
 * transition holds the gate while it covers the screen and releases it as it
 * lifts. Anything that wants to wait calls `afterIntro(fn)` (runs at once if open).
 */
let done = false;
let held = false;
const waiting = new Set<() => void>();

const flush = () => {
  if (!done || held) return;
  const fns = [...waiting];
  waiting.clear();
  fns.forEach((fn) => fn());
};

/** True once the intro has played (or been skipped) in this tab. */
export const introDone = () => done;

export function finishIntro() {
  if (done) return;
  done = true;
  flush();
}

/** A page transition is covering the screen: new pages wait before animating in. */
export function holdIntro() {
  held = true;
}

/** The transition is lifting: let the new page animate in. */
export function releaseIntro() {
  held = false;
  flush();
}

export function afterIntro(fn: () => void) {
  if (done && !held) {
    fn();
    return () => {};
  }
  waiting.add(fn);
  return () => waiting.delete(fn);
}
