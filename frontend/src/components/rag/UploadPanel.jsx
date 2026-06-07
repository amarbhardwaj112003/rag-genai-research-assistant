import { useRef } from "react";
import { uploadPDF } from "../../services/ragService";

// ─────────────────────────────────────────────────────────────
// SYSTEM VECTOR PATHS
// ─────────────────────────────────────────────────────────────
const UploadCloudIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeOpacity="0.4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

const FileCheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <polyline points="9 15 11 17 15 13" stroke="#34d399" />
  </svg>
);

export default function UploadPanel({ 
  files, 
  onFilesChange, 
  isIngesting, 
  status, 
  onCommitIndex 
}) {
  const fileInputRef = useRef(null);
  
  // Extracting single file focus from the shared vector cluster array
  const currentFile = files?.[0] || null;

  const handleFileChange = (selectedFile) => {
    if (selectedFile && selectedFile.type !== "application/pdf") {
      onFilesChange([]);
      return;
    }
    // Update parent global layout tracking arrays
    onFilesChange(selectedFile ? [selectedFile] : []);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    handleFileChange(droppedFile);
  };

  const handleUpload = async () => {
    if (!currentFile) return;
    
    // Fire parent index compilation sequences cleanly 
    if (onCommitIndex) {
      await onCommitIndex();
    }
    
    try {
      await uploadPDF(currentFile);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="border border-white/[0.04] bg-[#040712]/40 backdrop-blur-3xl rounded-2xl p-5 w-full max-w-sm shadow-2xl relative overflow-hidden group">
      
      {/* Interactive Border Edge Accent Glow */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent transition-opacity duration-500 opacity-40 group-hover:opacity-100" />

      {/* Title block Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
          <UploadCloudIcon />
        </div>
        <div>
          <h3 className="text-xs font-bold tracking-[0.15em] text-white uppercase">Payload Terminal</h3>
          <p className="text-[8px] text-slate-500 font-mono tracking-widest uppercase mt-0.5">Vector Space Pipeline</p>
        </div>
      </div>

      {/* Interactive Drop Zone Area */}
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className="border border-dashed rounded-xl p-6 mb-4 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-300 border-white/10 bg-white/[0.01] hover:border-white/20 hover:bg-white/[0.02]"
      >
        <input
          type="file"
          ref={fileInputRef}
          accept="application/pdf"
          onChange={(e) => handleFileChange(e.target.files[0])}
          className="hidden"
        />

        <div className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-all duration-300 ${
          currentFile ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-white/5 border-white/5 text-slate-400"
        }`}>
          {currentFile ? <FileCheckIcon /> : <UploadCloudIcon />}
        </div>

        <p className="text-xs font-medium text-slate-300 text-center tracking-wide mt-1">
          {currentFile ? currentFile.name : "Drop target PDF file here"}
        </p>
        <p className="text-[9px] text-slate-600 font-mono tracking-widest uppercase">
          {currentFile ? `${(currentFile.size / 1024 / 1024).toFixed(2)} MB` : "Max payload allocation: 50MB"}
        </p>
      </div>

      {/* Core Operational Commit Action Trigger */}
      <button
        onClick={handleUpload}
        disabled={isIngesting || !currentFile}
        className={`w-full py-2.5 px-4 rounded-xl font-sans text-xs font-semibold tracking-wide transition-all duration-300 relative overflow-hidden ${
          isIngesting || !currentFile
            ? "bg-slate-900/50 border border-white/5 text-slate-500 cursor-not-allowed"
            : "bg-gradient-to-b from-cyan-400 to-cyan-600 hover:from-cyan-300 hover:to-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/5 hover:shadow-cyan-500/10 active:scale-[0.98]"
        }`}
      >
        {isIngesting ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            COMMITTING STORAGE INDEX
          </span>
        ) : (
          "Initialize Ingestion"
        )}
      </button>

      {/* Live System Feedback Log Layer */}
      {status?.text && (
        <div className={`mt-3 p-2.5 rounded-xl border font-mono text-[9px] tracking-wide uppercase transition-all duration-300 ${
          status.type === "error" ? "bg-orange-950/20 border-orange-500/10 text-orange-400/90" :
          status.type === "success" ? "bg-emerald-950/20 border-emerald-500/10 text-emerald-400" :
          "bg-white/[0.02] border-white/[0.05] text-slate-400"
        }`}>
          <div className="flex items-center gap-2">
            <span className={`w-1 h-1 rounded-full ${
              status.type === "error" ? "bg-orange-400" :
              status.type === "success" ? "bg-emerald-400" : "bg-cyan-400"
            }`} />
            <span className="flex-1 leading-normal">{status.text}</span>
          </div>
        </div>
      )}
      
    </div>
  );
}