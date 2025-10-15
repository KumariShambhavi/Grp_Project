import { useMemo } from "react";

interface WaveLogoProps {
  count?: number;
}

const LOGO_SRC =
  "https://cdn.builder.io/api/v1/image/assets%2Ff0a36d35e85e4cb7a697c04d32364d0b%2F7d320e593f9f422fbae34da5c7592606?format=webp&width=96";

export default function WaveLogo({ count = 18 }: WaveLogoProps) {
  const items = useMemo(() => Array.from({ length: count }), [count]);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-40 -right-40 top-10 flex h-32 md:h-40 items-center gap-8 animate-drift">
        {items.map((_, i) => (
          <Logo key={i} delay={i * 120} />
        ))}
      </div>
      <div className="absolute -left-40 -right-40 bottom-10 flex h-32 md:h-40 items-center gap-8 animate-drift-slow">
        {items.map((_, i) => (
          <Logo key={i} delay={i * 140} variant="violet" />
        ))}
      </div>
    </div>
  );
}

function Logo({ delay = 0, variant = "cyan" as "cyan" | "violet" }) {
  const glow =
    variant === "cyan"
      ? "drop-shadow-[0_0_18px_rgba(34,211,238,0.75)]"
      : "drop-shadow-[0_0_18px_rgba(196,181,253,0.75)]";
  return (
    <div className="select-none" style={{ animationDelay: `${delay}ms` }}>
      <span className={`inline-flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-xl border border-white/15 bg-white/5 backdrop-blur-md ${glow}`}>
        <img
          src={LOGO_SRC}
          alt="Automation Hub logo"
          className="h-8 w-8 md:h-9 md:w-9 object-contain animate-wave"
          style={{ animationDelay: `${delay}ms` }}
        />
      </span>
    </div>
  );
}
