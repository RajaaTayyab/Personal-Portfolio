"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import { profile } from "@/lib/data";

type Message = { role: "user" | "assistant"; text: string };

const SUGGESTIONS = [
  "What projects has Tayyab built?",
  "What's his tech stack?",
  "What's his experience?",
  "How can I get in touch?",
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open, loading]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: Message[] = [...messages, { role: "user", text: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({
            role: m.role === "user" ? "user" : "assistant",
            content: m.text,
          })),
        }),
      });

      if (!res.ok) throw new Error("Request failed");

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.reply || "Sorry, something went wrong." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `I can't answer right now. Please email ${profile.email} directly.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mb-4 w-[340px] sm:w-[380px] max-h-[520px] bg-surface border border-line rounded-2xl overflow-hidden flex flex-col shadow-[0_24px_60px_-24px_rgba(21,23,26,0.35)]"
          >
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-line">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-accent shrink-0">
                  <Bot size={18} strokeWidth={1.75} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text leading-none">AI Assistant</div>
                  <div className="text-[13px] text-muted mt-1">Ask me anything</div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-muted hover:text-text transition-colors"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-[280px]">
              {messages.length === 0 && (
                <>
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-accent shrink-0 mt-0.5">
                      <Bot size={14} strokeWidth={1.75} />
                    </div>
                    <div className="bg-bg border border-line rounded-xl rounded-tl-sm px-3.5 py-2.5 text-sm text-text">
                      Ask me anything. I can also tell you about Tayyab&apos;s projects, stack,
                      experience, or how to reach him.
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="text-xs px-3.5 py-2 rounded-full border border-line bg-bg text-muted hover:text-text hover:border-accent/50 transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </>
              )}
              {messages.map((m, i) =>
                m.role === "user" ? (
                  <div key={i} className="flex justify-end">
                    <div className="max-w-[85%] text-sm px-3.5 py-2.5 rounded-xl rounded-br-sm bg-accent text-on-accent">
                      {m.text}
                    </div>
                  </div>
                ) : (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-accent shrink-0 mt-0.5">
                      <Bot size={14} strokeWidth={1.75} />
                    </div>
                    <div className="max-w-[85%] text-sm px-3.5 py-2.5 rounded-xl rounded-tl-sm bg-bg border border-line text-text whitespace-pre-wrap">
                      {m.text}
                    </div>
                  </div>
                )
              )}
              {loading && (
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-accent shrink-0 mt-0.5">
                    <Bot size={14} strokeWidth={1.75} />
                  </div>
                  <div className="px-3.5 py-2.5 rounded-xl rounded-tl-sm bg-bg border border-line text-muted text-sm">
                    Typing…
                  </div>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 p-3 border-t border-line"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 bg-bg border border-line rounded-full text-sm text-text placeholder:text-muted px-4 py-2.5 focus:border-accent transition-colors"
                disabled={loading}
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-full bg-accent text-on-accent flex items-center justify-center hover:bg-accent-ink transition-colors shrink-0 disabled:opacity-40"
                disabled={!input.trim() || loading}
                aria-label="Send message"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        className="w-14 h-14 rounded-full bg-accent text-on-accent shadow-[0_10px_30px_-10px_rgba(11,110,102,0.6)] flex items-center justify-center hover:bg-accent-ink active:scale-[0.97] transition-[transform,background-color] duration-150"
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}