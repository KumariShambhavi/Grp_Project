import { useEffect, useState } from "react";

export default function ChatbotDemo() {
  const [showBubble, setShowBubble] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setShowBubble(true);
      const t = setTimeout(() => setShowBubble(false), 1200);
      return () => clearTimeout(t);
    }, 2000);
    const first = setTimeout(() => setShowBubble(false), 1400);
    return () => {
      clearInterval(id);
      clearTimeout(first);
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="relative flex items-end gap-3">
        {showBubble && (
          <div
            role="status"
            aria-live="polite"
            className="animate-bubble-pop select-none rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-sm text-white shadow-[0_0_24px_rgba(59,130,246,0.25)] backdrop-blur-xl"
          >
            Hello, how can I help you?
          </div>
        )}

        <div className="relative h-16 w-16 rounded-full border border-white/20 bg-gradient-to-br from-cyan-500/25 via-fuchsia-500/20 to-violet-500/25 p-[2px] backdrop-blur-xl shadow-[0_0_40px_rgba(168,85,247,0.35)]">
          <div className="relative h-full w-full rounded-full bg-black/40 flex items-center justify-center overflow-hidden">
            <RobotFace />
          </div>
          <span
            aria-hidden
            className="absolute -top-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-base"
            style={{ transformOrigin: "bottom right" }}
          >
            <span className="animate-wave-hand">👋</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function RobotFace() {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12 drop-shadow-[0_0_18px_rgba(34,211,238,0.6)]">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect x="8" y="16" width="48" height="36" rx="12" fill="url(#g)" opacity="0.25" />
      <rect x="12" y="20" width="40" height="28" rx="10" fill="#0b0f16" stroke="url(#g)" strokeWidth="1.5" />
      <circle cx="24" cy="34" r="4" fill="#22d3ee" />
      <circle cx="40" cy="34" r="4" fill="#a78bfa" />
      <rect x="28" y="42" width="8" height="2.5" rx="1.25" fill="#94a3b8" />
      <rect x="30" y="12" width="4" height="8" rx="2" fill="url(#g)" />
    </svg>
  );
}
