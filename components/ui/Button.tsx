"use client";

import { ReactNode } from "react";
import clsx from "clsx";
import { track } from "@vercel/analytics";
import { SITE, CTA } from "@/content/site";
import { useWaitlist } from "@/components/waitlist/waitlist-context";

type Variant = "primary" | "ink" | "ghost" | "cream" | "ghost-dark" | "glass";

const VARIANT: Record<Variant, string> = {
  primary: "btn btn-primary",
  ink: "btn btn-ink",
  ghost: "btn btn-ghost",
  cream: "btn btn-cream",
  "ghost-dark": "btn btn-ghost-dark",
  glass: "btn btn-glass",
};

const SIZE = {
  md: "text-sm",
  lg: "text-base px-7 py-4",
};

function WhatsAppGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.7-.8-.22-.09-.39-.13-.56.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.06-.25-.12-1.05-.38-2-1.23-.73-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

/**
 * Primary conversion CTA — a wa.me deep link. Always the teal button.
 * `source` labels the analytics event with where on the site it was clicked.
 */
export function WhatsAppButton({
  source,
  variant = "primary",
  size = "md",
  className,
  label = CTA.whatsapp,
}: {
  source: string;
  variant?: Variant;
  size?: keyof typeof SIZE;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={SITE.waLink}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("cta_whatsapp", { source })}
      className={clsx(VARIANT[variant], SIZE[size], className)}
    >
      <WhatsAppGlyph />
      {label}
    </a>
  );
}

/** Secondary conversion CTA — opens the global waitlist modal. */
export function WaitlistButton({
  source,
  variant = "ghost",
  size = "md",
  className,
  label = CTA.waitlist,
}: {
  source: string;
  variant?: Variant;
  size?: keyof typeof SIZE;
  className?: string;
  label?: string;
}) {
  const { open } = useWaitlist();
  return (
    <button
      type="button"
      onClick={() => {
        track("cta_waitlist", { source });
        open();
      }}
      className={clsx(VARIANT[variant], SIZE[size], className)}
    >
      {label}
    </button>
  );
}

/** Plain link-styled button for anything else. */
export function Button({
  children,
  href,
  onClick,
  variant = "ghost",
  size = "md",
  className,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  size?: keyof typeof SIZE;
  className?: string;
}) {
  const cls = clsx(VARIANT[variant], SIZE[size], className);
  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
