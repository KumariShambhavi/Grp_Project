export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-center text-sm text-white/60">
        <p>
          © {new Date().getFullYear()} Automation Hub. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
