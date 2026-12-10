"use client";

import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const MAX_CHARS = 600;

function modeLabel(mode: string | null, model: string | null): string {
  if (mode === "claude") return model ? model.replace(/^claude-/, "claude ").replace(/-(\d+)-(\d+)$/, " $1.$2") : "claude";
  if (mode === "openrouter") return model ? `${model.split("/").pop()?.replace(/:free$/, "")} · free model` : "free model";
  if (mode === "index") return "offline index";
  if (mode === "limit") return "rate limited";
  return "ready";
}

export default function AskLog({ suggestions }: { suggestions: string[] }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<string>("ready");
  const scroller = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  async function ask(question: string) {
    const q = question.trim().slice(0, MAX_CHARS);
    if (!q || busy) return;
    const history: Msg[] = [...messages, { role: "user", content: q }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.filter((m) => m.content) }),
      });
      setMode(modeLabel(res.headers.get("X-Answer-Mode"), res.headers.get("X-Answer-Model")));

      if (!res.body) throw new Error("no body");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let text = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: text }]);
      }
      if (!text.trim()) setMessages([...history, { role: "assistant", content: "No answer came back. Try again in a moment." }]);
    } catch {
      setMessages([...history, { role: "assistant", content: "Couldn't reach the log. Check your connection and try again." }]);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-line-2 bg-panel shadow-[0_30px_80px_-40px_rgb(91_227_143/0.25)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-xs text-muted">
        <div className="flex items-center gap-2">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-rose/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
          </span>
          <span className="ml-2">~/shiplog · ask</span>
        </div>
        <span className="flex items-center gap-2" aria-live="polite">
          <span className={`h-1.5 w-1.5 rounded-full ${busy ? "bg-amber" : "bg-accent"}`} />
          {busy ? "thinking…" : mode}
        </span>
      </div>

      <div ref={scroller} className="h-[22rem] overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed sm:h-[26rem]" aria-live="polite">
        {messages.length === 0 ? (
          <div className="text-muted">
            <p>
              <span className="text-accent">$</span> ask anything about Bobi&apos;s work
            </p>
            <p className="mt-2 text-faint">
              Answers come only from the facts on this page. Nothing is made up; if it isn&apos;t here, it says so. Questions go to the AI
              provider to get an answer, so please don&apos;t type personal data.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => ask(s)}
                  className="rounded-full border border-line-2 bg-panel-2 px-3 py-1.5 text-left text-xs text-text transition hover:border-accent hover:text-accent"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <ol className="space-y-5">
            {messages.map((m, i) => (
              <li key={i}>
                {m.role === "user" ? (
                  <p className="text-sky">
                    <span className="mr-2 text-faint">›</span>
                    {m.content}
                  </p>
                ) : (
                  <p className="whitespace-pre-wrap text-text">
                    {m.content}
                    {busy && i === messages.length - 1 && <span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent" />}
                  </p>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex items-center gap-2 border-t border-line px-3 py-3"
      >
        <label htmlFor="ask-input" className="sr-only">
          Your question
        </label>
        <span className="pl-1 font-mono text-accent" aria-hidden>
          ›
        </span>
        <input
          ref={inputRef}
          id="ask-input"
          value={input}
          onChange={(e) => setInput(e.target.value.slice(0, MAX_CHARS))}
          placeholder="e.g. Has he run production servers?"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent font-mono text-sm text-text placeholder:text-faint focus:outline-none"
        />
        <span className="hidden font-mono text-[11px] text-faint sm:inline">{input.length}/{MAX_CHARS}</span>
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="rounded-md bg-accent px-3 py-1.5 font-mono text-xs font-semibold text-bg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Ask
        </button>
      </form>
    </div>
  );
}
