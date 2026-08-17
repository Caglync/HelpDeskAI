import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { IconClose, IconSend } from "../icons";

export interface AssistantMessage {
  id: string;
  from: "bot" | "user";
  text: string;
}

export interface AssistantQuickAction {
  key: string;
  label: string;
  icon: ReactNode;
}

interface AssistantWindowProps {
  messages: AssistantMessage[];
  quickActions: AssistantQuickAction[];
  onQuickAction: (key: string) => void;
  onSend: (text: string) => void;
  onClose: () => void;
}

export function AssistantWindow({
  messages,
  quickActions,
  onQuickAction,
  onSend,
  onClose,
}: AssistantWindowProps) {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const trimmed = input.trim();
    if (!trimmed) return;

    onSend(trimmed);
    setInput("");
  }

  return (
    <div className="flex h-[32rem] w-[22rem] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl shadow-slate-900/20">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] px-4 py-3.5 text-white">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-lg">
            🤖
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold">HelpDeskAI Assistant</div>
            <div className="flex items-center gap-1.5 text-[11px] text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Çevrimiçi
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          aria-label="Kapat"
          className="flex h-7 w-7 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15"
        >
          <IconClose className="h-4 w-4" />
        </button>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 space-y-3 overflow-y-auto bg-[var(--color-bg)] px-3.5 py-4"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.from === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                message.from === "user"
                  ? "rounded-br-sm bg-[var(--color-primary)] text-white"
                  : "rounded-bl-sm border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)]"
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-1.5 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5">
        {quickActions.map((action) => (
          <button
            key={action.key}
            onClick={() => onQuickAction(action.key)}
            className="flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            {action.icon}
            {action.label}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[var(--color-border)] bg-[var(--color-surface)] p-3"
      >
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Mesajınızı yazın..."
          className="flex-1 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          aria-label="Gönder"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-white transition-colors hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <IconSend className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
