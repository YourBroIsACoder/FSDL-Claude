import Link from "next/link";

interface FooterProps {
  variant?: "dark" | "sepia" | "dd";
}

export default function Footer({ variant = "dark" }: FooterProps) {
  if (variant === "sepia") {
    return (
      <footer className="border-t-4 border-double border-sepia-dark/30 bg-sepia-base py-12 px-4 sm:px-10 z-10 relative">
        <div className="max-w-[1000px] mx-auto flex flex-col md:flex-row justify-between gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-sepia-dark">
              <span className="material-symbols-outlined text-retro-orange" style={{ fontSize: 28 }}>live_tv</span>
              <span className="font-terminal text-2xl tracking-widest uppercase font-bold">DD Archives</span>
            </div>
            <p className="font-typewriter text-sm text-sepia-dark/80 max-w-xs leading-relaxed">
              // PRESERVING CULTURAL HERITAGE<br />
              // INIT SEQUENCE: NOSTALGIA<br />
              // STATUS: ONLINE
            </p>
          </div>
          <div className="flex gap-12 flex-wrap font-terminal uppercase tracking-wide">
            <div className="flex flex-col gap-3">
              <h4 className="font-bold text-sepia-dark border-b border-sepia-dark/20 pb-1">Explore</h4>
              <Link href="/shows/malgudi-days" className="text-lg text-sepia-dark/70 hover:text-retro-orange">Shows</Link>
              <Link href="/movies" className="text-lg text-sepia-dark/70 hover:text-retro-orange">Movies</Link>
              <Link href="/" className="text-lg text-sepia-dark/70 hover:text-retro-orange">News</Link>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="font-bold text-sepia-dark border-b border-sepia-dark/20 pb-1">Community</h4>
              <a href="#" className="text-lg text-sepia-dark/70 hover:text-retro-orange">Blog</a>
              <a href="#" className="text-lg text-sepia-dark/70 hover:text-retro-orange">Merch</a>
              <a href="#" className="text-lg text-sepia-dark/70 hover:text-retro-orange">Events</a>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="font-bold text-sepia-dark border-b border-sepia-dark/20 pb-1">Legal</h4>
              <a href="#" className="text-lg text-sepia-dark/70 hover:text-retro-orange">Privacy</a>
              <a href="#" className="text-lg text-sepia-dark/70 hover:text-retro-orange">Terms</a>
            </div>
          </div>
        </div>
        <div className="max-w-[1000px] mx-auto mt-12 pt-8 border-t border-sepia-dark/10 text-center font-typewriter text-xs text-sepia-dark/50">
          © 2024 DOORDARSHAN ARCHIVES. DESIGNED FOR NOSTALGIA. <br /> SYSTEM READY.
        </div>
      </footer>
    );
  }

  if (variant === "dd") {
    return (
      <footer className="bg-dd-blue text-dd-gold py-12 px-10 border-t-4 border-dd-gold">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <h2 className="text-3xl font-black italic tracking-tighter uppercase">Doordarshan</h2>
            <p className="text-[10px] font-mono uppercase tracking-[0.4em] text-dd-cream/40">Serving the nation since 1959</p>
          </div>
          <div className="flex gap-8 font-black text-xs uppercase tracking-widest text-dd-cream/80">
            <a href="#" className="hover:text-dd-gold transition-colors">Archives</a>
            <a href="#" className="hover:text-dd-gold transition-colors">Guidelines</a>
            <a href="#" className="hover:text-dd-gold transition-colors">Sitemap</a>
            <Link href="/about" className="hover:text-dd-gold transition-colors">Connect</Link>
          </div>
          <div className="text-[10px] font-mono text-dd-cream/30">
            © 1986-2024 PRASAR BHARATI ARCHIVES
          </div>
        </div>
      </footer>
    );
  }

  // default dark
  return (
    <footer className="bg-retro-navy border-t-8 border-retro-gold text-gray-300">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-2 pr-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="size-10 bg-retro-paper flex items-center justify-center text-retro-navy border-2 border-retro-gray">
                <span className="material-symbols-outlined" style={{ fontSize: 22 }}>visibility</span>
              </div>
              <span className="text-2xl font-black text-white uppercase font-serif tracking-widest">Doordarshan</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm font-medium">
              India&apos;s Public Service Broadcaster. Connecting billions through information, education, and entertainment since 1959.
            </p>
            <div className="flex gap-4">
              {["FB", "TW", "IG", "YT"].map((s) => (
                <a key={s} href="#" className="size-10 bg-retro-blue border border-white/20 flex items-center justify-center text-white hover:bg-retro-maroon transition-all btn-retro">
                  <span className="font-bold text-xs font-mono">{s}</span>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-retro-gold mb-4 uppercase tracking-wider font-serif border-b border-gray-700 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><Link href="/about" className="hover:text-retro-gold transition-colors hover:translate-x-1 inline-block">» About Us</Link></li>
              <li><a href="#" className="hover:text-retro-gold transition-colors hover:translate-x-1 inline-block">» Prasar Bharati</a></li>
              <li><a href="#" className="hover:text-retro-gold transition-colors hover:translate-x-1 inline-block">» Govt. of India</a></li>
              <li><a href="#" className="hover:text-retro-gold transition-colors hover:translate-x-1 inline-block">» Citizen Charter</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-retro-gold mb-4 uppercase tracking-wider font-serif border-b border-gray-700 pb-2 inline-block">Categories</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><Link href="/live" className="hover:text-retro-gold transition-colors hover:translate-x-1 inline-block">» Live TV</Link></li>
              <li><a href="#" className="hover:text-retro-gold transition-colors hover:translate-x-1 inline-block">» News</a></li>
              <li><a href="#" className="hover:text-retro-gold transition-colors hover:translate-x-1 inline-block">» Sports</a></li>
              <li><a href="#" className="hover:text-retro-gold transition-colors hover:translate-x-1 inline-block">» Kisan</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-retro-gold mb-4 uppercase tracking-wider font-serif border-b border-gray-700 pb-2 inline-block">Support</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><a href="#" className="hover:text-retro-gold transition-colors hover:translate-x-1 inline-block">» Help Center</a></li>
              <li><Link href="/about" className="hover:text-retro-gold transition-colors hover:translate-x-1 inline-block">» Contact Us</Link></li>
              <li><a href="#" className="hover:text-retro-gold transition-colors hover:translate-x-1 inline-block">» Feedback</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono uppercase tracking-wider">
          <p>© 2024 Prasar Bharati. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white hover:underline">Privacy Policy</a>
            <a href="#" className="hover:text-white hover:underline">Terms of Service</a>
            <a href="#" className="hover:text-white hover:underline">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
