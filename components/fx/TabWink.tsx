"use client";

import { useEffect } from "react";

/**
 * TabWink — when the visitor tabs away, the title calls them back in
 * the site's voice and the favicon leaves one streetlight on. Both are
 * restored exactly on return (title cached at hide-time so route-change
 * titles are respected). No intervals while visible.
 */

// a 32×32 midnight square with a single gold streetlight left on
const NIGHT_ICON =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#090e1c"/><circle cx="16" cy="16" r="5" fill="#f5b942"/></svg>`
  );

export default function TabWink() {
  useEffect(() => {
    let cachedTitle: string | null = null;
    let cachedIcon: string | null = null;
    let laterId: ReturnType<typeof setTimeout> | undefined;

    const icon = () =>
      document.querySelector<HTMLLinkElement>("link[rel='icon']");

    const onVisibility = () => {
      try {
        if (document.visibilityState === "hidden") {
          cachedTitle = document.title;
          document.title = "aate raho… — Equator";
          laterId = setTimeout(() => {
            document.title = "the agents are still working — Equator";
          }, 30_000);
          const l = icon();
          if (l) {
            cachedIcon = l.href;
            l.href = NIGHT_ICON;
          }
        } else {
          clearTimeout(laterId);
          if (cachedTitle !== null) document.title = cachedTitle;
          const l = icon();
          if (l && cachedIcon !== null) l.href = cachedIcon;
        }
      } catch {
        /* cosmetic only */
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearTimeout(laterId);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return null;
}
