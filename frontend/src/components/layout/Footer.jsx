export default function Footer() {
  return (
    <footer className="h-[50px] w-full border-t border-white/10 bg-[#070b14]/80 backdrop-blur-xl flex items-center justify-between px-6 text-xs text-gray-400">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>AI System Online</span>
      </div>

      {/* CENTER */}
      <div className="text-gray-500">
        Nexus Intelligence Platform • v1.0
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4">
        <span className="hover:text-white transition cursor-pointer">
          Privacy
        </span>
        <span className="hover:text-white transition cursor-pointer">
          Terms
        </span>
        <span className="text-gray-500">
          © {new Date().getFullYear()}
        </span>
      </div>

    </footer>
  );
}