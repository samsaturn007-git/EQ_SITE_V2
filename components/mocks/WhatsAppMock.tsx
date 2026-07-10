import clsx from "clsx";
import { HugeiconsIcon } from "@hugeicons/react";
import { CallIcon, Mic01Icon, TickDouble02Icon } from "@hugeicons/core-free-icons";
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
        {/* header — WhatsApp dark mode trades the green bar for slate */}
        <div className="flex items-center gap-3 bg-wa px-4 py-3 text-white dark:bg-[#202c33]">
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
          <HugeiconsIcon
            icon={CallIcon}
            size={16}
            strokeWidth={1.8}
            className="text-white/80"
            aria-hidden
          />
        </div>

        {/* chat */}
        <div className="space-y-2.5 bg-wa-bg px-3.5 py-4">
          {messages.map((m, i) => {
            const owner = m.from === "owner";
            return (
              <div key={i} className={clsx("flex", owner ? "justify-end" : "justify-start")}>
                <div
                  className={clsx(
                    "relative max-w-[85%] rounded-xl px-3 py-2 text-[0.82rem] leading-snug text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] dark:text-[#e9edef]",
                    owner ? "rounded-tr-sm bg-wa-out" : "rounded-tl-sm bg-white dark:bg-[#202c33]"
                  )}
                >
                  {m.voiceNote && (
                    <span className="mb-1 flex items-center gap-1.5 text-[#54656f] dark:text-[#8696a0]" aria-hidden>
                      <HugeiconsIcon icon={Mic01Icon} size={13} strokeWidth={1.8} />
                      <span className="flex items-end gap-[2px]">
                        {[4, 8, 6, 10, 5, 9, 7, 4, 8, 5].map((h, j) => (
                          <span key={j} className="w-[2px] rounded-full bg-[#54656f]/60 dark:bg-[#8696a0]/60" style={{ height: h }} />
                        ))}
                      </span>
                      <span className="text-[0.65rem]">0:04</span>
                    </span>
                  )}
                  <p className="whitespace-pre-line">{m.text}</p>
                  {m.approvals && (
                    <div className="mt-2 flex gap-1.5 border-t border-black/5 pt-2 dark:border-white/10">
                      {m.approvals.map((a) => (
                        <span
                          key={a}
                          className="rounded-md bg-[#f0f2f5] px-2.5 py-1 text-[0.72rem] font-medium text-[#0b7c72] dark:bg-[#2a3942] dark:text-[#00a884]"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="mt-0.5 flex items-center justify-end gap-1 text-right text-[0.6rem] text-[#667781] dark:text-[#8696a0]">
                    {time}
                    {owner && (
                      <HugeiconsIcon
                        icon={TickDouble02Icon}
                        size={12}
                        strokeWidth={2}
                        className="text-[#53bdeb]"
                        aria-hidden
                      />
                    )}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* input bar */}
        <div className="flex items-center gap-2 bg-[#f0f2f5] px-3.5 py-2.5 dark:bg-[#202c33]">
          <div className="flex h-9 flex-1 items-center rounded-full bg-white px-4 text-[0.78rem] text-[#8696a0] dark:bg-[#2a3942]">
            Message
          </div>
          <div className="grid size-9 shrink-0 place-items-center rounded-full bg-wa text-white" aria-hidden>
            <HugeiconsIcon icon={Mic01Icon} size={14} strokeWidth={1.8} />
          </div>
        </div>
      </div>
    </div>
  );
}
