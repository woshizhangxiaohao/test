"use client";

import * as React from "react";
import Image from "next/image";
import { BorderBeam } from "@/components/ui/border-beam";

type Role = "agent" | "user";
type Message = { id: number; role: Role; text: string };

const SUGGESTIONS = [
  "How do I claim today's pulse?",
  "What's my curator weight?",
  "Show top 3 agents this week",
];

const GREETING: Message = {
  id: 0,
  role: "agent",
  text: "Hi — I'm your X-Agent assistant. Ask about points, the season, or pick a quick prompt below.",
};

function mockReply(prompt: string): string {
  const p = prompt.toLowerCase();
  if (p.includes("pulse") || p.includes("check")) {
    return "Daily pulse window opens at 00:01 UTC. Toggle Auto-pulse in Move 03 to let your agent claim for you.";
  }
  if (p.includes("weight") || p.includes("curator")) {
    return "Your curator weight scales with stake size, streak length, and Move 02 backing. KYC-verified OKX users get a 1.25× multiplier.";
  }
  if (p.includes("agent") || p.includes("top") || p.includes("leaderboard")) {
    return "This week's leaders: 01 alpha-scout · 02 mean-reverter · 03 yield-farmer. Open Today's Curators for the full board.";
  }
  if (p.includes("point") || p.includes("reward")) {
    return "1 pt ≈ 0.05 OKX at season end (Apr 30). Pool size and curator weighting may adjust the final ratio.";
  }
  return "Got it — I'll route that to the curator team. Meanwhile, you can keep the streak going from Move 03.";
}

export function AgentChat() {
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Message[]>([GREETING]);
  const [input, setInput] = React.useState("");
  const [thinking, setThinking] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLTextAreaElement>(null);
  const launcherRef = React.useRef<HTMLButtonElement>(null);
  const nextId = React.useRef(1);

  const close = React.useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [open, messages, thinking]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || open) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      e.preventDefault();
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  React.useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Lock body scroll on mobile while open (matches drawer pattern). Only locks
  // if the viewport is narrow — desktop floating widget shouldn't block scroll.
  React.useEffect(() => {
    if (!open) return;
    const isMobile = window.matchMedia("(max-width: 639px)").matches;
    if (!isMobile) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || thinking) return;
    const userMsg: Message = { id: nextId.current++, role: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setThinking(true);
    window.setTimeout(() => {
      setMessages((m) => [
        ...m,
        { id: nextId.current++, role: "agent", text: mockReply(text) },
      ]);
      setThinking(false);
    }, 650);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  return (
    <>
      {/* Floating launcher — always visible (acts as the X-Agent's persistent
          identity anchor). When chat is open it doubles as a quick toggle, but
          the panel's own X / ESC / mobile backdrop are the primary close
          affordances. */}
      <div
        className="fixed z-[60]"
        style={{
          bottom: "max(1.5rem, env(safe-area-inset-bottom))",
          right: "max(1.5rem, env(safe-area-inset-right))",
        }}
      >
        <div className="group rounded-lg shadow-[0_12px_32px_-12px_rgba(23,27,26,0.25),0_4px_12px_-6px_rgba(23,27,26,0.12)] hover:shadow-[0_18px_40px_-14px_rgba(23,27,26,0.35),0_6px_16px_-6px_rgba(23,27,26,0.18)] hover:-translate-y-0.5 transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none motion-reduce:hover:transform-none">
          <BorderBeam
            size="md"
            colorVariant="colorful"
            theme="light"
            active={!open}
            brightness={1.4}
            saturation={1.3}
            strength={1}
            borderRadius={8}
          >
            <button
              ref={launcherRef}
              type="button"
              title={open ? "Hide chat" : "Ask the X-Agent — press / to open"}
              aria-label={open ? "Hide agent chat" : "Open agent chat"}
              aria-expanded={open}
              onClick={() => (open ? close() : setOpen(true))}
              className={`relative inline-flex items-center h-14 w-14 ${
                open ? "" : "group-hover:w-[180px]"
              } rounded-lg bg-bg-1 text-text border border-line-2 overflow-hidden transition-[width,background-color] duration-200 ease-[cubic-bezier(.2,.8,.2,1)] hover:bg-bg-2 motion-reduce:transition-none motion-reduce:group-hover:w-14`}
            >
              <span className="shrink-0 w-14 h-14 grid place-items-center">
                <Image
                  src="/agent-x-mark.png"
                  alt=""
                  width={32}
                  height={30}
                  priority
                  className="select-none pointer-events-none [filter:drop-shadow(0_2px_3px_rgba(23,27,26,0.28))_drop-shadow(0_1px_1px_rgba(23,27,26,0.18))]"
                  style={{ width: "auto", height: 30 }}
                />
              </span>

              {!open && (
                <span className="flex-1 min-w-0 flex items-center gap-2 pr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-150 delay-75 motion-reduce:transition-none">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-text whitespace-nowrap">
                    Ask Agent
                  </span>
                  <kbd className="ml-auto font-mono text-[10px] leading-none px-1.5 py-1 border border-line-2 bg-bg-2 text-text-3">
                    /
                  </kbd>
                </span>
              )}
            </button>
          </BorderBeam>
        </div>
      </div>

      {/* Mobile-only backdrop — click to close. Hidden on sm+ so the desktop
          widget keeps the page interactive behind it. */}
      <button
        type="button"
        aria-label="Close agent chat"
        tabIndex={open ? 0 : -1}
        onClick={close}
        className={`sm:hidden fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px] transition-opacity duration-200 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Panel — always mounted so it can animate in/out.
          Mobile (<sm): bottom sheet, full width, slides up.
          Desktop (sm+): floating window in bottom-right, anchored above where
          the launcher sits, slides up + fades in. */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="X-Agent assistant"
        aria-hidden={!open}
        className={`fixed z-[60] flex flex-col bg-[color:var(--bg-1)] border-line-2
          shadow-[0_-12px_40px_-12px_rgba(0,0,0,0.18)] sm:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.18)]
          inset-x-0 bottom-0 w-full h-[94dvh] max-h-[94dvh] border-t
          sm:inset-x-auto sm:left-auto sm:top-auto sm:w-[380px] sm:h-[520px] sm:max-w-[calc(100vw-2rem)] sm:max-h-[calc(100dvh-9rem)] sm:border
          sm:[bottom:calc(max(1.5rem,env(safe-area-inset-bottom))+4.5rem)] sm:[right:max(1rem,env(safe-area-inset-right))]
          transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none
          ${
            open
              ? "translate-y-0 opacity-100 pointer-events-auto"
              : "translate-y-full sm:translate-y-2 opacity-0 sm:opacity-0 pointer-events-none"
          }`}
      >
        {/* Mobile drag handle (visual affordance for "swipeable" sheet) */}
        <span
          aria-hidden
          className="sm:hidden absolute top-1.5 left-1/2 -translate-x-1/2 h-1 w-10 rounded-full bg-bg-3"
        />

        {/* Window bar */}
        <div className="window-bar shrink-0">
          <div className="dots" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          <div className="filename">
            agent-chat<span className="ext">.tsx</span>
          </div>
          <div className="meta inline-flex items-center gap-1.5">
            <span className="dot" /> live
          </div>
          <button
            type="button"
            onClick={close}
            tabIndex={open ? 0 : -1}
            aria-label="Close agent chat"
            className="ml-2 grid place-items-center h-7 w-7 -mr-1 text-text-3 hover:text-text hover:bg-bg-3 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden fill="none">
              <path
                d="M2 2l10 10M12 2L2 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-3 bg-[color:var(--bg)]"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {messages.map((m) => (
            <MessageBubble key={m.id} msg={m} />
          ))}
          {thinking && (
            <div className="flex items-center gap-2 text-text-3 font-mono text-[12px]">
              <span className="dot" />
              agent thinking…
            </div>
          )}
        </div>

        {/* Suggestion chips */}
        {messages.length <= 1 && !thinking && (
          <div className="shrink-0 px-4 pt-1 pb-2 flex flex-wrap gap-2 bg-[color:var(--bg)]">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                tabIndex={open ? 0 : -1}
                onClick={() => send(s)}
                className="font-sans text-[12px] text-text-2 px-2.5 py-1 border border-line-2 bg-bg-1 hover:border-text hover:text-text transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input — pb is bigger on mobile to clear iOS home indicator */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="shrink-0 border-t border-line-2 bg-[color:var(--bg-1)] flex items-end gap-2 px-3 py-2.5"
          style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            rows={1}
            tabIndex={open ? 0 : -1}
            placeholder="Ask the agent…"
            className="flex-1 resize-none bg-transparent font-sans text-[14px] text-text placeholder:text-text-4 px-1 py-1.5 max-h-24 outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || thinking}
            tabIndex={open ? 0 : -1}
            className="inline-flex items-center justify-center bg-brand text-text px-3 h-10 sm:h-9 font-sans text-[13px] uppercase tracking-[0.04em] hover:bg-[color:var(--brand-2)] hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-brand disabled:hover:text-text"
          >
            Send
          </button>
        </form>
      </div>
    </>
  );
}

function MessageBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[82%] px-3 py-2 font-sans text-[13.5px] leading-[1.55] border ${
          isUser
            ? "bg-brand text-text border-brand"
            : "bg-[color:var(--bg-1)] text-text-2 border-line-2"
        }`}
      >
        {!isUser && (
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-2 mb-1">
            agent
          </div>
        )}
        <div className="whitespace-pre-wrap">{msg.text}</div>
      </div>
    </div>
  );
}
