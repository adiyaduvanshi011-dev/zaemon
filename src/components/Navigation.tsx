import { Info } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <>
      <nav className="w-full flex items-center justify-between p-4 md:px-8 absolute top-0 z-50 mix-blend-difference text-white">
        <div className="flex flex-col">
          <h1 className="text-xl md:text-2xl font-bold tracking-tight">
            ASK YOUR FAVOURITE <br className="hidden md:block"/> YOUTUBERS
          </h1>
          <span className="text-xs text-white/50 flex items-center gap-2 mt-1">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            CREATOR SIMULATOR
          </span>
        </div>
        
        <button 
          onClick={() => setShowInfo(true)}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition backdrop-blur-md"
        >
          <Info size={20} />
        </button>
      </nav>

      {showInfo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowInfo(false)}>
          <div className="bg-[#111] border border-white/10 rounded-2xl p-6 max-w-md w-full shadow-2xl" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-white mb-2">About</h2>
            <p className="text-white/70 text-sm leading-relaxed mt-4">
              &quot;Ask Your Favourite YouTubers&quot; is a fan-made experience that lets you interact with fictional personas inspired by public creator content.
            </p>
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-sm text-white/80">
                <span className="text-green-500">✓</span> Publicly available information
              </div>
              <div className="flex items-center gap-2 text-sm text-white/80">
                <span className="text-green-500">✓</span> Entertainment purpose only
              </div>
              <div className="flex items-center gap-2 text-sm text-red-400">
                <span>✕</span> Not affiliated with the real creators
              </div>
            </div>
            <button 
              onClick={() => setShowInfo(false)}
              className="w-full py-3 bg-white text-black font-semibold rounded-xl hover:bg-white/90 transition"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
