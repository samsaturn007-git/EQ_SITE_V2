"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import clsx from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  Mail01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { track } from "@/lib/track";
import { submitWaitlist } from "@/lib/waitlist";
import { WAITLIST } from "@/content/waitlist";
import { SITE } from "@/content/site";

type FormState = "idle" | "submitting" | "done" | "error";

const EASE = [0.16, 1, 0.3, 1] as const;

/* Punched left edge of the ticket — grey strip masked into perforations. */
const PERF_MASK: CSSProperties = {
  maskImage:
    "radial-gradient(circle at 6px center, transparent 4px, black 4.5px)",
  maskSize: "12px 24px",
  maskRepeat: "repeat-y",
  WebkitMaskImage:
    "radial-gradient(circle at 6px center, transparent 4px, black 4.5px)",
  WebkitMaskSize: "12px 24px",
  WebkitMaskRepeat: "repeat-y",
};

function TicketEdge() {
  return (
    <span
      aria-hidden
      className="absolute inset-y-0 left-0 hidden w-3 bg-paper-2 md:block"
      style={PERF_MASK}
    />
  );
}

function TicketHeader({ right }: { right: string }) {
  return (
    <div className="mb-6 flex items-center justify-between gap-3 border-b border-dashed border-line-strong pb-4">
      <span className="text-left font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">
        {WAITLIST.ticket.brand}
      </span>
      <span className="text-right font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">
        {right}
      </span>
    </div>
  );
}

function SuccessCheck() {
  return (
    <HugeiconsIcon
      icon={CheckmarkCircle02Icon}
      size={64}
      strokeWidth={1.2}
      aria-hidden
      className="mx-auto text-accent"
    />
  );
}

export function WaitlistForm({ className }: { className?: string }) {
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [shaking, setShaking] = useState(false);
  const reduced = useReducedMotion();
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  // The form unmounts on success, dropping keyboard/screen-reader focus to
  // <body> — move it onto the confirmation so the outcome is announced.
  useEffect(() => {
    if (state === "done") successHeadingRef.current?.focus();
  }, [state]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("submitting");
    setError(null);
    try {
      // Static export — no API routes; the browser writes to Supabase
      // directly (insert-only publishable key, see lib/waitlist.ts).
      await submitWaitlist(data);
      track("waitlist_submitted");
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
      setShaking(true);
    }
  }

  if (state === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
        role="status"
        className={clsx(
          "card relative overflow-hidden p-8 text-center sm:p-10",
          className,
        )}
      >
        <span aria-hidden className="bg-sunset absolute inset-x-0 top-0 h-[3px]" />
        <TicketEdge />
        <TicketHeader right={WAITLIST.ticket.confirmed} />
        <motion.span
          initial={reduced ? false : { opacity: 0, scale: 1.15, rotate: 6 }}
          animate={reduced ? undefined : { opacity: 1, scale: 1, rotate: 6 }}
          transition={{ duration: 0.4, ease: EASE, delay: 0.9 }}
          className="stamp stamp-success absolute right-6 top-6"
          style={{ "--stamp-r": "6deg" } as CSSProperties}
        >
          {WAITLIST.ticket.stamp}
          <br />
          {WAITLIST.ticket.stampLine2}
        </motion.span>
        <SuccessCheck />
        <h3
          ref={successHeadingRef}
          tabIndex={-1}
          className="display mt-5 text-3xl outline-none"
        >
          {WAITLIST.success.title}
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-muted">{WAITLIST.success.sub}</p>
        <ol className="mx-auto mt-6 max-w-sm space-y-3 text-left">
          {WAITLIST.success.next.map((step, i) => (
            <motion.li
              key={step}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: EASE, delay: 0.5 + i * 0.12 }}
              className="flex items-start gap-3"
            >
              <span
                aria-hidden
                className="mt-[0.5em] inline-block size-1.5 shrink-0 rounded-full bg-accent"
              />
              <span className="body-tight text-ink-soft">{step}</span>
            </motion.li>
          ))}
        </ol>
        <div className="mt-8 border-t border-line pt-6">
          <p className="fig-caption mb-4">{WAITLIST.success.talk}</p>
          <div className="flex justify-center">
            <a
              href={`mailto:${SITE.contactEmail}`}
              onClick={() => track("cta_email", { source: "waitlist-success" })}
              className="btn btn-ghost text-sm"
            >
              <HugeiconsIcon icon={Mail01Icon} size={15} strokeWidth={1.8} aria-hidden />
              {WAITLIST.success.email}
            </a>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      onAnimationEnd={() => setShaking(false)}
      className={clsx(
        "card relative overflow-hidden p-6 sm:p-8",
        shaking && "shake",
        className,
      )}
    >
      {/* sunset foil strip — this pass is first class */}
      <span aria-hidden className="bg-sunset absolute inset-x-0 top-0 h-[3px]" />
      <TicketEdge />
      <TicketHeader right={WAITLIST.ticket.admit} />

      {/* the seat row — special access, one of 95 */}
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-saffron">
            Special access
          </p>
          <p className="display mt-1.5 text-[1.7rem] leading-none text-ink">
            First <span className="text-accent">95</span> only
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-faint">
            {WAITLIST.ticket.seatLabel}
          </p>
          <p className="display mt-1 text-[1.35rem] leading-none tabular-nums text-ink">
            № <span className="text-faint">—</span>{" "}
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted">
              {WAITLIST.ticket.seatOf}
            </span>
          </p>
        </div>
      </div>

      {/* what the seat buys — small print, up front */}
      <ul className="mb-6 flex flex-wrap gap-2 border-b border-dashed border-line-strong pb-6">
        {WAITLIST.ticket.perks.map((perk) => (
          <li
            key={perk}
            className="flex items-center gap-1.5 rounded-full border border-line bg-paper-2 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted"
          >
            <HugeiconsIcon
              icon={Tick02Icon}
              size={11}
              strokeWidth={2.2}
              className="shrink-0 text-accent"
              aria-hidden
            />
            {perk}
          </li>
        ))}
      </ul>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink-soft">
            {WAITLIST.fields.name}
          </span>
          <input
            name="name"
            required
            maxLength={100}
            className="input-premium"
            placeholder="Asha Patel"
            autoComplete="name"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink-soft">
            {WAITLIST.fields.business}
          </span>
          <input
            name="business"
            required
            maxLength={140}
            className="input-premium"
            placeholder="Asha's Café"
            autoComplete="organization"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink-soft">
            {WAITLIST.fields.industry}
          </span>
          <select name="industry" required className="input-premium" defaultValue="">
            <option value="" disabled>
              Select…
            </option>
            {WAITLIST.industries.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink-soft">
            {WAITLIST.fields.city}
          </span>
          <input
            name="city"
            required
            maxLength={80}
            className="input-premium"
            placeholder="Mumbai"
            autoComplete="address-level2"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium text-ink-soft">
            {WAITLIST.fields.whatsapp}
          </span>
          <input
            name="whatsapp"
            required
            type="tel"
            inputMode="tel"
            pattern="[0-9+\s-]{8,16}"
            title="Enter a valid phone number"
            maxLength={16}
            className="input-premium"
            placeholder="+91 98XXX XXXXX"
            autoComplete="tel"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium text-ink-soft">
            {WAITLIST.fields.timeSink}
          </span>
          <textarea
            name="timeSink"
            maxLength={600}
            rows={3}
            className="input-premium h-auto py-3"
            placeholder="Replying to DMs at midnight…"
          />
        </label>
        {/* Honeypot — hidden from humans, bots fill it in. */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
      </div>
      {error && (
        <p role="alert" className="mt-4 text-sm font-medium text-accent-deep">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={state === "submitting"}
        className="btn btn-primary mt-6 w-full text-base disabled:opacity-60"
      >
        {state === "submitting" ? (
          <>
            <span
              aria-hidden
              className="spinner inline-block size-4 rounded-full border-[1.5px] border-paper/30 border-t-paper"
            />
            Joining…
          </>
        ) : (
          WAITLIST.submit
        )}
      </button>
      <p className="fig-caption mt-4 text-center">{WAITLIST.privacyNote}</p>
    </form>
  );
}
