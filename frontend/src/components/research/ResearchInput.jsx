const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const SparkleIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707" />
  </svg>
);

export default function ResearchInput({ topic, setTopic, runResearch, loading }) {
  
  const handleKeyDown = (e) => {
    // Allows Shift+Enter for newline but lets Enter fire the pipeline execution
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (topic.trim() && !loading) runResearch();
    }
  };

  return (
    <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-2 bg-[#02040a]/60 border border-white/[0.05] focus-within:border-purple-500/30 rounded-xl transition-all duration-300">
      
      {/* 🔍 Dynamic Input Search Wrapper */}
      <div className="flex items-start sm:items-center gap-2.5 flex-1 px-3 py-2 sm:py-0">
        <span className="text-slate-500 mt-1 sm:mt-0 flex-shrink-0">
          <SearchIcon />
        </span>
        <textarea
          rows={1}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Deploy multi-agent cluster pipeline for research topic fields..."
          className="w-full bg-transparent border-none outline-none text-slate-200 text-xs tracking-wide placeholder-slate-600 font-sans resize-none py-1 max-h-16 custom-scrollbar leading-relaxed"
        />
      </div>

      {/* 🚀 Tactical Execution Trigger */}
      <button
        onClick={runResearch}
        disabled={loading || !topic.trim()}
        className={`px-5 py-2 rounded-lg font-sans text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 select-none flex-shrink-0 ${
          loading || !topic.trim()
            ? "bg-white/[0.01] border border-white/5 text-slate-600 cursor-not-allowed"
            : "bg-gradient-to-b from-purple-400 to-purple-600 hover:from-purple-300 hover:to-purple-500 text-white shadow-lg shadow-purple-500/10 active:scale-[0.98] cursor-pointer"
        }`}
      >
        {loading ? (
          <span className="inline-flex gap-1 items-center">
            {[0, 1, 2].map((d) => (
              <span 
                key={d} 
                className="w-1 h-1 rounded-full bg-white animate-[typingBounce_1.4s_infinite]" 
                style={{ animationDelay: `${d * 0.15}s` }} 
              />
            ))}
            <span className="ml-1 font-mono normal-case text-[10px] tracking-normal font-medium text-purple-200">
              Processing Node...
            </span>
          </span>
        ) : (
          <>
            <SparkleIcon />
            <span>Execute Nexus</span>
          </>
        )}
      </button>

      {/* Embedded Animations Local Micro-Inject */}
      <style jsx global>{`
        @keyframes typingBounce { 0%, 60%, 100% { transform: translateY(0); opacity: 0.3; } 30% { transform: translateY(-3px); opacity: 1; } }
        .custom-scrollbar::-webkit-scrollbar { width: 3px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.02); border-radius: 4px; }
      `}</style>
    </div>
  );
}