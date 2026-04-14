"use client";

import { useState } from "react";
import { SUBJECTS_LIST } from "@/lib/data";

const TIMES = ["Early morning (5–8am)", "Morning (8am–noon)", "Afternoon (noon–5pm)", "Evening (5–9pm)", "Night (9pm+)"];
const WEAK_SUBJS = ["History", "Geography", "Polity", "Economy", "Environment", "Science & Tech", "Ethics", "Current Affairs"];

function renderMd(text: string): string {
  return text
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^[-•] (.+)$/gm, "<li>$1</li>")
    .replace(/(<li>[\s\S]*?<\/li>)/g, (m) => `<ul>${m}</ul>`)
    .replace(/<\/ul>\s*<ul>/g, "")
    .replace(/\n\n/g, "<br><br>")
    .replace(/\n/g, " ");
}

export default function Strategy() {
  const [hours, setHours] = useState(6);
  const [months, setMonths] = useState(8);
  const [times, setTimes] = useState<string[]>([]);
  const [situation, setSituation] = useState("full-time aspirant");
  const [stage, setStage] = useState("just starting out");
  const [attempt, setAttempt] = useState("1st");
  const [weakSubjs, setWeakSubjs] = useState<string[]>([]);
  const [optional, setOptional] = useState("");
  const [extra, setExtra] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const toggle = (arr: string[], val: string, set: (v: string[]) => void) =>
    set(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val]);

  const generate = async () => {
    setLoading(true); setError(""); setOutput("");
    const prompt = `Create a detailed personalised UPSC study strategy for this aspirant:

Daily study hours: ${hours}/day
Study times preferred: ${times.join(", ") || "flexible"}
Situation: ${situation}
Stage: ${stage}
Attempt: ${attempt}
Months until Prelims: ${months}
Weak subjects: ${weakSubjs.join(", ") || "none specified"}
Optional subject: ${optional || "none"}
Additional context: ${extra || "none"}

Please provide:
## Weekly Study Schedule
A day-by-day timetable optimised for their available hours and preferred times.

## Subject Priority
Which subjects to tackle first and why, given their weak areas and timeline.

## Monthly Milestones
Concrete 3-month milestone plan.

## PYQ Strategy
When and how to incorporate Previous Year Questions.

## 5 Personalised Tips
Specific tips tailored to their exact profile and situation.`;

    try {
      const res = await fetch("/api/claude", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          model: "claude-opus-4-6",
          max_tokens: 2048,
          system: "You are an expert UPSC coaching advisor. Give practical, specific, actionable advice. Use markdown with ## for main sections, ### for sub-sections, **bold** for key points, bullet lists where helpful. Be encouraging but realistic.",
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "API error");
      setOutput(data.content?.[0]?.text || "No response received.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full px-3 py-2 text-sm border rounded outline-none transition-colors focus:border-stone-900";
  const inputStyle = { background: "var(--card)", borderColor: "var(--border2)", color: "var(--text)", fontFamily: "inherit" } as React.CSSProperties;
  const labelCls = "block text-[11px] font-semibold uppercase tracking-wider mb-1.5" as const;

  return (
    <div className="p-10 max-w-[960px]">
      <div className="mb-8">
        <h1 className="font-semibold tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "24px", color: "var(--text)" }}>
          AI Strategy Advisor
        </h1>
        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>Describe your lifestyle — get a personalised UPSC study plan powered by Claude</p>
        <div className="mt-5 h-px" style={{ background: "var(--border)" }} />
      </div>

      <div className="grid gap-5" style={{ gridTemplateColumns: "340px 1fr", alignItems: "start" }}>
        {/* Form */}
        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <div className="text-sm font-semibold mb-5" style={{ color: "var(--text)" }}>Your Profile</div>

          <div className="mb-4">
            <label className={labelCls} style={{ color: "var(--muted)" }}>Daily study hours</label>
            <div className="flex items-center gap-3">
              <input type="range" min={2} max={14} value={hours} onChange={e => setHours(+e.target.value)} className="flex-1" style={{ accentColor: "var(--text)" }} />
              <span className="text-sm font-semibold w-8 text-center" style={{ color: "var(--text)" }}>{hours}</span>
              <span className="text-xs" style={{ color: "var(--faint)" }}>hrs/day</span>
            </div>
          </div>

          <div className="mb-4">
            <label className={labelCls} style={{ color: "var(--muted)" }}>Preferred study times</label>
            <div className="flex flex-wrap gap-1.5">
              {TIMES.map(t => (
                <button key={t} onClick={() => toggle(times, t, setTimes)}
                  className="px-2.5 py-1 rounded-full text-xs transition-all cursor-pointer"
                  style={times.includes(t)
                    ? { background: "var(--text)", color: "#fff", border: "1px solid var(--text)" }
                    : { background: "transparent", color: "var(--muted)", border: "1px solid var(--border2)" }
                  }
                >{t}</button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className={labelCls} style={{ color: "var(--muted)" }}>Current situation</label>
            <select value={situation} onChange={e => setSituation(e.target.value)} className={inputCls} style={inputStyle}>
              <option value="full-time aspirant">Full-time aspirant</option>
              <option value="working professional">Working professional</option>
              <option value="college student">College student</option>
            </select>
          </div>

          <div className="mb-4">
            <label className={labelCls} style={{ color: "var(--muted)" }}>Preparation stage</label>
            <select value={stage} onChange={e => setStage(e.target.value)} className={inputCls} style={inputStyle}>
              <option value="just starting out">Just starting out</option>
              <option value="6+ months in, building momentum">6+ months in</option>
              <option value="advanced, revision phase">Advanced / revision phase</option>
              <option value="cleared Prelims, focusing Mains">Cleared Prelims → Mains</option>
            </select>
          </div>

          <div className="mb-4">
            <label className={labelCls} style={{ color: "var(--muted)" }}>Attempt number</label>
            <select value={attempt} onChange={e => setAttempt(e.target.value)} className={inputCls} style={inputStyle}>
              <option value="1st">1st attempt</option>
              <option value="2nd">2nd attempt</option>
              <option value="3rd or more">3rd attempt or more</option>
            </select>
          </div>

          <div className="mb-4">
            <label className={labelCls} style={{ color: "var(--muted)" }}>Months until Prelims</label>
            <div className="flex items-center gap-3">
              <input type="range" min={1} max={18} value={months} onChange={e => setMonths(+e.target.value)} className="flex-1" style={{ accentColor: "var(--text)" }} />
              <span className="text-sm font-semibold w-6 text-center" style={{ color: "var(--text)" }}>{months}</span>
              <span className="text-xs" style={{ color: "var(--faint)" }}>months</span>
            </div>
          </div>

          <div className="mb-4">
            <label className={labelCls} style={{ color: "var(--muted)" }}>Weak subjects</label>
            <div className="flex flex-wrap gap-1.5">
              {WEAK_SUBJS.map(s => (
                <button key={s} onClick={() => toggle(weakSubjs, s, setWeakSubjs)}
                  className="px-2.5 py-1 rounded-full text-xs transition-all cursor-pointer"
                  style={weakSubjs.includes(s)
                    ? { background: "var(--text)", color: "#fff", border: "1px solid var(--text)" }
                    : { background: "transparent", color: "var(--muted)", border: "1px solid var(--border2)" }
                  }
                >{s}</button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className={labelCls} style={{ color: "var(--muted)" }}>Optional subject (if any)</label>
            <input type="text" value={optional} onChange={e => setOptional(e.target.value)} placeholder="e.g. Sociology, PSIR, History…" className={inputCls} style={inputStyle} />
          </div>

          <div className="mb-5">
            <label className={labelCls} style={{ color: "var(--muted)" }}>Anything else?</label>
            <textarea value={extra} onChange={e => setExtra(e.target.value)} placeholder="e.g. 2 hr daily commute, struggle with answer writing, read newspaper every morning…"
              className={`${inputCls} resize-y`} style={{ ...inputStyle, minHeight: "68px" }} rows={3} />
          </div>

          <button onClick={generate} disabled={loading}
            className="w-full py-2.5 text-sm font-medium rounded transition-opacity hover:opacity-80 cursor-pointer"
            style={{ background: "var(--text)", color: "#fff", opacity: loading ? 0.6 : 1 }}
          >
            {loading ? "Generating…" : "Generate My Strategy →"}
          </button>
        </div>

        {/* Output */}
        <div className="rounded-xl p-6 min-h-[440px]" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          {!output && !loading && !error && (
            <div className="flex flex-col items-center justify-center h-72 gap-3" style={{ color: "var(--faint)" }}>
              <span style={{ fontSize: "32px", opacity: 0.3 }}>◈</span>
              <p className="text-sm text-center max-w-[200px] leading-relaxed">Fill in your profile and click Generate — your personalised strategy will appear here.</p>
            </div>
          )}
          {loading && (
            <div className="flex items-center justify-center h-72">
              <div className="w-8 h-8 rounded-full border-2 border-t-stone-900 animate-spin" style={{ borderColor: "var(--border)", borderTopColor: "var(--text)" }} />
            </div>
          )}
          {error && (
            <div className="p-4 rounded-lg text-sm" style={{ background: "#FEF2F2", color: "#991B1B", border: "1px solid #FECACA" }}>
              <strong>Error:</strong> {error}
              {error.includes("ANTHROPIC_API_KEY") && (
                <p className="mt-1.5 text-xs">Add your API key to <code className="px-1 py-0.5 rounded" style={{ background: "rgba(0,0,0,0.07)" }}>.env.local</code> as <code className="px-1 py-0.5 rounded" style={{ background: "rgba(0,0,0,0.07)" }}>ANTHROPIC_API_KEY=sk-ant-...</code></p>
              )}
            </div>
          )}
          {output && (
            <div
              className="prose-custom text-[13px] leading-relaxed"
              style={{ color: "var(--text)" }}
              dangerouslySetInnerHTML={{ __html: renderMd(output) }}
            />
          )}
        </div>
      </div>

      {/* Inline styles for prose */}
      <style>{`
        .prose-custom h2 { font-family: 'Playfair Display', Georgia, serif; font-size: 17px; font-weight: 600; color: var(--text); margin: 1.5rem 0 0.5rem; padding-bottom: 0.25rem; border-bottom: 1px solid var(--border); }
        .prose-custom h2:first-child { margin-top: 0; }
        .prose-custom h3 { font-size: 13.5px; font-weight: 600; color: var(--muted); margin: 0.875rem 0 0.3rem; }
        .prose-custom ul { padding-left: 1.25rem; margin-bottom: 0.5rem; }
        .prose-custom li { margin-bottom: 3px; color: var(--muted); }
        .prose-custom strong { font-weight: 600; color: var(--text); }
      `}</style>
    </div>
  );
}
