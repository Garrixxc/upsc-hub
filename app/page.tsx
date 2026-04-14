"use client";

import { useState, useEffect, useCallback } from "react";
import type { StudyLogEntry } from "@/lib/types";
import { SUBJECTS_LIST, SUBJECT_COLORS } from "@/lib/data";

const SK_LOG = "upsc_log_v1";

function loadLS<T>(key: string, def: T): T {
  if (typeof window === "undefined") return def;
  try { return JSON.parse(localStorage.getItem(key) || "") || def; } catch { return def; }
}
function saveLS(key: string, val: unknown) {
  localStorage.setItem(key, JSON.stringify(val));
}

const inputCls = "px-3 py-1.5 text-sm border rounded outline-none transition-colors focus:border-stone-900";
const inputStyle = { background: "var(--card)", borderColor: "var(--border2)", color: "var(--text)", fontFamily: "inherit" } as React.CSSProperties;

export default function Dashboard() {
  const [log, setLog] = useState<StudyLogEntry[]>([]);
  const [subj, setSubj] = useState("");
  const [topic, setTopic] = useState("");
  const [hrs, setHrs] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    setLog(loadLS<StudyLogEntry[]>(SK_LOG, []));
    setDate(new Date().toISOString().slice(0, 10));
  }, []);

  const addEntry = useCallback(() => {
    const h = parseFloat(hrs);
    if (!subj || isNaN(h) || h <= 0) return;
    const entry: StudyLogEntry = { subj, topic, hrs: h, date: date || new Date().toISOString().slice(0, 10) };
    const updated = [...log, entry];
    setLog(updated);
    saveLS(SK_LOG, updated);
    setSubj(""); setTopic(""); setHrs("");
  }, [log, subj, topic, hrs, date]);

  const delEntry = useCallback((i: number) => {
    const updated = log.filter((_, idx) => idx !== i);
    setLog(updated);
    saveLS(SK_LOG, updated);
  }, [log]);

  // Stats
  const totalHrs = log.reduce((a, e) => a + (e.hrs || 0), 0);
  const today = new Date().toISOString().slice(0, 10);
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
  const weekHrs = log.filter(e => e.date >= weekAgo).reduce((a, e) => a + (e.hrs || 0), 0);
  const uniqueDays = [...new Set(log.map(e => e.date))].sort().reverse();
  let streak = 0, cur = today;
  for (const day of uniqueDays) {
    const prev = new Date(new Date(cur).getTime() - 864e5).toISOString().slice(0, 10);
    if (day === cur || day === prev) { streak++; cur = day; } else break;
  }

  const subHrs: Record<string, number> = {};
  log.forEach(e => { if (e.subj) subHrs[e.subj] = (subHrs[e.subj] || 0) + (e.hrs || 0); });
  const maxH = Math.max(...Object.values(subHrs), 0.1);
  const activeSubjs = SUBJECTS_LIST.filter(s => subHrs[s] > 0);

  const todayStr = new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="p-10 max-w-[960px]">
      <div className="mb-8">
        <h1 className="font-semibold tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "24px", color: "var(--text)" }}>
          Dashboard
        </h1>
        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{todayStr}</p>
        <div className="mt-5 h-px" style={{ background: "var(--border)" }} />
      </div>

      <div className="grid grid-cols-4 gap-3.5 mb-7">
        {[
          { label: "Streak", value: String(streak), note: "days in a row" },
          { label: "This Week", value: weekHrs.toFixed(1), note: "hours logged" },
          { label: "All Time", value: totalHrs.toFixed(0), note: "total hours" },
          { label: "Sessions", value: String(log.length), note: "study sessions" },
        ].map(s => (
          <div key={s.label} className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <div className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: "var(--faint)" }}>{s.label}</div>
            <div className="font-semibold leading-none mb-1.5" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "30px", color: "var(--text)" }}>{s.value}</div>
            <div className="text-xs" style={{ color: "var(--muted)" }}>{s.note}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Log form */}
        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <div className="text-sm font-semibold mb-4" style={{ color: "var(--text)" }}>Log a Study Session</div>
          <div className="flex flex-wrap gap-2 mb-3.5">
            <select value={subj} onChange={e => setSubj(e.target.value)} className={`${inputCls} min-w-[130px]`} style={inputStyle}>
              <option value="">Subject…</option>
              {SUBJECTS_LIST.map(s => <option key={s}>{s}</option>)}
            </select>
            <input type="text" placeholder="Topic or chapter…" value={topic} onChange={e => setTopic(e.target.value)} className={`${inputCls} flex-1 min-w-[120px]`} style={inputStyle} />
            <input type="number" placeholder="Hrs" value={hrs} onChange={e => setHrs(e.target.value)} className={`${inputCls} w-[68px]`} style={inputStyle} min="0.5" max="16" step="0.5" />
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className={inputCls} style={inputStyle} />
            <button onClick={addEntry} className="px-3 py-1.5 text-sm font-medium rounded transition-opacity hover:opacity-80 cursor-pointer" style={{ background: "var(--text)", color: "#fff" }}>
              Log
            </button>
          </div>
          <div className="flex flex-col gap-1 max-h-52 overflow-y-auto">
            {log.length === 0 && <p className="text-xs py-1" style={{ color: "var(--faint)" }}>No sessions yet — log your first one above.</p>}
            {[...log].reverse().slice(0, 20).map((e, ri) => {
              const i = log.length - 1 - ri;
              return (
                <div key={i} className="flex items-center gap-2 px-2.5 py-1.5 rounded text-xs" style={{ background: "var(--bg)" }}>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium shrink-0" style={{ background: "var(--border)", color: "var(--muted)" }}>{e.subj}</span>
                  <span className="flex-1 truncate" style={{ color: "var(--muted)" }}>{e.topic || "—"}</span>
                  <span className="font-medium shrink-0" style={{ color: "var(--text)" }}>{e.hrs}h</span>
                  <span className="shrink-0 text-[10px]" style={{ color: "var(--faint)" }}>{e.date}</span>
                  <button onClick={() => delEntry(i)} className="shrink-0 transition-colors hover:text-red-500 cursor-pointer" style={{ color: "var(--faint)", background: "none", border: "none", fontSize: "11px" }}>✕</button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Subject progress */}
        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <div className="text-sm font-semibold mb-4" style={{ color: "var(--text)" }}>Hours by Subject</div>
          {activeSubjs.length === 0 ? (
            <p className="text-sm" style={{ color: "var(--faint)" }}>Log sessions to see your subject breakdown.</p>
          ) : (
            <div className="flex flex-col gap-2.5">
              {activeSubjs.map(s => {
                const pct = Math.round((subHrs[s] || 0) / maxH * 100);
                return (
                  <div key={s} className="flex items-center gap-2.5">
                    <span className="text-xs w-[108px] truncate shrink-0" style={{ color: "var(--muted)" }}>{s}</span>
                    <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "var(--bg)" }}>
                      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: SUBJECT_COLORS[s] || "#888" }} />
                    </div>
                    <span className="text-xs w-8 text-right shrink-0" style={{ color: "var(--faint)" }}>{(subHrs[s] || 0).toFixed(1)}h</span>
                  </div>
                );
              })}
            </div>
          )}
          <p className="text-xs mt-5" style={{ color: "var(--faint)" }}>Based on your logged sessions</p>
        </div>
      </div>
    </div>
  );
}
