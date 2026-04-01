"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
  variant?: "dark" | "cream" | "sepia" | "charcoal";
}

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Live TV", href: "/live" },
  { label: "Movies", href: "/movies" },
  { label: "Shows", href: "/shows/malgudi-days" },
  { label: "About", href: "/about" },
];

export default function Navbar({ variant = "dark" }: NavbarProps) {
  const pathname = usePathname();

  if (variant === "dark") {
    return (
      <header className="sticky top-0 z-50 flex items-center justify-between border-b-4 border-retro-maroon bg-retro-navy px-4 lg:px-8 h-20 shadow-lg">
        <div className="flex items-center gap-4 shrink-0">
          <div className="size-12 rounded-full bg-retro-paper border-4 border-retro-maroon flex items-center justify-center text-retro-maroon shadow-md">
            <span className="material-symbols-outlined" style={{ fontSize: 28 }}>visibility</span>
          </div>
          <div className="hidden md:flex flex-col">
            <h1 className="text-2xl font-black tracking-tight text-white uppercase text-shadow-retro font-serif">Doordarshan</h1>
            <span className="text-xs font-bold text-retro-gold tracking-[0.2em] uppercase border-t border-retro-blue/50 pt-0.5 mt-0.5">Satyam Shivam Sundaram</span>
          </div>
        </div>
        <nav className="hidden lg:flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-bold uppercase tracking-wider transition-colors ${
                  isActive
                    ? "bg-retro-blue text-white nav-gloss btn-retro"
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-retro-navy/60" style={{ fontSize: 20 }}>search</span>
            </div>
            <input
              className="block w-full pl-10 pr-3 py-2 border-2 border-gray-400 bg-retro-paper text-retro-navy placeholder-retro-navy/50 focus:outline-none focus:border-retro-maroon text-sm font-bold"
              placeholder="SEARCH ARCHIVES..."
              type="text"
            />
          </div>
          <button className="flex items-center justify-center h-10 px-6 bg-retro-red hover:bg-red-700 text-white text-sm font-bold uppercase tracking-wide btn-retro nav-gloss">
            Login
          </button>
        </div>
      </header>
    );
  }

  if (variant === "cream") {
    return (
      <header className="sticky top-0 z-50 flex items-center justify-between border-b-4 border-dd-gold bg-dd-blue px-4 py-3 lg:px-10 shadow-[0_4px_10px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3 text-dd-gold hover:brightness-110 transition-all cursor-pointer">
            <div className="size-10 bg-dd-maroon border-2 border-dd-gold p-1 flex items-center justify-center">
              <span className="material-symbols-outlined" style={{ fontSize: 28 }}>all_inclusive</span>
            </div>
            <h2 className="text-dd-gold text-2xl font-black leading-tight tracking-tighter uppercase italic">Doordarshan</h2>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-bold uppercase tracking-widest transition-colors ${
                    isActive
                      ? "text-dd-gold border-b-2 border-dd-gold pb-1"
                      : "text-dd-cream/80 hover:text-dd-gold"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center border-2 border-dd-gold/30 bg-dd-blue">
            <span className="material-symbols-outlined text-dd-gold pl-3" style={{ fontSize: 18 }}>search</span>
            <input className="bg-transparent text-dd-cream focus:outline-none border-none placeholder:text-dd-cream/40 text-xs font-mono uppercase px-3 py-2 w-40" placeholder="SEARCH ARCHIVES..." />
          </div>
        </div>
      </header>
    );
  }

  if (variant === "sepia") {
    return (
      <header className="sticky top-0 z-50 flex items-center justify-between border-b-4 border-double border-sepia-dark/30 bg-sepia-light/95 backdrop-blur-md px-4 sm:px-10 py-3 shadow-lg">
        <div className="flex items-center gap-4 sm:gap-8">
          <Link href="/" className="flex items-center gap-4 text-sepia-dark">
            <div className="size-10 flex items-center justify-center text-retro-orange border-2 border-sepia-dark rounded-full bg-sepia-base shadow-retro">
              <span className="material-symbols-outlined" style={{ fontSize: 20 }}>live_tv</span>
            </div>
            <h2 className="text-sepia-dark text-xl sm:text-2xl font-black leading-tight tracking-widest uppercase font-terminal">DD Archives</h2>
          </Link>
          <nav className="hidden md:flex items-center gap-6 lg:gap-9">
            {[{ label: "Home", href: "/" }, { label: "Shows", href: "/shows/malgudi-days" }, { label: "Movies", href: "/movies" }].map((link) => (
              <Link key={link.href} href={link.href} className="text-sepia-dark text-lg font-bold hover:text-retro-orange transition-colors font-terminal uppercase tracking-wide border-b-2 border-transparent hover:border-retro-orange">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center border-2 border-sepia-dark bg-sepia-base">
            <span className="material-symbols-outlined text-sepia-dark pl-3" style={{ fontSize: 20 }}>search</span>
            <input className="bg-transparent text-sepia-dark focus:outline-none border-none placeholder:text-sepia-dark/50 px-3 py-2 text-lg font-terminal uppercase w-40" placeholder="SEARCH ARCHIVES..." />
          </div>
          <button className="flex size-10 items-center justify-center bg-sepia-base border-2 border-sepia-dark hover:bg-retro-orange/20 text-sepia-dark transition-colors shadow-retro">
            <span className="material-symbols-outlined" style={{ fontSize: 20 }}>account_circle</span>
          </button>
        </div>
      </header>
    );
  }

  // charcoal — Live TV
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b-4 border-[#1a1a1a] bg-[#333] px-6 py-3 shadow-lg">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-4 text-retro-beige">
          <div className="flex items-center justify-center bg-[#1a1a1a] p-2 border-2 border-[#555]">
            <span className="material-symbols-outlined text-retro-orange" style={{ fontSize: 28 }}>tv</span>
          </div>
          <h2 className="text-2xl font-black leading-tight tracking-widest uppercase text-white drop-shadow-[2px_2px_0px_#000]">Doordarshan</h2>
        </Link>
        <nav className="hidden lg:flex items-center gap-6 font-digital text-xl">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} className={`uppercase tracking-widest transition-colors ${isActive ? "text-retro-orange" : "text-[#9ca3af] hover:text-retro-orange"}`}>
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-[#1a1a1a] border border-[#555] shadow-inner">
          <span className="material-symbols-outlined text-[#999] pl-3" style={{ fontSize: 18 }}>search</span>
          <input className="bg-transparent text-retro-beige focus:outline-none border-none placeholder:text-[#666] px-3 py-2 font-digital text-lg tracking-wider uppercase w-40" placeholder="SEARCH..." />
        </div>
        <button className="flex items-center justify-center bg-retro-maroon text-retro-beige h-10 px-4 text-sm font-bold uppercase tracking-wider tactile-btn border-t border-l border-[#a33]">
          Sign In
        </button>
      </div>
    </header>
  );
}
