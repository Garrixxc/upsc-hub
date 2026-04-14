"use client";

import { useState, useEffect } from "react";

const SK = { profile: "upsc_profile_v1", log: "upsc_log_v1", links: "upsc_links_v1" };

function loadLS<T>(key: string, def: T): T {
  if (typeof window === "undefined") return def;
  try { return JSON.parse(localStorage.getItem(key) || "") || def; } catch { return def; }
}
function saveLS(key: string, val: unknown) { localStorage.setItem(key, JSON.stringify(val)); }

const inputCls = "w-full px-3 py-2 text-sm border rounded outline-none transition-colors focus:border-stone-900";
const inputStyle = { background: "var(--card)", borderColor: "var(--border2)", color: "var(--text)", fontFamily: "inherit" } as React.CSSProperties;
const labelCls = "block text-[11px] font-semibold uppercase tracking-wider mb-1.5";

export default function Settings() {
  const [name, setName] = useState("");
  const [year, setYear] = useState("2026");
  const [category, setCategory] = useState("General");
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    const p = loadLS<{ name?: string; year?: string; category?: string }>(SK.profile, {});
    if (p.name) setName(p.name);
    if (p.year) setYear(p.year);
    if (p.category) setCategory(p.category);
  }, []);

  const saveProfile = () => {
    saveLS(SK.profile, { name, year, category });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const exportData = () => {
    const data = { log: loadLS(SK.log, []), links: loadLS(SK.links, {}), profile: loadLS(SK.profile, {}) };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = "upsc-hub-backup.json"; a.click();
  };

  const clearLog = () => {
    if (confirm("Clear entire study log? This cannot be undone.")) {
      saveLS(SK.log, []); alert("Study log cleared.");
    }
  };

  return (
    <div className="p-10 max-w-[960px]">
      <div className="mb-8">
        <h1 className="font-semibold tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "24px", color: "var(--text)" }}>Settings</h1>
        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>Profile, AI configuration, data management</p>
        <div className="mt-5 h-px" style={{ background: "var(--border)" }} />
      </div>

      {/* AI Setup Notice */}
      <div className="mb-6 p-4 rounded-xl text-sm leading-relaxed" style={{ background: "var(--blue-l, #EFF3FD)", border: "1px solid #bfcef9", color: "#1e3a8a" }}>
        <strong>To enable AI features:</strong> Add your Anthropic API key to a <code className="px-1.5 py-0.5 rounded text-xs" style={{ background: "rgba(0,0,0,0.08)" }}>.env.local</code> file in the project root:
        <pre className="mt-2 text-xs p-2.5 rounded overflow-x-auto" style={{ background: "rgba(0,0,0,0.06)", fontFamily: "monospace" }}>ANTHROPIC_API_KEY=sk-ant-...</pre>
        Then restart the dev server. The key never leaves your server.
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Profile */}
        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <div className="text-sm font-semibold mb-4" style={{ color: "var(--text)" }}>Profile</div>
          <div className="mb-3.5">
            <label className={labelCls} style={{ color: "var(--muted)" }}>Your name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Name…" className={inputCls} style={inputStyle} />
          </div>
          <div className="mb-3.5">
            <label className={labelCls} style={{ color: "var(--muted)" }}>Target exam year</label>
            <select value={year} onChange={e => setYear(e.target.value)} className={inputCls} style={inputStyle}>
              <option>2025</option><option>2026</option><option>2027</option><option>2028</option>
            </select>
          </div>
          <div className="mb-5">
            <label className={labelCls} style={{ color: "var(--muted)" }}>Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)} className={inputCls} style={inputStyle}>
              <option>General</option><option>OBC</option><option>SC</option><option>ST</option><option>EWS</option>
            </select>
          </div>
          <button onClick={saveProfile} className="px-4 py-2 text-sm font-medium rounded transition-opacity hover:opacity-80 cursor-pointer" style={{ background: "var(--text)", color: "#fff" }}>
            {profileSaved ? "✓ Saved" : "Save Profile"}
          </button>
        </div>

        {/* Data */}
        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <div className="text-sm font-semibold mb-2" style={{ color: "var(--text)" }}>Data &amp; Export</div>
          <p className="text-sm mb-5 leading-relaxed" style={{ color: "var(--muted)" }}>
            All data (study log, resource links, profile) is stored in your browser&apos;s localStorage. Export a JSON backup anytime.
          </p>
          <div className="flex flex-col gap-2.5">
            <button onClick={exportData} className="px-4 py-2 text-sm font-medium rounded transition-all cursor-pointer text-left" style={{ background: "transparent", border: "1px solid var(--border2)", color: "var(--muted)", fontFamily: "inherit" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "var(--text)"; (e.currentTarget as HTMLElement).style.background = "var(--bg)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "var(--muted)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}
            >Export JSON backup</button>
            <button onClick={clearLog} className="px-4 py-2 text-sm font-medium rounded transition-all cursor-pointer text-left" style={{ background: "transparent", border: "1px solid var(--border2)", color: "var(--muted)", fontFamily: "inherit" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#991B1B"; (e.currentTarget as HTMLElement).style.borderColor = "#FECACA"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "var(--muted)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--border2)"; }}
            >Clear study log</button>
          </div>
        </div>

        {/* About */}
        <div className="rounded-xl p-6 col-span-2" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <div className="text-sm font-semibold mb-2" style={{ color: "var(--text)" }}>About</div>
          <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <strong style={{ color: "var(--text)" }}>UPSC Hub</strong> — a personal study companion for Civil Services preparation.
            Built with Next.js and Tailwind CSS. Host on Vercel with one click. AI features (Strategy Advisor, Chat) use the Anthropic Claude API via a server-side route — your API key stays on your server.
          </p>
          <div className="mt-3 flex gap-3 flex-wrap">
            <a href="https://vercel.com/new" target="_blank" rel="noopener noreferrer" className="text-xs transition-opacity hover:opacity-70" style={{ color: "#1D4ED8" }}>Deploy to Vercel →</a>
            <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer" className="text-xs transition-opacity hover:opacity-70" style={{ color: "#1D4ED8" }}>Get Anthropic API key →</a>
          </div>
        </div>
      </div>
    </div>
  );
}
