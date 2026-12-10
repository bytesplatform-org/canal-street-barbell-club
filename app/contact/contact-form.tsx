"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "./actions";
import { ArrowUpRight } from "../_components/ui";

const TOPICS = ["Membership", "Sauna", "Personal training", "Merch", "Something else"];
const initial: ContactState = { status: "idle" };

const field =
  "mt-2 w-full rounded-2xl bg-white/[0.04] px-5 py-4 text-lg text-bone ring-1 ring-white/10 transition-[box-shadow,background-color] outline-none placeholder:text-bone/30 focus:bg-white/[0.07] focus:ring-2 focus:ring-gold aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-400";

/** Name, how to reply, topic and message, sent by a server action. */
export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);

  if (state.status === "sent") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col justify-center rounded-[28px] bg-gold p-10 text-ink">
        <p className="font-mono text-xs tracking-[0.18em] text-ink/60 uppercase">Message sent</p>
        <p className="display mt-4 text-[clamp(3rem,6vw,5.5rem)]">Got it. Talk soon.</p>
        <p className="mt-4 max-w-sm text-ink/70">Thanks for reaching out. The club will get back to you as soon as it can.</p>
      </div>
    );
  }

  const v = state.values;
  const e = state.errors ?? {};

  return (
    <form action={action} noValidate className="rounded-[28px] bg-ash/70 p-6 ring-1 ring-white/10 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="font-mono text-[11px] tracking-[0.18em] text-bone/50 uppercase">Your name</span>
          <input name="name" autoComplete="name" required defaultValue={v?.name} aria-invalid={!!e.name} aria-describedby={e.name ? "err-name" : undefined} className={field} placeholder="Jordan" />
          {e.name && <span id="err-name" className="mt-2 block text-sm text-red-300">{e.name}</span>}
        </label>
        <label className="block">
          <span className="font-mono text-[11px] tracking-[0.18em] text-bone/50 uppercase">Email or phone</span>
          <input name="reply" autoComplete="email" required defaultValue={v?.reply} aria-invalid={!!e.reply} aria-describedby={e.reply ? "err-reply" : undefined} className={field} placeholder="you@email.com" />
          {e.reply && <span id="err-reply" className="mt-2 block text-sm text-red-300">{e.reply}</span>}
        </label>
      </div>

      <fieldset className="mt-8">
        <legend className="font-mono text-[11px] tracking-[0.18em] text-bone/50 uppercase">About</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {TOPICS.map((t, i) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="topic" value={t} defaultChecked={v ? v.topic === t : i === 0} className="peer sr-only" />
              <span className="inline-block rounded-full px-4 py-2 text-sm ring-1 ring-white/15 transition-colors peer-checked:bg-gold peer-checked:text-ink peer-checked:ring-gold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold hover:bg-white/10">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-8 block">
        <span className="font-mono text-[11px] tracking-[0.18em] text-bone/50 uppercase">Message</span>
        <textarea name="message" rows={5} required defaultValue={v?.message} aria-invalid={!!e.message} aria-describedby={e.message ? "err-message" : undefined} className={`${field} resize-y`} placeholder="What can we help with?" />
        {e.message && <span id="err-message" className="mt-2 block text-sm text-red-300">{e.message}</span>}
      </label>

      {/* honeypot */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p aria-live="polite" className="max-w-sm text-sm text-red-300">
          {state.message}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex items-center gap-3 rounded-full bg-gold py-2 pr-2 pl-6 text-[15px] font-medium text-ink transition-opacity disabled:opacity-60"
        >
          <span className="roll">
            <span data-text={pending ? "Sending…" : "Send message"}>{pending ? "Sending…" : "Send message"}</span>
          </span>
          <span className="grid size-9 place-items-center rounded-full bg-ink text-gold transition-transform duration-500 ease-out-expo group-hover:rotate-45">
            <ArrowUpRight className="size-4" />
          </span>
        </button>
      </div>
    </form>
  );
}
