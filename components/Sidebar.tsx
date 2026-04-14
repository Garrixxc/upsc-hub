"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  {
    group: "Study",
    items: [
      { href: "/", label: "Dashboard", icon: "▦" },
      { href: "/resources", label: "Resources", icon: "◫" },
      { href: "/pyqs", label: "PYQs & Books", icon: "◻" },
    ],
  },
  {
    group: "AI",
    items: [
      { href: "/strategy", label: "AI Strategy", icon: "◈" },
      { href: "/chat", label: "AI Chat", icon: "◎" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="fixed top-0 left-0 bottom-0 z-50 flex flex-col"
      style={{ width: "216px", background: "var(--sidebar)" }}
    >
      {/* Brand */}
      <div
        className="px-5 pt-[22px] pb-[18px]"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <span
          className="block text-white font-semibold tracking-tight"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "18px" }}
        >
          UPSC Hub
        </span>
        <span
          className="block mt-0.5"
          style={{ fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.28)" }}
        >
          Civil Services
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 flex flex-col gap-px px-2.5 py-1.5 overflow-y-auto">
        {NAV.map((group) => (
          <div key={group.group}>
            <div
              className="px-2.5 pt-3.5 pb-1 font-semibold"
              style={{ fontSize: "9.5px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.22)" }}
            >
              {group.group}
            </div>
            {group.items.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2.5 px-2.5 py-[7px] rounded transition-all"
                  style={{
                    fontSize: "13px",
                    fontWeight: active ? "500" : "400",
                    background: active ? "rgba(255,255,255,0.10)" : "transparent",
                    color: active ? "#ffffff" : "rgba(255,255,255,0.52)",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    if (!active) {
                      (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)";
                      (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.85)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!active) {
                      (e.currentTarget as HTMLElement).style.background = "transparent";
                      (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.52)";
                    }
                  }}
                >
                  <span style={{ width: "17px", textAlign: "center", fontSize: "14px", opacity: active ? 1 : 0.7, flexShrink: 0 }}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div
        className="px-2.5 pb-4 pt-2.5"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <Link
          href="/settings"
          className="flex items-center gap-2.5 px-2.5 py-[7px] rounded transition-all w-full"
          style={{
            fontSize: "13px",
            color: pathname === "/settings" ? "#fff" : "rgba(255,255,255,0.52)",
            background: pathname === "/settings" ? "rgba(255,255,255,0.10)" : "transparent",
            textDecoration: "none",
            fontWeight: pathname === "/settings" ? "500" : "400",
          }}
          onMouseEnter={(e) => {
            if (pathname !== "/settings") {
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)";
              (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.85)";
            }
          }}
          onMouseLeave={(e) => {
            if (pathname !== "/settings") {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.52)";
            }
          }}
        >
          <span style={{ width: "17px", textAlign: "center", fontSize: "14px", opacity: 0.7, flexShrink: 0 }}>⚙</span>
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
}
