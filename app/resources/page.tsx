"use client";

import { useState, useEffect, useCallback } from "react";
import { SUBJECTS } from "@/lib/data";
import type { ResourceType } from "@/lib/types";

const SK_LINKS = "upsc_links_v1";
type Filter = ResourceType | "all";
type SavedLinks = Record<string, string>;

function loadLS<T>(key: string, def: T): T {
  if (typeof window === "undefined") return def;
  try { return JSON.parse(localStorage.getItem(key) || "") || def; } catch { return def; }
}
function saveLS(key: string, val: unknown) { localStorage.setItem(key, JSON.stringify(val)); }
const lkey = (s: string, t: string, r: string) => `${s}||${t}||${r}`;

const TYPE_STYLE: Record<ResourceType, { bg: string; color: string }> = {
  video:   { bg: "#F0EFFE", color: "#4338ca" },
  book:    { bg: "#F0FDF4", color: "#166534" },
  notes:   { bg: "#FFFBEB", color: "#92400e" },
  website: { bg: "#EFF6FF", color: "#1e40af" },
};

export default function Resources() {
  const [savedLinks, setSavedLinks] = useState<SavedLinks>({});
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [addingKey, setAddingKey] = useState<string | null>(null);
  const [addingVal, setAddingVal] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const links = loadLS<SavedLinks>(SK_LINKS, {});
    setSavedLinks(links);
    // Default open all subjects
    const exp: Record<string, boolean> = {};
    SUBJECTS.forEach(s => exp[s.name] = true);
    setExpanded(exp);
  }, []);

  const saveLink = useCallback((subjName: string, topicName: string, resTitle: string) => {
    if (!addingVal.trim()) return;
    const k = lkey(subjName, topicName, resTitle);
    const updated = { ...savedLinks, [k]: addingVal.trim() };
    setSavedLinks(updated);
    saveLS(SK_LINKS, updated);
    setAddingKey(null);
    setAddingVal("");
  }, [savedLinks, addingVal]);

  const toggleSubj = (name: string) => setExpanded(p => ({ ...p, [name]: !p[name] }));
  const toggleTopic = (key: string) => setExpandedTopics(p => ({ ...p, [key]: !p[key] }));

  const q = query.toLowerCase();
  let totalRes = 0, linkedRes = 0;
  SUBJECTS.forEach(subj => subj.topics.forEach(topic => topic.resources.forEach(r => {
    const match = (filter === "all" || r.type === filter) && (!q || [r.title, r.desc, topic.name, subj.name].some(s => s.toLowerCase().includes(q)));
    if (match) { totalRes++; const has = savedLinks[lkey(subj.name, topic.name, r.title)] || r.link; if (has) linkedRes++; }
  })));

  const FILTERS: { label: string; value: Filter }[] = [
    { label: "All", value: "all" }, { label: "Book", value: "book" },
    { label: "Video", value: "video" }, { label: "Notes", value: "notes" },
    { label: "Website", value: "website" },
  ];

  return (
    <div className="p-10 max-w-[960px]">
      <div className="mb-8">
        <h1 className="font-semibold tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "24px", color: "var(--text)" }}>Resources</h1>
        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>Subject-wise · Topic-wise · Books, Videos, Notes, Websites</p>
        <div className="mt-5 h-px" style={{ background: "var(--border)" }} />
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap gap-2 mb-4 items-center">
        <input
          type="text" placeholder="Search topics, books, videos…" value={query}
          onChange={e => setQuery(e.target.value)}
          className="flex-1 min-w-[200px] px-3 py-2 text-sm border rounded outline-none transition-colors focus:border-stone-900"
          style={{ background: "var(--card)", borderColor: "var(--border2)", color: "var(--text)", fontFamily: "inherit" }}
        />
        {FILTERS.map(f => (
          <button key={f.value} onClick={() => setFilter(f.value)}
            className="px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer"
            style={filter === f.value
              ? { background: "var(--text)", color: "#fff", border: "1px solid var(--text)" }
              : { background: "transparent", color: "var(--muted)", border: "1px solid var(--border2)" }
            }
          >{f.label}</button>
        ))}
      </div>

      {/* Meta */}
      <div className="flex gap-2 mb-5">
        {[`${totalRes} resources`, `${linkedRes} linked`, `${totalRes - linkedRes} to fill`].map(t => (
          <span key={t} className="text-xs px-3 py-1 rounded-full" style={{ background: "var(--card)", color: "var(--faint)", border: "1px solid var(--border)" }}>{t}</span>
        ))}
      </div>

      {/* Subjects */}
      <div className="flex flex-col gap-3">
        {SUBJECTS.map(subj => {
          const visibleTopics = subj.topics.filter(topic =>
            topic.resources.some(r =>
              (filter === "all" || r.type === filter) &&
              (!q || [r.title, r.desc, topic.name, subj.name].some(s => s.toLowerCase().includes(q)))
            )
          );
          if (visibleTopics.length === 0) return null;

          return (
            <div key={subj.name} className="rounded-xl overflow-hidden" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
              {/* Subject header */}
              <button
                onClick={() => toggleSubj(subj.name)}
                className="w-full flex items-center gap-2.5 px-5 py-3 text-left transition-colors hover:brightness-[0.98] cursor-pointer"
                style={{ background: "var(--bg)", border: "none", fontFamily: "inherit" }}
              >
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: subj.color }} />
                <span className="text-sm font-semibold" style={{ color: "var(--text)" }}>{subj.name}</span>
                <span className="text-xs ml-1" style={{ color: "var(--faint)" }}>{visibleTopics.length} topics</span>
                <span className="ml-auto text-xs" style={{ color: "var(--faint)" }}>{expanded[subj.name] ? "▾" : "▸"}</span>
              </button>

              {expanded[subj.name] && visibleTopics.map(topic => {
                const tKey = `${subj.name}||${topic.name}`;
                const filteredRes = topic.resources.filter(r =>
                  (filter === "all" || r.type === filter) &&
                  (!q || [r.title, r.desc, topic.name, subj.name].some(s => s.toLowerCase().includes(q)))
                );

                return (
                  <div key={topic.name} style={{ borderTop: "1px solid var(--border)" }}>
                    <button
                      onClick={() => toggleTopic(tKey)}
                      className="w-full flex items-center gap-2 px-5 py-2.5 text-left transition-colors hover:brightness-[0.97] cursor-pointer"
                      style={{ background: "var(--card)", border: "none", fontFamily: "inherit" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full shrink-0 opacity-60" style={{ background: subj.color }} />
                      <span className="text-[13px] font-medium" style={{ color: "var(--text)" }}>{topic.name}</span>
                      <span className="ml-auto text-[10px]" style={{ color: "var(--faint)" }}>{expandedTopics[tKey] !== false ? "▾" : "▸"}</span>
                    </button>

                    {expandedTopics[tKey] !== false && (
                      <div className="flex flex-col gap-1.5 px-5 pb-3 pl-10">
                        {filteredRes.map(r => {
                          const k = lkey(subj.name, topic.name, r.title);
                          const link = savedLinks[k] || r.link;
                          const ts = TYPE_STYLE[r.type];
                          const isAdding = addingKey === k;

                          return (
                            <div key={r.title} className="flex items-start gap-2.5 px-3 py-2 rounded-lg" style={{ border: "1px solid var(--border)", background: "var(--card)" }}>
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full mt-0.5 shrink-0 uppercase tracking-wide" style={{ background: ts.bg, color: ts.color }}>
                                {r.type}
                              </span>
                              <div className="flex-1 min-w-0">
                                <div className="text-[12.5px]" style={{ color: "var(--text)" }}>{r.title}</div>
                                <div className="text-[11px] mt-0.5" style={{ color: "var(--faint)" }}>{r.desc}</div>
                              </div>
                              <div className="ml-auto shrink-0 flex items-center gap-1.5">
                                {link ? (
                                  <a href={link} target="_blank" rel="noopener noreferrer" className="text-[11.5px] transition-opacity hover:opacity-70" style={{ color: "#1D4ED8" }}>
                                    Open ↗
                                  </a>
                                ) : isAdding ? (
                                  <div className="flex items-center gap-1.5">
                                    <input
                                      type="url" placeholder="Paste URL…" value={addingVal}
                                      onChange={e => setAddingVal(e.target.value)}
                                      onKeyDown={e => { if (e.key === "Enter") saveLink(subj.name, topic.name, r.title); if (e.key === "Escape") { setAddingKey(null); setAddingVal(""); }}}
                                      className="text-[11.5px] px-2 py-1 border rounded outline-none w-48"
                                      style={{ borderColor: "var(--border2)", color: "var(--text)", background: "var(--bg)", fontFamily: "inherit" }}
                                      autoFocus
                                    />
                                    <button onClick={() => saveLink(subj.name, topic.name, r.title)} className="text-[11.5px] px-2 py-1 rounded cursor-pointer" style={{ background: "var(--text)", color: "#fff", border: "none" }}>Save</button>
                                    <button onClick={() => { setAddingKey(null); setAddingVal(""); }} className="text-[11.5px] cursor-pointer" style={{ color: "var(--faint)", background: "none", border: "none" }}>✕</button>
                                  </div>
                                ) : (
                                  <button onClick={() => { setAddingKey(k); setAddingVal(""); }} className="text-[11.5px] transition-opacity hover:opacity-70 cursor-pointer" style={{ color: "var(--muted)", background: "none", border: "none", fontFamily: "inherit" }}>
                                    + Add link
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
