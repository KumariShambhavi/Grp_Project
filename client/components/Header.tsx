import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all",
        scrolled ? "backdrop-blur-xl bg-black/30 border-b border-white/10" : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-md overflow-hidden">
            <span className="absolute inset-0 rounded-md bg-[radial-gradient(closest-side,theme(colors.cyan.400),transparent)] blur-md opacity-70" />
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Ff0a36d35e85e4cb7a697c04d32364d0b%2F7d320e593f9f422fbae34da5c7592606?format=webp&width=128"
              alt="Automation Hub logo"
              className="relative h-6 w-6 object-contain drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"
            />
          </span>
          <span className="font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-violet-400 drop-shadow-[0_0_24px_rgba(168,85,247,0.5)] uppercase">
            Automation Hub
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white shadow-[0_0_20px_rgba(59,130,246,0.3)] backdrop-blur-md hover:bg-white/15 transition"
        >
          Get in touch
        </a>
      </div>
    </header>
  );
}
