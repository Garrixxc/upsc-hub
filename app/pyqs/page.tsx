"use client";

import { FILES } from "@/lib/data";

export default function PYQsPage() {
  const pyqs = FILES.filter(f => f.badge === "PYQ");
  const books = FILES.filter(f => f.badge === "Book");

  return (
    <div className="p-10 max-w-[960px]">
      <div className="mb-8">
        <h1 className="font-semibold tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "24px", color: "var(--text)" }}>
          PYQs &amp; Books
        </h1>
        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>Your local PDFs — click to open</p>
        <div className="mt-5 h-px" style={{ background: "var(--border)" }} />
      </div>

      <Section title="Previous Year Questions" items={pyqs} />
      <Section title="Books" items={books} />
    </div>
  );
}

function Section({ title, items }: { title: string; items: typeof FILES }) {
  return (
    <div className="mb-10">
      <h2 className="font-semibold mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "17px", color: "var(--text)" }}>
        {title}
      </h2>
      <div className="grid gap-3.5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(256px, 1fr))" }}>
        {items.map(f => (
          <div key={f.title} className="rounded-xl p-5 flex flex-col gap-2 transition-all duration-150" style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border2)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 10px rgba(0,0,0,0.06)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
          >
            <div className="flex items-center gap-2">
              <span className="text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: f.color }}>{f.subj}</span>
              <span className="text-[9.5px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide"
                style={f.badge === "PYQ"
                  ? { background: "#FFFBEB", color: "#92400e", border: "1px solid #fde68a" }
                  : { background: "#F0FDF4", color: "#166534", border: "1px solid #bbf7d0" }
                }
              >{f.badge}</span>
            </div>
            <div className="text-[13.5px] font-semibold leading-snug" style={{ color: "var(--text)" }}>{f.title}</div>
            <div className="text-xs leading-relaxed flex-1" style={{ color: "var(--muted)" }}>{f.desc}</div>
            <a
              href={f.file} target="_blank" rel="noopener noreferrer"
              className="mt-1 text-center text-xs font-medium py-1.5 rounded transition-all"
              style={{ border: "1px solid var(--border2)", color: "var(--muted)", textDecoration: "none" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--bg)"; (e.currentTarget as HTMLElement).style.color = "var(--text)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--muted)"; }}
            >
              Open PDF ↗
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
