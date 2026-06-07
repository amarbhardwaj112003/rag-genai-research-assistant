// Sidebar.jsx — Premium NEXUS AI Sidebar
// Fonts required: Syne (700,800), DM Sans (400,500,600), DM Mono (400)
// Add to your index.html or _document.jsx:
// <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&family=DM+Mono&display=swap" rel="stylesheet" />

import { useState } from "react";

const MENU = [
  {
    id: "rag",
    label: "RAG Workspace",
    sub: "Retrieval Engine",
    accent: "#00d4ff",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <line x1="10" y1="9" x2="8" y2="9" />
      </svg>
    ),
  },
  {
    id: "research",
    label: "AI Research",
    sub: "Multi-hop Reasoning",
    accent: "#a78bfa",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
  },
  {
    id: "analytics",
    label: "Analytics",
    sub: "Metrics & Insights",
    accent: "#34d399",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    id: "settings",
    label: "Settings",
    sub: "Config & Control",
    accent: "#fb923c",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  const [hovered, setHovered] = useState(null);

  const activeItem = MENU.find((m) => m.id === activeTab);
  const activeAccent = activeItem?.accent || "#00d4ff";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400&display=swap');

        .sidebar-root { font-family: 'DM Sans', sans-serif; }

        @keyframes sidebarPulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes statusBlink {
          0%, 100% { box-shadow: 0 0 0 0 rgba(0,230,118,0.5); }
          50% { box-shadow: 0 0 0 5px rgba(0,230,118,0); }
        }
        @keyframes scanline {
          0% { transform: translateY(-100%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(600%); opacity: 0; }
        }
        .nav-btn { transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1); }
        .nav-btn:hover { transform: translateX(3px); }
        .nav-btn.active { transform: translateX(0); }
      `}</style>

      <aside
        className="sidebar-root"
        style={{
          width: 260,
          minWidth: 260,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(180deg, rgba(5,8,20,0.97) 0%, rgba(3,5,14,0.99) 100%)",
          borderRight: "1px solid rgba(99,220,255,0.08)",
          position: "relative",
          overflow: "hidden",
          zIndex: 10,
        }}
      >
        {/* ── Ambient glow orbs ── */}
        <div style={{
          position: "absolute", top: -100, left: -80,
          width: 280, height: 280,
          background: `radial-gradient(circle, ${activeAccent}12 0%, transparent 70%)`,
          borderRadius: "50%", pointerEvents: "none",
          transition: "background 0.6s ease",
        }} />
        <div style={{
          position: "absolute", bottom: -100, right: -80,
          width: 240, height: 240,
          background: "radial-gradient(circle, rgba(123,47,255,0.1) 0%, transparent 70%)",
          borderRadius: "50%", pointerEvents: "none",
        }} />

        {/* ── Top neon accent line ── */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 2,
          background: `linear-gradient(90deg, transparent 0%, ${activeAccent}80 40%, ${activeAccent}80 60%, transparent 100%)`,
          transition: "background 0.6s ease",
        }} />

        {/* ── Subtle scanline sweep ── */}
        <div style={{
          position: "absolute", left: 0, right: 0, height: "40%",
          background: "linear-gradient(180deg, transparent 0%, rgba(0,212,255,0.015) 50%, transparent 100%)",
          animation: "scanline 8s linear infinite",
          pointerEvents: "none", zIndex: 0,
        }} />

        {/* ── Logo Section ── */}
        <div style={{ padding: "28px 24px 32px", position: "relative", zIndex: 5 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            {/* Logo mark */}
            <div style={{
              width: 34, height: 34, borderRadius: 10,
              background: "linear-gradient(135deg, #00d4ff 0%, #7b2fff 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 20px rgba(0,212,255,0.3)",
              fontSize: 14, fontWeight: 800, color: "#fff",
              fontFamily: "'Syne', sans-serif",
            }}>N</div>
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                <span style={{
                  fontFamily: "'Syne', sans-serif", fontWeight: 800,
                  fontSize: 18, color: "#e8f4ff", letterSpacing: "0.06em",
                }}>NEXUS</span>
                <span style={{
                  fontFamily: "'Syne', sans-serif", fontWeight: 800,
                  fontSize: 18, color: "#00d4ff", letterSpacing: "0.06em",
                  textShadow: "0 0 20px rgba(0,212,255,0.6)",
                }}>AI</span>
              </div>
            </div>
          </div>
          <p style={{
            fontSize: 10, color: "rgba(140,170,210,0.45)",
            fontFamily: "'DM Mono', monospace", letterSpacing: "0.12em",
            textTransform: "uppercase", margin: 0,
          }}>Intelligent Workspace Engine</p>

          {/* Separator */}
          <div style={{
            marginTop: 20, height: 1,
            background: "linear-gradient(90deg, transparent, rgba(99,220,255,0.12), transparent)",
          }} />
        </div>

        {/* ── Navigation ── */}
        <nav style={{ flex: 1, padding: "0 14px", position: "relative", zIndex: 5 }}>
          <p style={{
            fontSize: 9, letterSpacing: "0.16em", color: "rgba(120,160,200,0.35)",
            fontFamily: "'DM Mono', monospace", textTransform: "uppercase",
            padding: "0 10px", marginBottom: 10,
          }}>Navigation</p>

          {MENU.map((item) => {
            const isActive = activeTab === item.id;
            const isHovered = hovered === item.id;

            return (
              <button
                key={item.id}
                className={`nav-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveTab(item.id)}
                onMouseEnter={() => setHovered(item.id)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  width: "100%", padding: "11px 12px 11px 14px",
                  marginBottom: 4, borderRadius: 12,
                  background: isActive
                    ? `linear-gradient(135deg, ${item.accent}12 0%, ${item.accent}06 100%)`
                    : isHovered
                      ? "rgba(255,255,255,0.04)"
                      : "transparent",
                  border: "1px solid",
                  borderColor: isActive
                    ? `${item.accent}28`
                    : isHovered
                      ? "rgba(255,255,255,0.06)"
                      : "transparent",
                  borderLeft: isActive ? `2px solid ${item.accent}` : isHovered ? "2px solid rgba(255,255,255,0.1)" : "2px solid transparent",
                  cursor: "pointer",
                  position: "relative",
                  overflow: "hidden",
                  textAlign: "left",
                  boxShadow: isActive ? `0 0 20px ${item.accent}10` : "none",
                }}
              >
                {/* Icon */}
                <span style={{
                  color: isActive ? item.accent : isHovered ? "rgba(200,220,250,0.7)" : "rgba(140,170,210,0.4)",
                  transition: "all 0.2s",
                  flexShrink: 0,
                  filter: isActive ? `drop-shadow(0 0 6px ${item.accent}80)` : "none",
                }}>
                  {item.icon}
                </span>

                {/* Labels */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{
                    margin: 0, fontSize: 13, fontWeight: isActive ? 600 : 400,
                    color: isActive ? "#e8f4ff" : isHovered ? "rgba(210,230,255,0.85)" : "rgba(160,190,230,0.55)",
                    fontFamily: "'DM Sans', sans-serif",
                    letterSpacing: "0.01em",
                    transition: "all 0.2s",
                  }}>{item.label}</p>
                  <p style={{
                    margin: 0, fontSize: 10,
                    color: isActive ? `${item.accent}90` : "rgba(120,150,190,0.3)",
                    fontFamily: "'DM Mono', monospace",
                    letterSpacing: "0.04em",
                    transition: "all 0.2s",
                  }}>{item.sub}</p>
                </div>

                {/* Active indicator dot */}
                {isActive && (
                  <div style={{
                    width: 5, height: 5, borderRadius: "50%",
                    background: item.accent,
                    boxShadow: `0 0 8px ${item.accent}`,
                    flexShrink: 0,
                    animation: "sidebarPulse 2s infinite",
                  }} />
                )}

                {/* Hover shimmer */}
                {isHovered && !isActive && (
                  <div style={{
                    position: "absolute", inset: 0, borderRadius: 12,
                    background: `linear-gradient(135deg, ${item.accent}05 0%, transparent 60%)`,
                    pointerEvents: "none",
                  }} />
                )}
              </button>
            );
          })}
        </nav>

        {/* ── Divider ── */}
        <div style={{
          margin: "0 24px",
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(99,220,255,0.08), transparent)",
        }} />

        {/* ── User / Footer ── */}
        <div style={{ padding: "18px 24px 20px", position: "relative", zIndex: 5 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <div style={{
              width: 34, height: 34, borderRadius: "50%",
              background: "linear-gradient(135deg, #7b2fff, #00d4ff)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, fontWeight: 700, color: "#fff",
              boxShadow: "0 0 14px rgba(0,212,255,0.2)",
            }}>JD</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: "#c0d8f0", fontFamily: "'DM Sans', sans-serif" }}>James D.</p>
              <p style={{ margin: 0, fontSize: 10, color: "rgba(150,180,210,0.4)", fontFamily: "'DM Mono', monospace" }}>Admin · Pro Plan</p>
            </div>
            <div style={{
              width: 8, height: 8, borderRadius: "50%",
              background: "#00e676",
              animation: "statusBlink 2s infinite",
            }} />
          </div>

          {/* Version tag */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "6px 10px", borderRadius: 8,
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(99,220,255,0.07)",
          }}>
            <span style={{ fontSize: 9, fontFamily: "'DM Mono', monospace", color: "rgba(120,160,200,0.4)", letterSpacing: "0.1em" }}>v1.0.0 · ENGINE ACTIVE</span>
            <div style={{
              fontSize: 9, fontFamily: "'DM Mono', monospace",
              color: "#34d399", letterSpacing: "0.06em",
              background: "rgba(52,211,153,0.1)", padding: "2px 6px", borderRadius: 4,
            }}>● LIVE</div>
          </div>
        </div>
      </aside>
    </>
  );
}