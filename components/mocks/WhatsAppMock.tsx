import clsx from "clsx";
import type { WaMessage } from "@/content/home";

/**
 * WhatsAppMock — the site's core visual device (PRD §3.4).
 * A phone-frame card with a WhatsApp-green header and chat bubbles.
 * Static JSX; all copy arrives as data so the team can edit it in /content.
 */
export function WhatsAppMock({
  messages,
  className,
  time = "9:41",
  compact = false,
}: {
  messages: readonly WaMessage[];
  className?: string;
  time?: string;
  compact?: boolean;
}) {
  return (
    // crop-marks live on this relative wrapper: the frame's overflow-hidden
    // (needed for the rounded corners) would clip the corner registration marks
    <div
      className={clsx(
        "wa-scope crop-marks relative",
        compact ? "max-w-xs" : "w-full max-w-sm",
        className
      )}
      style={{ color: "var(--color-faint)" }}
    >
      <div
        className="w-full overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-[0_2px_6px_rgba(20,38,61,0.06),0_28px_60px_-36px_rgba(20,38,61,0.35)]"
        role="img"
        aria-label="Example WhatsApp conversation with Equator"
      >
        {/* header */}
        <div className="flex items-center gap-3 bg-wa px-4 py-3 text-white">
          <div className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-white p-[7px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/eq-mark-light.png"
              alt="Equator"
              className="w-full object-contain"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold leading-tight">Equator</p>
            <p className="text-[0.68rem] leading-tight text-white/75">online</p>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-white/80" aria-hidden>
            <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
          </svg>
        </div>

        {/* chat */}
        <div className="space-y-2.5 bg-wa-bg px-3.5 py-4">
          {messages.map((m, i) => {
            const owner = m.from === "owner";
            return (
              <div key={i} className={clsx("flex", owner ? "justify-end" : "justify-start")}>
                <div
                  className={clsx(
                    "relative max-w-[85%] rounded-xl px-3 py-2 text-[0.82rem] leading-snug text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]",
                    owner ? "rounded-tr-sm bg-wa-out" : "rounded-tl-sm bg-white"
                  )}
                >
                  {m.voiceNote && (
                    <span className="mb-1 flex items-center gap-1.5 text-[#54656f]" aria-hidden>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z" />
                      </svg>
                      <span className="flex items-end gap-[2px]">
                        {[4, 8, 6, 10, 5, 9, 7, 4, 8, 5].map((h, j) => (
                          <span key={j} className="w-[2px] rounded-full bg-[#54656f]/60" style={{ height: h }} />
                        ))}
                      </span>
                      <span className="text-[0.65rem]">0:04</span>
                    </span>
                  )}
                  <p className="whitespace-pre-line">{m.text}</p>
                  {m.approvals && (
                    <div className="mt-2 flex gap-1.5 border-t border-black/5 pt-2">
                      {m.approvals.map((a) => (
                        <span
                          key={a}
                          className="rounded-md bg-[#f0f2f5] px-2.5 py-1 text-[0.72rem] font-medium text-[#0b7c72]"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="mt-0.5 block text-right text-[0.6rem] text-[#667781]">
                    {time}
                    {owner && <span className="ml-1 text-[#53bdeb]">✓✓</span>}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* input bar */}
        <div className="flex items-center gap-2 bg-[#f0f2f5] px-3.5 py-2.5">
          <div className="flex h-9 flex-1 items-center rounded-full bg-white px-4 text-[0.78rem] text-[#8696a0]">
            Message
          </div>
          <div className="grid size-9 shrink-0 place-items-center rounded-full bg-wa text-white" aria-hidden>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
