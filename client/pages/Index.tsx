import WaveLogo from "@/components/WaveLogo";
import FeatureCard from "@/components/FeatureCard";
import { toast } from "sonner";
import { useState } from "react";

export default function Index() {
  // Contact form state/validation
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      toast.error("Please fill all fields with a valid email.");
      return;
    }
    toast.success("Thanks! We'll get back to you shortly.");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div id="home" className="relative">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(0,0,0,0.6),transparent)]" />
          <div className="absolute inset-0 opacity-40 mix-blend-screen" style={{backgroundImage:"url('data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'1200\\' height=\\'800\\' viewBox=\\'0 0 1200 800\\'><defs><linearGradient id=\\'g\\' x1=\\'0\\' y1=\\'0\\' x2=\\'1\\' y2=\\'1\\'><stop offset=\\'0\\' stop-color=\\'%23a78bfa\\'/><stop offset=\\'1\\' stop-color=\\'%233bd5f5\\'/></linearGradient></defs><g opacity=\\'0.3\\'><circle cx=\\'150\\' cy=\\'120\\' r=\\'80\\' fill=\\'url(%23g)\\'/><circle cx=\\'1050\\' cy=\\'180\\' r=\\'120\\' fill=\\'url(%23g)\\'/><circle cx=\\'300\\' cy=\\'650\\' r=\\'140\\' fill=\\'url(%23g)\\'/><circle cx=\\'900\\' cy=\\'650\\' r=\\'100\\' fill=\\'url(%23g)\\'/></g></svg>')", backgroundSize:"cover"}} />
          <WaveLogo />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-24 md:pt-28 md:pb-32">
          <div className="text-center">
            <div className="mx-auto relative h-32 w-32 sm:h-40 sm:w-40 md:h-48 md:w-48 animate-float">
              <div className="absolute -inset-3 rounded-2xl bg-[conic-gradient(from_0deg_at_50%_50%,rgba(34,211,238,0.25),rgba(236,72,153,0.25),rgba(139,92,246,0.25),transparent)] blur-2xl" />
              <div className="absolute inset-0 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-xl shadow-[0_0_80px_rgba(168,85,247,0.35)]" />
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Ff0a36d35e85e4cb7a697c04d32364d0b%2F7d320e593f9f422fbae34da5c7592606?format=webp&width=256"
                alt="Automation Hub logo"
                className="relative z-10 h-full w-full object-contain p-4"
              />
            </div>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-violet-400 drop-shadow-[0_0_28px_rgba(168,85,247,0.35)] uppercase">
                Automation Hub
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-balance text-base sm:text-lg text-white/80">
              Your all‑in‑one automation suite for productivity, web research, communication, media processing, and data analysis—built with a premium neon aesthetic and smooth 3D interactions.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#services" className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md shadow-[0_0_24px_rgba(59,130,246,0.35)] hover:bg-white/15">
                Explore Services
              </a>
              <a href="#about" className="inline-flex items-center rounded-full border border-white/10 bg-transparent px-6 py-3 text-sm font-semibold text-white/80 hover:text-white">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="relative scroll-mt-24 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Services</h2>
          <p className="mt-2 text-white/70">Organized by capability for clarity.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            title="Productivity tools"
            items={["To‑do‑list", "Remainder notifications", "Expense tracker"]}
            accent="cyan"
            imageSrc="https://images.pexels.com/photos/5077048/pexels-photo-5077048.jpeg"
            imageAlt="Productivity workspace with laptop"
          />
          <FeatureCard
            title="Web automation"
            items={[
              "Automated Google search",
              "Currency converter",
              "Weather forecast fetcher",
              "Web scraper for articles",
            ]}
            accent="violet"
            imageSrc="https://images.pexels.com/photos/158826/structure-light-led-movement-158826.jpeg"
            imageAlt="Neon automation backdrop"
          />
          <FeatureCard
            title="Communication"
            items={["Auto Email"]}
            accent="fuchsia"
            imageSrc="https://images.pexels.com/photos/5605061/pexels-photo-5605061.jpeg"
            imageAlt="Neon email icon"
          />
          <FeatureCard
            title="Media Automation"
            items={[
              "Text‑to‑speech reader",
              "Audio to track transcription",
              "Screen recording / screenshot automation",
            ]}
            accent="lime"
            imageSrc="https://images.pexels.com/photos/6920050/pexels-photo-6920050.jpeg"
            imageAlt="Studio microphone for media automation"
          />
          <FeatureCard
            title="Data processing"
            items={["CSV to Excel converter", "Plot graphs from CSV"]}
            accent="cyan"
            imageSrc="https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg"
            imageAlt="Data analytics graphs"
          />
          <FeatureCard
            title="Autobot"
            items={["Smart assistant for the Automation Hub"]}
            accent="violet"
            imageSrc="https://images.pexels.com/photos/18069697/pexels-photo-18069697.png"
            imageAlt="AI assistant abstract"
          />
        </div>
      </section>

      <section id="about" className="relative scroll-mt-24 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1">
            <h3 className="text-2xl md:text-3xl font-bold">About Automation Hub</h3>
            <p className="mt-4 text-white/80">
              Automation Hub is a unified platform designed to remove busywork. From planning your day and tracking expenses, to running smart web searches, sending emails, processing media, and visualizing data—everything is organized, fast, and delightful.
            </p>
            <p className="mt-3 text-white/80">
              Built for teams and students, our features are grouped so you can locate the right tool instantly. A consistent neon design and subtle 3D motion keep the interface engaging without distraction.
            </p>
            <ul className="mt-6 space-y-3 text-white/80">
              <li className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-cyan-300"/> Productivity: To‑do list, reminders, and expense tracking to stay on top of tasks and budgets.</li>
              <li className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-fuchsia-300"/> Web Automation: Automated Google search, currency conversion, weather fetcher, and article scraping.</li>
              <li className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-violet-300"/> Communication & Media: Auto‑Email, text‑to‑speech, audio transcription, and screen capture automation.</li>
              <li className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-lime-300"/> Data: Convert CSV⇄Excel and instantly plot graphs from your data.</li>
              <li className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-cyan-300"/> Autobot: A smart assistant that ties it all together—ask in natural language and get things done.</li>
            </ul>
          </div>
          <div className="order-1 md:order-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative col-span-2 rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_0_40px_rgba(34,211,238,0.25)]">
                <img src="https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg" alt="Futuristic data analytics" className="h-44 sm:h-56 w-full object-cover opacity-90"/>
              </div>
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
                <img src="https://images.pexels.com/photos/5605061/pexels-photo-5605061.jpeg" alt="Email automation" className="h-40 w-full object-cover opacity-90"/>
              </div>
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
                <img src="https://images.pexels.com/photos/28374509/pexels-photo-28374509.jpeg" alt="AI assistant device" className="h-40 w-full object-cover opacity-90"/>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="relative scroll-mt-24 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-8">
          <h3 className="text-2xl md:text-3xl font-bold">Contact us</h3>
          <p className="mt-2 text-white/70">We'd love to hear from you.</p>
        </div>
        <form onSubmit={onSubmit} className="relative rounded-3xl border border-white/15 bg-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-[0_0_60px_rgba(34,211,238,0.25)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-white/80">Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/20 bg-black/30 px-3 py-2 text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-cyan-400"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm text-white/80">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/20 bg-black/30 px-3 py-2 text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-fuchsia-400"
                placeholder="you@example.com"
                type="email"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm text-white/80">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="mt-1 w-full rounded-xl border border-white/20 bg-black/30 px-3 py-2 text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-violet-400"
                placeholder="Tell us about your needs"
              />
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button type="submit" className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md shadow-[0_0_24px_rgba(139,92,246,0.35)] hover:bg-white/15">
              Send Message
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
