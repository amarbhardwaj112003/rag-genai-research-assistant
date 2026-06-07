import { useState } from "react";
import UploadPanel from "./UploadPanel";
import ChatPanel from "./ChatMessage";

import { askQuestion } from "../../services/ragService";

export default function RAGSection() {
  const [messages, setMessages] = useState([]);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    text: "",
  });

  const handleIndexCommit = async () => {
    setStatus({
      type: "success",
      text: "Knowledge Base Ready",
    });
  };

  const handleProcessQuery = async (queryText) => {
    if (!queryText.trim() || loading) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: queryText,
      },
    ]);

    setLoading(true);

    try {
      const result = await askQuestion(queryText);

      const answer =
        result?.answer ||
        result?.response ||
        result?.data?.answer ||
        "No response received from server.";

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: answer,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text:
            error?.response?.data?.detail ||
            "⚠️ Unable to communicate with RAG backend.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full md:pt-24">
      <div className="w-full border border-white/[0.04] bg-gradient-to-b from-[#060a16] via-[#04060f] to-[#020307] backdrop-blur-3xl rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden">

        {/* STATUS BAR */}
        <div className="grid grid-cols-3 divide-x divide-white/[0.04] border-b border-white/[0.04] bg-[#060a16]/40 backdrop-blur-md px-4 py-2.5">
          {[
            {
              label: "Vector Pipeline",
              value: loading
                ? "PROCESSING QUERY"
                : "READY",
              color: loading
                ? "text-cyan-400"
                : "text-emerald-400",
            },
            {
              label: "Storage Core",
              value:
                files.length > 0
                  ? `${files.length} DOCUMENT(S)`
                  : "NO DOCUMENT",
              color: "text-slate-400",
            },
            {
              label: "Network Synapse",
              value: "ENTERPRISE RAG",
              color: "text-purple-400",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="px-4 py-1 flex flex-col gap-0.5"
            >
              <span className="text-[8px] font-mono tracking-widest text-slate-500 uppercase">
                {item.label}
              </span>

              <span
                className={`text-[10px] font-mono font-bold tracking-wide ${item.color}`}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-white/[0.04] h-[440px] overflow-hidden">

          {/* LEFT */}
          <div className="md:col-span-4 p-4 h-full overflow-y-auto bg-[#040713]/10">
            <UploadPanel
              files={files}
              onFilesChange={setFiles}
              isIngesting={loading}
              status={status}
              onCommitIndex={handleIndexCommit}
            />
          </div>

          {/* RIGHT */}
          <div className="md:col-span-8 p-4 h-full flex flex-col overflow-hidden">
            <ChatPanel
              messages={messages}
              loading={loading}
              onAsk={handleProcessQuery}
            />
          </div>

        </div>
      </div>
    </div>
  );
}