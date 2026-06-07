import { useState, useRef, useEffect } from "react";

const SendArrowIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const TerminalIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" y1="19" x2="20" y2="19" />
  </svg>
);

export default function ChatMessage({
  messages = [],
  onAsk,
  loading = false,
}) {
  const [input, setInput] = useState("");

  const textareaRef = useRef(null);
  const bottomRef = useRef(null);

  const handleSend = () => {
    if (!input.trim()) return;
    if (loading) return;

    onAsk(input.trim());

    setInput("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    if (!textareaRef.current) return;

    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height = `${Math.min(
      textareaRef.current.scrollHeight,
      120
    )}px`;
  }, [input]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  return (
    <div className="relative h-full flex flex-col rounded-2xl overflow-hidden border border-white/[0.04] bg-gradient-to-b from-[#060a16] via-[#04060f] to-[#03050c] backdrop-blur-3xl shadow-[0_25px_70px_-15px_rgba(0,0,0,0.7)]">

      {/* Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[150px] -left-[100px] w-[350px] h-[350px] bg-indigo-500/[0.06] blur-[120px] rounded-full animate-pulse" />
        <div className="absolute -bottom-[150px] -right-[100px] w-[350px] h-[350px] bg-fuchsia-500/[0.05] blur-[120px] rounded-full animate-pulse" />
      </div>

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-white/[0.04] bg-[#060a16]/40 backdrop-blur-md">

        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <TerminalIcon />
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-slate-200 uppercase">
              Neural RAG Interface
            </h3>

            <p className="text-[10px] text-slate-500 font-mono tracking-wide">
              Context-aware AI knowledge engine
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-2.5 py-1 rounded-full border border-white/5 bg-white/[0.02] text-[9px] font-mono tracking-widest text-slate-400">
          <span className="w-1 h-1 rounded-full bg-indigo-400 animate-ping" />
          LIVE SYNAPSE
        </div>

      </div>

      {/* Chat Area */}
      <div className="relative z-10 flex-1 overflow-y-auto px-6 py-5 space-y-4">

        {messages.length === 0 && !loading ? (
          <div className="h-full flex items-center justify-center text-center opacity-50">
            <p className="text-xs text-slate-400 font-mono">
              Upload a PDF and ask questions about it.
            </p>
          </div>
        ) : (
          <>
            {messages.map((msg, index) => {
              const isUser = msg.role === "user";

              return (
                <div
                  key={index}
                  className={`flex flex-col ${
                    isUser ? "items-end" : "items-start"
                  }`}
                >
                  <span className="text-[9px] font-mono text-slate-600 uppercase mb-1">
                    {isUser ? "// USER" : "// AI"}
                  </span>

                  <div
                    className={`max-w-[85%] px-4 py-3 rounded-xl text-xs leading-relaxed border ${
                      isUser
                        ? "bg-indigo-500/10 border-indigo-500/20 text-slate-200 rounded-tr-none"
                        : "bg-white/[0.03] border-white/[0.05] text-slate-300 rounded-tl-none"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">
                      {msg.text}
                    </p>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex flex-col items-start">

                <span className="text-[9px] font-mono text-slate-600 uppercase mb-1">
                  // AI
                </span>

                <div className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.05] text-slate-300">

                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                    Thinking...
                  </div>

                </div>
              </div>
            )}
          </>
        )}

        <div ref={bottomRef} />

      </div>

      {/* Input */}
      <div className="relative z-10 p-4 border-t border-white/[0.04] bg-[#02040a]/60 backdrop-blur-2xl flex items-end gap-3">

        <div className="flex-1 bg-white/[0.01] border border-white/[0.05] focus-within:border-indigo-500/30 rounded-xl p-1">

          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question about uploaded documents..."
            className="w-full bg-transparent outline-none resize-none px-3 py-2 text-xs text-slate-200 placeholder-slate-600 max-h-[120px]"
          />

        </div>

        <button
          onClick={handleSend}
          disabled={!input.trim() || loading}
          className={`h-10 px-5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
            input.trim() && !loading
              ? "bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-pink-500 text-white"
              : "bg-white/[0.02] border border-white/[0.05] text-slate-500 cursor-not-allowed"
          }`}
        >
          <span>Send</span>
          <SendArrowIcon />
        </button>

      </div>

    </div>
  );
}