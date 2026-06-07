import { useState, useMemo } from "react";

// ─────────────────────────────────────────────
// PREMIUM VECTOR GRAPHICS
// ─────────────────────────────────────────────
const ReportIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

const ReviewIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const CopyIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function ResearchOutput({ report, review }) {
  const [copiedSection, setCopiedSection] = useState("");

  // Live Metric Telemetry Engine
  const metrics = useMemo(() => {
    return {
      reportWords: typeof report === "string" ? report.trim().split(/\s+/).filter(Boolean).length : 0,
      reviewWords: typeof review === "string" ? review.trim().split(/\s+/).filter(Boolean).length : 0,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
  }, [report, review]);

  const executeCopy = (text, sectionName) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionName);
    setTimeout(() => setCopiedSection(""), 2000);
  };

  if (!report && !review) return null;

  return (
    <div className="w-full flex flex-col gap-4 font-sans text-slate-300 animate-in fade-in slide-in-from-bottom-2 duration-500 ease-out">
      
      {/* 📊 TELEMETRY DATA METRICS DECK */}
      <div className="flex items-center justify-between px-4 py-2 rounded-xl bg-[#040712]/40 border border-white/[0.03] text-[9px] font-mono tracking-widest text-slate-500 uppercase select-none">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-cyan-400" /> Output Stream Active
          </span>
          {report && <span className="text-slate-600">Report: <b className="text-purple-400/80 font-normal">{metrics.reportWords} words</b></span>}
          {review && <span className="text-slate-600">Review: <b className="text-emerald-400/80 font-normal">{metrics.reviewWords} tokens</b></span>}
        </div>
        <span className="hidden sm:inline text-slate-600">Matrix Sync // {metrics.timestamp}</span>
      </div>

      {/* WORKSPACE ASYMMETRIC DIVISION SPLIT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 w-full items-stretch">
        
        {/* SYNTHESIS REPORT PANE (7/12 WIDTH) */}
        {report && (
          <div className={`${review ? "lg:col-span-7" : "lg:col-span-12"} flex flex-col rounded-xl border border-white/[0.04] bg-gradient-to-b from-[#040814]/70 to-[#020409]/90 backdrop-blur-xl shadow-2xl shadow-black/60 overflow-hidden group transition-all duration-300 hover:border-white/[0.06]`}>
            
            {/* Top Operational Command Row */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.03] bg-[#050a18]/40 select-none">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shadow-inner">
                  <ReportIcon />
                </div>
                <span className="text-[10px] font-mono tracking-widest text-purple-300/90 uppercase font-bold">
                  Synthesis Analysis Report
                </span>
              </div>
              <button 
                onClick={() => executeCopy(report, "report")} 
                className={`flex items-center gap-1.5 px-2 py-1 rounded font-mono text-[9px] uppercase tracking-wider transition-all duration-200 cursor-pointer border ${
                  copiedSection === "report" 
                    ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" 
                    : "text-slate-500 bg-white/[0.01] border-white/[0.04] hover:text-purple-400 hover:border-purple-500/20 hover:bg-purple-500/[0.02]"
                }`}
              >
                {copiedSection === "report" ? <><CheckIcon /> Stored</> : <><CopyIcon /> Copy Core</>}
              </button>
            </div>

            {/* Premium Readable Prose Typography Box */}
            <div className="p-6 h-[380px] overflow-y-auto custom-scrollbar text-xs leading-relaxed text-slate-300 font-sans whitespace-pre-wrap tracking-wide bg-gradient-to-b from-transparent to-black/[0.05] selection:bg-purple-500/20">
              {report}
            </div>
          </div>
        )}

        {/* EVALUATION CRITIC FEED PANE (5/12 WIDTH) */}
        {review && (
          <div className={`${report ? "lg:col-span-5" : "lg:col-span-12"} flex flex-col rounded-xl border border-white/[0.04] bg-gradient-to-b from-[#03060f]/60 to-[#010206]/90 backdrop-blur-xl shadow-2xl shadow-black/60 overflow-hidden group transition-all duration-300 hover:border-white/[0.06]`}>
            
            {/* Top Operational Command Row */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.03] bg-[#050a18]/40 select-none">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-inner">
                  <ReviewIcon />
                </div>
                <span className="text-[10px] font-mono tracking-widest text-emerald-300/90 uppercase font-bold">
                  Evaluation Review Feed
                </span>
              </div>
              <button 
                onClick={() => executeCopy(review, "review")} 
                className={`flex items-center gap-1.5 px-2 py-1 rounded font-mono text-[9px] uppercase tracking-wider transition-all duration-200 cursor-pointer border ${
                  copiedSection === "review" 
                    ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" 
                    : "text-slate-500 bg-white/[0.01] border-white/[0.04] hover:text-emerald-400 hover:border-emerald-500/20 hover:bg-emerald-500/[0.02]"
                }`}
              >
                {copiedSection === "review" ? <><CheckIcon /> Stored</> : <><CopyIcon /> Copy Stream</>}
              </button>
            </div>

            {/* High-Contrast Code-Themed Monospaced Stream Box */}
            <div className="p-6 h-[380px] overflow-y-auto custom-scrollbar text-[11px] leading-relaxed text-slate-400 font-mono bg-[#02040a]/20 border-l border-white/[0.01] whitespace-pre-wrap tracking-normal selection:bg-emerald-500/20">
              {review}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}