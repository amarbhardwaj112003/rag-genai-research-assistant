import { useState } from "react";
import axios from "axios";

// ─────────────────────────────────────────────
// CONFIG
// ─────────────────────────────────────────────
const API_BASE = "http://127.0.0.1:8000/api";

// ─────────────────────────────────────────────
// PREMIUM GRAPHIC ICON MATRICES
// ─────────────────────────────────────────────
const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const AgentIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
    <rect x="3" y="11" width="18" height="10" rx="2" />
    <circle cx="12" cy="5" r="2" /><line x1="12" y1="7" x2="12" y2="11" />
  </svg>
);

const ReportIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
  </svg>
);

const ReviewIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const SparkleIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707" />
  </svg>
);

const CopyIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

// ─────────────────────────────────────────────
// AGENTS CONFIGURATION MATRIX
// ─────────────────────────────────────────────
const AGENTS = [
  { id: "planner", label: "Planner", theme: "group-data-[status=running]:border-cyan-400 group-data-[status=done]:border-cyan-500/20 group-data-[status=done]:bg-cyan-500/[0.03] text-cyan-400" },
  { id: "scraper", label: "Scraper", theme: "group-data-[status=running]:border-purple-400 group-data-[status=done]:border-purple-500/20 group-data-[status=done]:bg-purple-500/[0.03] text-purple-400" },
  { id: "analyst", label: "Analyst", theme: "group-data-[status=running]:border-emerald-400 group-data-[status=done]:border-emerald-500/20 group-data-[status=done]:bg-emerald-500/[0.03] text-emerald-400" },
  { id: "critic", label: "Critic", theme: "group-data-[status=running]:border-orange-400 group-data-[status=done]:border-orange-500/20 group-data-[status=done]:bg-orange-500/[0.03] text-orange-400" },
  { id: "formatter", label: "Formatter", theme: "group-data-[status=running]:border-pink-400 group-data-[status=done]:border-pink-500/20 group-data-[status=done]:bg-pink-500/[0.03] text-pink-400" },
];

const initAgentState = () => Object.fromEntries(AGENTS.map(a => [a.id, "idle"]));

export default function ResearchSection() {
  const [topic, setTopic] = useState("");
  const [report, setReport] = useState("");
  const [review, setReview] = useState("");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [agentState, setAgentState] = useState(initAgentState());
  const [error, setError] = useState("");
  const [copiedSection, setCopiedSection] = useState("");

  const setAgent = (id, status) => {
    setAgentState(prev => ({ ...prev, [id]: status }));
  };

  const executeCopy = (text, sectionName) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionName);
    setTimeout(() => setCopiedSection(""), 2000);
  };

  const runResearch = async () => {
    if (!topic.trim() || loading) return;

    setLoading(true);
    setError("");
    setReport("");
    setReview("");
    setPlan("");
    setAgentState(initAgentState());

    try {
      setAgent("planner", "running");
      setTimeout(() => setAgent("planner", "done"), 600);

      setAgent("scraper", "running");
      setTimeout(() => setAgent("scraper", "done"), 1400);

      setTimeout(() => setAgent("analyst", "running"), 1450);

      const res = await axios.post(`${API_BASE}/nexus/research`, { topic });
      const data = res?.data || {};

      setPlan(data.plan || "");
      setReport(data.report || "");
      setReview(data.review || "");

      setAgent("analyst", "done");
      setAgent("critic", "done");
      setAgent("formatter", "done");
    } catch (err) {
      console.error(err);
      setError("Research operation aborted: Pipeline node execution fault.");
      AGENTS.forEach(a => setAgent(a.id, "error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full border border-white/[0.04] bg-gradient-to-b from-[#060a16] via-[#04060f] to-[#020307] backdrop-blur-3xl rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden font-sans text-slate-300">
      
      {/* 🚀 TOP CODESYNC TELEMETRY STATUS BANNER */}
      <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/[0.04] border-b border-white/[0.04] bg-[#060a16]/50 backdrop-blur-md px-4 py-3 select-none">
        <div className="px-4 py-0.5 flex flex-col gap-0.5">
          <span className="text-[8px] font-mono tracking-widest text-slate-500 uppercase">Engine Node</span>
          <h2 className="text-[12px] font-bold text-slate-100 tracking-wide m-0 leading-none">Research Core</h2>
        </div>
        <div className="px-4 py-0.5 flex flex-col gap-0.5">
          <span className="text-[8px] font-mono tracking-widest text-slate-500 uppercase">Pipeline Class</span>
          <span className="text-[10px] font-mono font-semibold tracking-wide text-purple-400">MULTI-AGENT NEXUS</span>
        </div>
        <div className="px-4 py-0.5 flex flex-col gap-0.5">
          <span className="text-[8px] font-mono tracking-widest text-slate-500 uppercase">Operational Bounds</span>
          <span className="text-[10px] font-mono font-semibold tracking-wide text-cyan-400">LIVE LOCAL_API STACK</span>
        </div>
        <div className="px-4 py-0.5 flex items-center justify-end gap-2 text-right pr-2">
          <div className={`w-1.5 h-1.5 rounded-full ${loading ? "bg-cyan-400 animate-pulse" : report ? "bg-emerald-400" : "bg-slate-600"}`} />
          <span className={`text-[10px] font-mono font-bold tracking-widest uppercase ${loading ? "text-cyan-400" : report ? "text-emerald-400" : "text-slate-500"}`}>
            {loading ? "RUNNING" : report ? "STABLE" : "STANDBY"}
          </span>
        </div>
      </div>

      {/* CORE WORKSPACE CONTENT BLOCK GRID */}
      <div className="p-6 space-y-6">
        
        {/* INTERACTIVE INPUT CONTROL FIELD CONTAINER */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-2 bg-[#02040a]/60 border border-white/[0.05] focus-within:border-purple-500/30 rounded-xl transition-all duration-300">
          <div className="flex items-center gap-2.5 flex-1 px-3 py-2 sm:py-0">
            <span className="text-slate-500"><SearchIcon /></span>
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") runResearch(); }}
              placeholder="Deploy multi-agent cluster pipeline for research topic fields..."
              className="w-full bg-transparent border-none outline-none text-slate-200 text-xs tracking-wide placeholder-slate-600 font-sans"
            />
          </div>
          <button
            onClick={runResearch}
            disabled={loading || !topic.trim()}
            className={`px-5 py-2 rounded-lg font-sans text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
              loading || !topic.trim()
                ? "bg-white/[0.01] border border-white/5 text-slate-600 cursor-not-allowed"
                : "bg-gradient-to-b from-purple-400 to-purple-600 hover:from-purple-300 hover:to-purple-500 text-white shadow-lg shadow-purple-500/10 active:scale-[0.98] cursor-pointer"
            }`}
          >
            {loading ? (
              <span className="inline-flex gap-1 items-center">
                {[0, 1, 2].map(d => (
                  <span 
                    key={d} 
                    className="w-1 h-1 rounded-full bg-white animate-pulse" 
                    style={{ animationDelay: `${d * 0.15}s` }} 
                  />
                ))}
                <span className="ml-1 font-mono normal-case text-[10px] tracking-normal">Compiling...</span>
              </span>
            ) : (
              <>
                <SparkleIcon />
                <span>Execute Nexus</span>
              </>
            )}
          </button>
        </div>

        {/* AGENTS SCHEDULER STATUS ROW RUNTIME */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 select-none">
          {AGENTS.map((a) => {
            const currentStatus = agentState[a.id];
            return (
              <div
                key={a.id}
                data-status={currentStatus}
                className={`group p-3 rounded-xl border bg-white/[0.01] border-white/[0.03] transition-all duration-500 flex flex-col justify-between gap-2.5 data-[status=running]:shadow-[0_0_15px_rgba(255,255,255,0.02)] data-[status=running]:scale-[1.01] data-[status=error]:border-red-500/20 ${a.theme}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-slate-300 tracking-wide">{a.label}</span>
                  <div className="text-slate-500/50 group-data-[status=running]:text-inherit group-data-[status=done]:text-inherit group-data-[status=running]:animate-spin">
                    <AgentIcon />
                  </div>
                </div>

                <div className="flex items-center gap-1.5 font-mono text-[9px] tracking-widest uppercase">
                  <span className="w-1 h-1 rounded-full bg-slate-500 group-data-[status=running]:bg-current group-data-[status=done]:bg-current group-data-[status=error]:bg-red-500 group-data-[status=running]:animate-ping" />
                  <span className="text-slate-500 group-data-[status=running]:text-inherit group-data-[status=done]:text-inherit group-data-[status=error]:text-red-500">
                    {currentStatus}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ERROR BOX TRACKING MODULE */}
        {error && (
          <div className="p-3.5 rounded-xl bg-red-950/10 border border-red-500/20 font-mono text-[10px] tracking-wide uppercase text-red-400 flex items-center gap-2 animate-in fade-in slide-in-from-top-1 duration-200">
            <span>⚠️</span> {error}
          </div>
        )}

        {/* COMPILATION AND REPORT OUTPUT TERMINAL VIEWBLOCKS */}
        {(plan || report || review) && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-400 ease-out">
            
            {/* PLAN BLOCK LAYER */}
            {plan && (
              <div className="border border-white/[0.03] bg-[#02040a]/40 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.03] bg-[#040712]/60 select-none">
                  <span className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-cyan-400 uppercase">
                    <SearchIcon /> System Action Mapping Plan
                  </span>
                  <button 
                    onClick={() => executeCopy(plan, "plan")} 
                    className="text-slate-500 hover:text-cyan-400 transition-colors p-1 flex items-center gap-1 text-[9px] font-mono cursor-pointer"
                  >
                    <CopyIcon /> {copiedSection === "plan" ? "COPIED" : "COPY"}
                  </button>
                </div>
                <div className="p-4 max-h-[160px] overflow-y-auto scrollbar-thin scrollbar-thumb-white/[0.03] hover:scrollbar-thumb-purple-500/15 font-mono text-[11px] leading-relaxed text-slate-400 whitespace-pre-wrap selection:bg-cyan-500/10">
                  {plan}
                </div>
              </div>
            )}

            {/* TWO COLUMN ASYMMETRIC LOWER GRID LAYOUT FOR REPORT & REVIEW */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* MAIN REPORT MODULE COLUMN LAYER - 7/12 */}
              {report && (
                <div className="lg:col-span-7 border border-white/[0.03] bg-[#02040a]/40 rounded-xl overflow-hidden flex flex-col">
                  <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.03] bg-[#040712]/60 select-none">
                    <span className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-purple-400 uppercase">
                      <ReportIcon /> Synthesis Analysis Report
                    </span>
                    <button 
                      onClick={() => executeCopy(report, "report")} 
                      className="text-slate-500 hover:text-purple-400 transition-colors p-1 flex items-center gap-1 text-[9px] font-mono cursor-pointer"
                    >
                      <CopyIcon /> {copiedSection === "report" ? "COPIED" : "COPY"}
                    </button>
                  </div>
                  <div className="p-4 h-[280px] overflow-y-auto scrollbar-thin scrollbar-thumb-white/[0.03] hover:scrollbar-thumb-purple-500/15 font-sans text-xs leading-relaxed text-slate-300 whitespace-pre-wrap selection:bg-purple-500/10">
                    {report}
                  </div>
                </div>
              )}

              {/* CRITIC REVIEW MODULE COLUMN LAYER - 5/12 */}
              {review && (
                <div className="lg:col-span-5 border border-white/[0.03] bg-[#02040a]/40 rounded-xl overflow-hidden flex flex-col">
                  <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.03] bg-[#040712]/60 select-none">
                    <span className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-emerald-400 uppercase">
                      <ReviewIcon /> Evaluation Review Feed
                    </span>
                    <button 
                      onClick={() => executeCopy(review, "review")} 
                      className="text-slate-500 hover:text-emerald-400 transition-colors p-1 flex items-center gap-1 text-[9px] font-mono cursor-pointer"
                    >
                      <CopyIcon /> {copiedSection === "review" ? "COPIED" : "COPY"}
                    </button>
                  </div>
                  <div className="p-4 h-[280px] overflow-y-auto scrollbar-thin scrollbar-thumb-white/[0.03] hover:scrollbar-thumb-purple-500/15 font-mono text-[11px] leading-relaxed text-slate-400 whitespace-pre-wrap bg-emerald-500/[0.01] selection:bg-emerald-500/10">
                    {review}
                  </div>
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}