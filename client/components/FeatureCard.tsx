import { cn } from "@/lib/utils";

export interface FeatureCardProps {
  title: string;
  items: string[];
  accent?: "cyan" | "violet" | "fuchsia" | "lime";
  imageSrc?: string;
  imageAlt?: string;
}

export default function FeatureCard({ title, items, accent = "cyan", imageSrc, imageAlt }: FeatureCardProps) {
  const accentColor =
    accent === "cyan"
      ? "from-cyan-400/30 via-cyan-500/10 to-transparent"
      : accent === "violet"
      ? "from-violet-400/30 via-violet-500/10 to-transparent"
      : accent === "fuchsia"
      ? "from-fuchsia-400/30 via-fuchsia-500/10 to-transparent"
      : "from-lime-400/30 via-lime-500/10 to-transparent";

  return (
    <div className={cn(
      "group relative rounded-2xl border border-white/10 bg-white/5 p-0 overflow-hidden backdrop-blur-xl",
      "shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-transform will-change-transform",
      "[transform:perspective(1000px)_rotateX(0deg)_rotateY(0deg)] hover:[transform:perspective(1000px)_rotateX(2deg)_rotateY(-3deg)]"
    )}>
      <div className={cn("pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b opacity-60 blur-md", accentColor)} />
      {imageSrc && (
        <div className="relative h-32 sm:h-36 md:h-40 w-full overflow-hidden">
          <img src={imageSrc} alt={imageAlt || title} className="h-full w-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>
      )}
      <div className="relative z-10 p-6">
        <h3 className="text-lg font-semibold text-white drop-shadow">{title}</h3>
        <ul className="mt-4 space-y-2 text-sm text-white/80">
          {items.map((it) => (
            <li key={it} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-white/70" />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
