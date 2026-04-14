"use client";

import { useState, useRef, useEffect } from "react";

interface Message { role: "user" | "assistant"; content: string; }

const SYSTEM = "You are a knowledgeable UPSC study assistant. Help aspirants with Civil Services preparation — concepts, syllabus queries, current affairs, answer writing, PYQ analysis, and strategy. Be concise and precise. Tie explanations to UPSC relevance. Use bullet points where it helps clarity.";

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const send = async () => {
    const msg = input.trim();
    if (!msg || loading) return;
    setInput(""); setError("");
    const updated: Message[] = [...messages, { role: "user", content: msg }];
    setMessages(updated);
    setLoading(true);
    try {
      const res = await fetch("/api/claude", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          model: "claude-opus-4-6",
          max_tokens: 1024,
          system: SYSTEM,
          messages: updated.slice(-20),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "API error");
      const reply = data.content?.[0]?.text || "No response.";
      setMessages([...updated, { role: "assistant", content: reply }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const onKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <div className="flex flex-col p-10 max-w-[960px]" style={{ height: "100vh" }}>
      <div className="mb-6 shrink-0">
        <h1 className="font-semibold tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "24px", color: "var(--text)" }}>
          AI Chat
        </h1>
        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>Ask anything — concepts, PYQ analysis, answer frameworks, strategy, current affairs</p>
        <div className="mt-5 h-px" style={{ background: "var(--border)" }} />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto flex flex-col gap-3 py-2 min-h-0">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center flex-1 gap-4" style={{ color: "var(--faint)" }}>
            <span style={{ fontSize: "32px", opacity: 0.25 }}>◎</span>
            <p className="text-sm text-center max-w-[280px] leading-relaxed">
              Ask me anything about UPSC — concepts, answer writing, PYQ analysis, or study strategy.
            </p>
            <div className="grid grid-cols-2 gap-2 mt-2 w-full max-w-sm">
              {[
                "Explain the Preamble to the Constitution",
                "What are the key themes for Mains GS2?",
                "How to approach an ethics case study?",
                "Difference between DPSP and Fundamental Rights",
              ].map(s => (
                <button key={s} onClick={() => { setInput(s); }}
                  className="text-left text-xs px-3 py-2.5 rounded-lg transition-all cursor-pointer"
                  style={{ background: "var(--card)", border: "1px solid var(--border)", color: "var(--muted)", fontFamily: "inherit" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border2)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}
                >{s}</button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className="max-w-[78%] px-4 py-2.5 rounded-xl text-sm leading-relaxed whitespace-pre-wrap"
              style={m.role === "user"
                ? { background: "var(--text)", color: "#fff", borderBottomRightRadius: "3px" }
                : { background: "var(--card)", border: "1px solid var(--border)", color: "var(--text)", borderBottomLeftRadius: "3px" }
              }
            >
              {m.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="px-4 py-2.5 rounded-xl text-sm" style={{ background: "var(--card)", border: "1px solid var(--border)", color: "var(--faint)", borderBottomLeftRadius: "3px" }}>
              <span className="inline-flex gap-1">
                <span className="animate-bounce" style={{ animationDelay: "0ms" }}>·</span>
                <span className="animate-bounce" style={{ animationDelay: "150ms" }}>·</span>
                <span className="animate-bounce" style={{ animationDelay: "300ms" }}>·</span>
              </span>
            </div>
          </div>
        )}

        {error && (
          <div className="text-xs px-4 py-2.5 rounded-lg" style={{ background: "#FEF2F2", color: "#991B1B", border: "1px solid #FECACA" }}>
            {error}
            {error.includes("ANTHROPIC_API_KEY") && " — Add ANTHROPIC_API_KEY to .env.local"}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div className="shrink-0 pt-4 flex gap-3" style={{ borderTop: "1px solid var(--border)", marginTop: "1rem" }}>
        <textarea
          value={input} onChange={e => setInput(e.target.value)} onKeyDown={onKey}
          placeholder="Ask a UPSC question… (Enter to send, Shift+Enter for new line)"
          rows={2}
          className="flex-1 px-4 py-3 text-sm border rounded-xl outline-none resize-none transition-colors focus:border-stone-900"
          style={{ background: "var(--card)", borderColor: "var(--border2)", color: "var(--text)", fontFamily: "inherit", minHeight: "44px", maxHeight: "120px" }}
        />
        <button
          onClick={send} disabled={loading || !input.trim()}
          className="px-5 py-2.5 text-sm font-medium rounded-xl transition-opacity cursor-pointer shrink-0 self-end"
          style={{ background: "var(--text)", color: "#fff", opacity: loading || !input.trim() ? 0.45 : 1 }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
