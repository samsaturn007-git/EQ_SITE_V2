"use client";

import { ReactNode } from "react";
import clsx from "clsx";
import { track } from "@/lib/track";
import { HugeiconsIcon } from "@hugeicons/react";
import { Mail01Icon } from "@hugeicons/core-free-icons";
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

/**
 * Primary conversion CTA — opens the global waitlist modal.
 * `source` labels the analytics event with where on the site it was clicked.
 */
export function WaitlistButton({
  source,
  variant = "primary",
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

/** Contact CTA — opens the visitor's mail client to the founders' inbox. */
export function ContactButton({
  source,
  variant = "ghost",
  size = "md",
  className,
  label = CTA.contact,
}: {
  source: string;
  variant?: Variant;
  size?: keyof typeof SIZE;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={`mailto:${SITE.contactEmail}`}
      onClick={() => track("cta_contact", { source })}
      className={clsx(VARIANT[variant], SIZE[size], className)}
    >
      <HugeiconsIcon icon={Mail01Icon} size={16} strokeWidth={1.8} aria-hidden />
      {label}
    </a>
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
