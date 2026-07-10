import clsx from "clsx";

/**
 * EqMark — the "Eq." brand wordmark. Two artworks (black-E for light
 * surfaces, white-E for dark ones) are stacked and crossfaded by the
 * `dark` flag so the mark stays legible as the nav rides from the photo
 * hero onto paper. Plain <img> (tiny transparent PNGs) so it renders
 * everywhere, including tooling captures.
 */
export function EqMark({
  dark = false,
  className,
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={clsx("relative inline-block", className)}
      role="img"
      aria-label="Equator"
    >
      {/* light surfaces: black E + magenta q */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/eq-mark-light.png"
        alt=""
        aria-hidden
        draggable={false}
        className={clsx(
          "h-full w-auto select-none transition-opacity duration-500",
          dark ? "opacity-0" : "opacity-100 dark:opacity-0"
        )}
      />
      {/* dark surfaces: white E + magenta q */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/eq-mark-dark.png"
        alt=""
        aria-hidden
        draggable={false}
        className={clsx(
          "absolute inset-0 h-full w-auto select-none transition-opacity duration-500",
          dark ? "opacity-100" : "opacity-0 dark:opacity-100"
        )}
      />
    </span>
  );
}
