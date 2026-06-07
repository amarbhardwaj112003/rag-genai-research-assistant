import { useState, useEffect } from "react";

// ─────────────────────────────────────────────
// CUSTOM AGENT LOG VECTOR GRAPHICS
// ─────────────────────────────────────────────
const PlannerIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const CrawlerIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const AnalyzerIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.21 15.89A10 10 0 1 1 8 2.83" /><path d="M22 12A10 10 0 0 0 12 2v10z" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 11 11 13 15 9" />
  </svg>
);

export default function AgentStatus({ loading }) {
  // Decentralized internal node pipeline steps tracking state
  const [plannerStatus, setPlannerStatus] = useState("idle");
  const [crawlerStatus, setCrawlerStatus] = useState("idle");
  const [analyzerStatus, setAnalyzerStatus] = useState("idle");

  useEffect(() => {
    if (loading) {
      // Step 1: Initialize Strategy Mapping
      setPlannerStatus("active");
      setCrawlerStatus("idle");
      setAnalyzerStatus("idle");

      // Step 2: Trigger Crawler Handshake Sequence
      const crawlerTimer = setTimeout(() => {
        setPlannerStatus("complete");
        setCrawlerStatus("active");
      }, 1400);

      // Step 3: Shift Allocation Weights to Analyzer Data Array
      const analyzerTimer = setTimeout(() => {
        setCrawlerStatus("complete");
        setAnalyzerStatus("processing");
      }, 3200);

      return () => {
        clearTimeout(crawlerTimer);
        clearTimeout(analyzerTimer);
      };
    } else {
      // Reset smoothly or preserve completed system loops state gracefully
      setPlannerStatus("idle");
      setCrawlerStatus("idle");
      setAnalyzerStatus("idle");
    }
  }, [loading]);

  const agents = [
    { 
      id: "planner", 
      name: "Strategy Planner", 
      status: plannerStatus, 
      icon: <PlannerIcon />, 
      accent: "#00d4ff" 
    },
    { 
      id: "crawler", 
      name: "Parameters Crawler", 
      status: crawlerStatus, 
      icon: <CrawlerIcon />, 
      accent: "#a78bfa" 
    },
    { 
      id: "analyzer", 
      name: "Synthesis Analyzer", 
      status: analyzerStatus, 
      icon: <AnalyzerIcon />, 
      accent: "#34d399" 
    },
  ];

  return (
    <div className="w-full space-y-4 font-sans select-none animate-[panelFadeIn_0.4s_ease-out]">
      
      {/* Structural Label Field Tracking Telemetry */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(167,139,250,0.8)] animate-pulse" />
          <h3 className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-bold">
            // Neural Cluster Orchestration
          </h3>
        </div>
        {loading && (
          <span className="text-[8px] font-mono tracking-widest text-purple-400 animate-pulse uppercase">
            ASYNC STACK EXECUTION IN PROGRESS
          </span>
        )}
      </div>

      {/* Grid Network Matrix Canvas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {agents.map((a) => {
          const isActive = a.status === "active";
          const isProcessing = a.status === "processing";
          const isComplete = a.status === "complete";
          const isComputing = isActive || isProcessing;

          return (
            <div
              key={a.id}
              style={{ 
                backgroundColor: isComputing ? `${a.accent}03` : isComplete ? "rgba(255,255,255,0.01)" : "rgba(255,255,255,0.01)",
                borderColor: isComputing ? a.accent : isComplete ? `${a.accent}25` : "rgba(255,255,255,0.03)"
              }}
              className={`p-4 rounded-xl border flex flex-col justify-between gap-4 transition-all duration-500 relative overflow-hidden group ${
                isComputing 
                  ? `scale-[1.015] border-opacity-100 z-10` 
                  : "scale-100 opacity-70 hover:opacity-100"
              }`}
              style={{
                boxShadow: isComputing ? `0 10px 30px -10px ${a.accent}15, inset 0 1px 1px rgba(255,255,255,0.05)` : "none",
                borderColor: isComputing ? a.accent : isComplete ? `${a.accent}30` : "rgba(255,255,255,0.03)"
              }}
            >
              {/* Dynamic Internal Glass Sweep Glow Line */}
              {isComputing && (
                <div 
                  style={{ background: `linear-gradient(90deg, transparent, ${a.accent}10, transparent)` }}
                  className="absolute inset-0 -translate-x-full animate-[sweepGlow_2.5s_infinite]" 
                />
              )}

              {/* Header Info Layout Block */}
              <div className="flex items-center justify-between gap-3 relative z-10">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[11px] font-bold text-slate-200 tracking-wide">
                    {a.name}
                  </span>
                  <span className="text-[8px] font-mono text-slate-500 tracking-widest uppercase">
                    Node ID: {a.id}_x9
                  </span>
                </div>
                <div 
                  style={{ color: isComputing || isComplete ? a.accent : "rgba(148, 163, 184, 0.3)" }} 
                  className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all duration-300 ${
                    isComputing 
                      ? "bg-white/[0.02] border-white/10 shadow-md animate-pulse" 
                      : isComplete 
                        ? "bg-white/[0.01] border-transparent"
                        : "bg-transparent border-white/[0.02]"
                  }`}
                >
                  {isComplete ? <span className="text-emerald-400"><ShieldCheckIcon /></span> : a.icon}
                </div>
              </div>

              {/* Status Tracking Badges & Pulses */}
              <div className="flex items-center justify-between gap-2 relative z-10 border-t border-white/[0.02] pt-2.5">
                <div className="flex items-center gap-1.5 font-mono text-[9px] tracking-widest uppercase">
                  <span 
                    style={{ 
                      backgroundColor: isComputing ? a.accent : isComplete ? "#34d399" : "#475569" 
                    }}
                    className={`w-1 h-1 rounded-full ${isComputing ? "animate-ping" : ""}`} 
                  />
                  <span 
                    style={{ 
                      color: isComputing ? a.accent : isComplete ? "#34d399" : "#475569" 
                    }}
                    className="font-bold tracking-wider"
                  >
                    {a.status}
                  </span>
                </div>

                {/* Processing Dynamic Metrics Display Tracker */}
                <span className="text-[8px] font-mono text-slate-600 uppercase">
                  {isActive ? "allocating_mem" : isProcessing ? "computing_loss" : isComplete ? "vector_synced" : "standby"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* COMPONENT SPECIFIC DRIVER STYLES MICRO-INJECT */}
      <style jsx global>{`
        @keyframes panelFadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes sweepGlow { 100% { transform: translateX(100%); } }
      `}</style>
    </div>
  );
}