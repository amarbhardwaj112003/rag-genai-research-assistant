import { useState, useEffect } from "react";
import RAGSection from "../rag/RagSection";
import ResearchSection from "../research/ResearchSection";

/* ─────────────────────────────────────────────────────────────
   SYSTEM ICONOGRAPHY MATRIX (HIGH-FIDELITY VECTOR PATHS)
──────────────────────────────────────────────────────────── */
const Icons = {
  rag: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" strokeOpacity="0.3" />
      <path d="M3.27 6.96L12 12.01l8.73-5.05" strokeWidth="1.75" />
      <path d="M12 22.08V12" strokeWidth="1.75" />
    </svg>
  ),
  research: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" strokeOpacity="0.2" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" strokeWidth="1.75" />
      <path d="M2 12h20" strokeOpacity="0.3" />
    </svg>
  ),
  analytics: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 22V2" strokeOpacity="0.2" />
      <path d="M20 22H2" strokeOpacity="0.2" />
      <path d="M18 16l-4.5-4.5-5 5L3 11" strokeWidth="1.75" />
      <circle cx="18" cy="16" r="1.5" fill="currentColor" />
    </svg>
  ),
};

/* ─────────────────────────────────────────────────────────────
   DESIGN SYSTEM TOKENS & HEX ACQUISITIONS
──────────────────────────────────────────────────────────── */
const ACCENTS = {
  rag: "#00d4ff",
  research: "#a78bfa",
  analytics: "#34d399",
};

/* ─────────────────────────────────────────────────────────────
   MAIN ENTERPRISE CORE INTERFACE EXECUTIVE
──────────────────────────────────────────────────────────── */
export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("rag");
  const [telemetryTicks, setTelemetryTicks] = useState(0);
  const sidebarWidth = 280;

  // SYSTEM LOG RECURSIVE HEURISTIC MONITOR TICKER
  useEffect(() => {
    const clock = setInterval(() => {
      setTelemetryTicks((prev) => (prev + 1) % 100);
    }, 4000);
    return () => clearInterval(clock);
  }, []);

  return (
    <div className="w-screen h-screen flex bg-[#03050c] text-slate-200 overflow-hidden font-sans select-none antialiased">
      
      {/* ────────────────────────────────────────────────────────
          COMPONENT LAYER: COMMAND SIDE MATRIX NAVIGATION CONSOLE
          ──────────────────────────────────────────────────────── */}
      <aside
        style={{ width: sidebarWidth }}
        className="h-full relative flex flex-col border-r border-white/[0.04] bg-[#040712]/70 backdrop-blur-3xl flex-shrink-0 z-30"
      >
        {/* Luminescent Sidebar Trailing Spine Edge */}
        <div 
          className="absolute top-0 right-0 w-[1px] h-full transition-all duration-1000 cubic-bezier(0.2, 0.8, 0.2, 1)" 
          style={{
            background: `linear-gradient(to bottom, transparent, ${ACCENTS[activeTab]}40 20%, ${ACCENTS[activeTab]}40 80%, transparent)`
          }}
        />

        {/* ENTERPRISE LOGO IDENTITY MATRIX HEADER */}
        <div className="p-6 border-b border-white/[0.04] bg-gradient-to-b from-white/[0.01] to-transparent flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-b from-slate-950 to-black border border-white/10 flex items-center justify-center shadow-2xl relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-purple-500/10 opacity-100" />
              <div className="absolute -inset-px rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-[3px] z-0" />
              <svg className="w-3.5 h-3.5 text-cyan-400 relative z-10 transition-transform duration-500 group-hover:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M14 12a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xs font-bold tracking-[0.2em] text-white flex items-center gap-1.5">
                NEXUS <span className="text-[8px] font-mono font-medium px-1.5 py-0.5 rounded border border-white/10 bg-white/5 text-slate-400">OS</span>
              </h1>
              <p className="text-[8px] text-slate-500 font-mono tracking-[0.2em] uppercase mt-0.5">
                CORE SYSTEM FRAME
              </p>
            </div>
          </div>
        </div>

        {/* NAVIGATION CONSOLE SELECTION TARGET PANELS */}
        <nav className="flex flex-col gap-1 p-4 mt-6">
          {[
            { id: "rag", label: "Knowledge Ingestion RAG", icon: <Icons.rag />, count: "01" },
            { id: "research", label: "Multi-Agent Deep Research", icon: <Icons.research />, count: "02" },
            { id: "analytics", label: "Vector Space Analytics", icon: <Icons.analytics />, count: "03" },
          ].map((item) => {
            const active = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="w-full relative flex items-center justify-between px-4 py-2.5 rounded-xl transition-all duration-500 group outline-none border border-transparent overflow-hidden"
                style={{
                  background: active ? `linear-gradient(90deg, ${ACCENTS[item.id]}0d 0%, transparent 100%)` : "transparent",
                  borderColor: active ? `${ACCENTS[item.id]}13` : "transparent",
                }}
              >
                {/* Micro-glow back-plate active shadow layout */}
                {active && (
                  <div 
                    className="absolute -left-4 w-12 h-12 rounded-full opacity-40 blur-xl pointer-events-none transition-all duration-1000"
                    style={{ background: ACCENTS[item.id] }}
                  />
                )}

                {/* Interactive Dynamic Hover Flow Background */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 12px 50%, ${ACCENTS[item.id]}06 0%, transparent 50%)`
                  }}
                />

                <div className="flex items-center gap-4 z-10">
                  {/* Active Anchor Axis Pinhead */}
                  <div
                    className="w-1 h-1 rounded-full transition-all duration-700 cubic-bezier(0.2, 0.8, 0.2, 1)"
                    style={{
                      background: active ? ACCENTS[item.id] : "rgba(255,255,255,0.12)",
                      boxShadow: active ? `0 0 12px 2px ${ACCENTS[item.id]}` : "none",
                      transform: active ? "scale(1.2)" : "scale(1)"
                    }}
                  />
                  
                  <span 
                    className="transition-all duration-500 ease-out flex items-center justify-center"
                    style={{ 
                      color: active ? ACCENTS[item.id] : "#475569",
                      transform: active ? "scale(1.04)" : "scale(1)"
                    }}
                  >
                    {item.icon}
                  </span>
                  
                  <span className={`text-xs font-medium tracking-wide transition-colors duration-500 ${active ? "text-slate-100" : "text-slate-400 group-hover:text-slate-200"}`}>
                    {item.label}
                  </span>
                </div>

                <span className={`text-[9px] font-mono transition-all duration-500 z-10 ${active ? "text-slate-300 translate-x-0" : "text-slate-600 translate-x-0.5 group-hover:translate-x-0 group-hover:text-slate-400"}`}>
                  {item.count}
                </span>

                {/* Left Active Glow Border Bracket Anchor */}
                {active && (
                  <div
                    className="absolute left-0 top-2.5 bottom-2.5 w-[1.5px] rounded-r-full transition-all duration-500"
                    style={{ 
                      background: ACCENTS[item.id],
                      boxShadow: `0 0 10px ${ACCENTS[item.id]}`
                    }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* FOOTER SYSTEM LIFECYCLE MONITOR */}
        <div className="mt-auto p-4 border-t border-white/[0.03] bg-black/10 flex items-center justify-between font-mono text-[8px] tracking-wider">
          <span className="text-slate-600 uppercase">SYS_TELEMETRY_LOCK</span>
          <span className="text-slate-400 font-semibold bg-white/[0.02] px-1.5 py-0.5 rounded border border-white/[0.05]">
            ctx_0x7f{telemetryTicks}b
          </span>
        </div>
      </aside>

      {/* ────────────────────────────────────────────────────────
          MAIN AREA DISPLAY RUNTIME MONITOR PANEL
          ──────────────────────────────────────────────────────── */}
      <div
        className="flex flex-col flex-1 relative min-w-0 h-full z-10 bg-gradient-to-tr from-[#020409] via-[#03060f] to-[#050917]"
        style={{ width: `calc(100vw - ${sidebarWidth}px)` }}
      >
        {/* MASTER WORKSPACE CONTROL BAR HEADER */}
        <header className="h-[68px] flex items-center justify-between px-8 border-b border-white/[0.04] bg-[#02040a]/20 backdrop-blur-xl z-20 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: ACCENTS[activeTab], boxShadow: `0 0 10px ${ACCENTS[activeTab]}` }} />
            <div>
              <h2 className="text-xs font-bold tracking-[0.05em] text-slate-100">
                {activeTab === "rag" && "Knowledge Ingestion Engine"}
                {activeTab === "research" && "Multi-Agent Intelligence Matrix"}
                {activeTab === "analytics" && "Vector Topology Map"}
              </h2>
              <p className="text-[10px] text-slate-500 font-mono mt-0.5 uppercase tracking-wide">
                Active Node Workspace // Segment 0{activeTab === "rag" ? "1" : activeTab === "research" ? "2" : "3"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-white/[0.02] bg-slate-950/40 font-mono text-[9px] text-slate-500 shadow-inner">
              <span className="text-slate-600">TLS:</span>
              <span className="text-slate-300 font-medium tracking-wide">v1.3_SECURE</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-emerald-500/15 bg-emerald-500/[0.02]">
              <span className="w-1 h-1 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
              <span className="text-[9px] font-mono font-semibold text-emerald-500 tracking-wider uppercase">CORE_OK</span>
            </div>
          </div>
        </header>

        {/* CHROMATIC NEURAL GLOW ATMOSPHERE DUST BACKDROP */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-60">
          <div 
            className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full blur-[160px] transition-all duration-1000 ease-in-out" 
            style={{
              background: `radial-gradient(circle, ${ACCENTS[activeTab]}07 0%, transparent 70%)`
            }}
          />
          <div className="absolute bottom-[-15%] right-[-5%] w-[500px] h-[500px] bg-indigo-500/[0.02] rounded-full blur-[140px]" />
        </div>

        {/* CONTAINER FRAME FOR LIVE DATA SUB-COMPONENTS */}
        <main className="relative z-10 p-8 overflow-y-auto flex-1 flex flex-col justify-stretch">
          
          {/* Main workspace structural block incorporating a hardware-accelerated fluid dynamic panel reveal */}
          <div 
            key={activeTab} 
            className="w-full flex-1 relative animate-[fadeIn_0.5s_cubic-bezier(0.16,1,0.3,1)_both]"
          >
            {activeTab === "rag" && <RAGSection />}
            {activeTab === "research" && <ResearchSection />}

            {activeTab === "analytics" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-10">
                <div className="p-3.5 rounded-xl border border-white/[0.03] bg-black/30 text-emerald-400/60 mb-4 shadow-2xl relative group overflow-hidden">
                  <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <Icons.analytics />
                </div>
                <h4 className="text-xs font-mono font-medium text-slate-400 uppercase tracking-[0.2em]">Matrix Topology Idle</h4>
                <p className="text-[11px] font-sans text-slate-500 max-w-xs mt-2 leading-relaxed font-normal">
                  Vector monitoring frame is listening for upstream data pipelines. Topological graphs calibrate continuously in down-cycles.
                </p>
              </div>
            )}
          </div>

        </main>
      </div>

      
    </div>
  );
}