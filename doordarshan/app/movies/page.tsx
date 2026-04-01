import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { goldenEraShows, classicReels } from "@/lib/data";

const tagColors: Record<string, string> = {
  "#MUSIC": "bg-retro-yellow text-sepia-dark",
  "#SUPERHERO": "bg-retro-teal text-white",
  "#COMEDY": "bg-retro-orange text-white",
  "#MYSTERY": "bg-sepia-dark text-white",
  "#MYTHOLOGY": "bg-retro-orange text-white",
  "#DRAMA": "bg-gray-700 text-white",
};

export default function MoviesPage() {
  return (
    <div className="bg-sepia-light text-sepia-dark font-display min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Background pattern */}
      <div className="fixed inset-0 bg-80s-pattern pointer-events-none z-0" />

      <Navbar variant="sepia" />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-40 py-5 z-10 relative">

        {/* Hero Feature */}
        <div className="relative mb-12 group p-2 bg-sepia-dark rounded-lg shadow-vhs">
          <div className="absolute top-0 left-0 w-full h-full border-4 border-sepia-dark rounded-lg pointer-events-none z-30" />
          <div className="rounded-sm overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-t from-sepia-dark/90 via-sepia-dark/20 to-transparent z-10 pointer-events-none" />
            <div className="scanline z-20" />
            <div
              className="flex min-h-[520px] flex-col gap-6 bg-cover bg-center bg-no-repeat items-start justify-end px-6 pb-12 sm:px-10 sm:pb-16 sepia-[0.4] contrast-125"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCdFrClohpL3SDXy0VmyT_ql3Qxn6CzIyIaYfFaH9zhvqWBqO6-HF_wTRQNJU0q966mXEXfvtV6uxwS6h-duwIHqu_ZncYCmnXm7_qxGy2L_vaWrTbAfbdsCnX54rj250NIhbs-mUzNDSkCy-k0LPNnnkEWFb16mjCxVwnr2oRQprqrfpv2jprkh7Kl9N6-Ep6gpA3fVip3QcGUqnrZgLZfcF6U32-f3IOm-HDphru3QslRCxMxNBX0cagMBrhe5FRwrEXTTXstdSk')" }}
            >
              <div className="flex flex-col gap-4 text-left max-w-2xl z-20 bg-sepia-dark/60 p-6 backdrop-blur-sm border-l-4 border-retro-orange">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-retro-orange text-white text-base font-terminal px-3 py-1 uppercase tracking-widest border border-white/20">Featured Broadcast</span>
                  <span className="bg-black/40 text-white text-base font-terminal px-3 py-1 uppercase tracking-widest border border-white/20">EST. 1986</span>
                </div>
                <h1 className="text-retro-yellow text-4xl sm:text-6xl font-terminal font-bold leading-none tracking-tight uppercase">Malgudi Days</h1>
                <h2 className="text-gray-100 text-lg font-typewriter leading-relaxed max-w-xl">
                  &gt; LOAD &quot;SWAMI_AND_FRIENDS&quot;<br />
                  &gt; RUN<br /><br />
                  Step back into the simple joys of R.K. Narayan&apos;s world. Digitally remastered from the original magnetic tapes.
                </h2>
                <div className="flex gap-4 mt-4">
                  <Link href="/shows/malgudi-days" className="flex items-center justify-center gap-2 h-12 px-6 bg-retro-orange hover:bg-orange-600 text-white text-lg font-terminal font-bold uppercase tracking-wider transition-all shadow-retro border-2 border-white/20">
                    <span className="material-symbols-outlined" style={{ fontSize: 22 }}>play_circle</span>
                    Insert Tape
                  </Link>
                  <button className="flex items-center justify-center gap-2 h-12 px-6 bg-sepia-dark/80 hover:bg-sepia-dark text-white border-2 border-white/30 text-lg font-terminal font-bold uppercase tracking-wider transition-all">
                    <span className="material-symbols-outlined" style={{ fontSize: 22 }}>playlist_add</span>
                    Queue
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decade Selector */}
        <div className="sticky top-[80px] z-40 py-6 -mx-4 sm:-mx-6 lg:-mx-40 px-4 sm:px-6 lg:px-40 bg-sepia-light/95 backdrop-blur-xl border-y-4 border-double border-sepia-dark/20 mb-12 shadow-md">
          <div className="max-w-[1000px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3 text-sepia-dark border-2 border-sepia-dark/50 px-4 py-2 bg-sepia-base rotate-[-1deg]">
              <span className="material-symbols-outlined" style={{ fontSize: 28 }}>settings_backup_restore</span>
              <div className="flex flex-col">
                <span className="text-xs font-terminal uppercase tracking-widest">System Mode</span>
                <span className="text-xl font-terminal font-bold uppercase tracking-widest leading-none">Time Machine</span>
              </div>
            </div>
            <div className="flex p-2 bg-sepia-dark gap-2 overflow-x-auto max-w-full border-2 border-sepia-dark shadow-inner">
              {[
                { label: "1970s", active: false },
                { label: "1980s", active: true },
                { label: "1990s", active: false },
                { label: "2000s", active: false },
              ].map((d) => (
                <button
                  key={d.label}
                  className={`flex flex-col items-center justify-center py-2 px-4 border border-white/10 font-terminal text-xl uppercase min-w-[90px] transition-all ${
                    d.active ? "bg-retro-orange text-white border-retro-orange" : "bg-sepia-dark text-sepia-light/60 hover:text-white"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* The Golden Era */}
        <div className="flex flex-col gap-6 mb-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b-2 border-sepia-dark/20 pb-4">
            <div className="relative pl-6">
              <div className="absolute left-0 top-1 bottom-1 w-2 bg-gradient-to-b from-retro-orange via-retro-yellow to-retro-teal" />
              <h2 className="text-sepia-dark text-4xl font-terminal font-bold uppercase leading-none tracking-tight mb-2">The Golden Era</h2>
              <p className="text-sepia-dark/70 font-typewriter text-sm bg-white/50 inline-block px-1">:: TELEVISION THAT DEFINED A GENERATION ::</p>
            </div>
            <div className="flex gap-3 flex-wrap font-terminal uppercase">
              {["All", "Drama", "Comedy", "Mythology", "Music"].map((cat, idx) => (
                <button key={cat} className={`flex items-center gap-2 px-4 py-1 border-2 border-sepia-dark text-lg transition-transform active:scale-95 shadow-sm ${idx === 0 ? "bg-sepia-dark text-white" : "bg-sepia-light text-sepia-dark hover:bg-sepia-base"}`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-2">
            {goldenEraShows.map((show, idx) => {
              const rotations = ["-rotate-[0.5deg]", "rotate-[0.5deg]", "-rotate-[0.2deg]", "rotate-[0.2deg]", "rotate-[0.5deg]", "-rotate-[0.3deg]"];
              return (
                <Link key={show.id} href={`/shows/${show.slug}`} className="group cursor-pointer flex flex-col vhs-hover transform hover:-translate-y-2 transition-transform duration-300">
                  <div className="relative bg-[#1a1a1a] p-3 rounded-sm shadow-vhs border border-gray-800">
                    <div className="h-6 bg-white mb-2 mx-1 flex items-center justify-between px-2 overflow-hidden">
                      <div className="h-[2px] w-full bg-retro-orange/20" />
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden border-2 border-gray-700 bg-black">
                      <div className="absolute inset-0 bg-retro-orange/20 mix-blend-overlay z-10 pointer-events-none" />
                      <div className="scanline z-20" />
                      <div
                        className="vhs-image absolute inset-0 bg-cover bg-center transition-all duration-500 sepia-[0.6] contrast-110"
                        style={{ backgroundImage: `url('${show.coverImage}')` }}
                      />
                      {show.tag && (
                        <div className={`absolute bottom-4 right-[-5px] z-30 text-xs font-typewriter font-bold px-3 py-1 shadow-md rotate-[-2deg] border border-sepia-dark/20 ${tagColors[show.tag] ?? "bg-gray-700 text-white"}`}>
                          {show.tag}
                        </div>
                      )}
                    </div>
                    <div className={`mt-3 bg-white p-2 ${rotations[idx] ?? ""}`}>
                      <h3 className="text-2xl font-terminal font-bold text-black uppercase tracking-tight truncate border-b-2 border-black/10">{show.title}</h3>
                      <div className="flex justify-between items-center mt-1">
                        <span className="font-typewriter text-xs text-red-700 font-bold">REC ● {show.year}</span>
                        <span className="font-terminal text-sm text-gray-500">T-120</span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Classic Reels Film Strip */}
        <div className="mt-20 mb-12 relative">
          <div className="flex items-center justify-between mb-8 px-2 border-b-4 border-double border-sepia-dark/30 pb-2">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-retro-orange" style={{ fontSize: 28 }}>movie_filter</span>
              <h2 className="text-sepia-dark text-3xl font-terminal font-bold uppercase tracking-wide">Classic Reels</h2>
            </div>
            <a href="#" className="text-retro-orange text-lg font-terminal uppercase hover:underline hover:text-orange-700">[ View All Reels ]</a>
          </div>

          <div className="relative bg-black py-8 -mx-4 sm:-mx-6 lg:-mx-40 overflow-hidden shadow-2xl">
            {/* Film strip perforations */}
            <div className="absolute top-2 left-0 right-0 h-6 opacity-80" style={{ backgroundImage: "radial-gradient(#fff 20%, transparent 25%)", backgroundSize: "30px 30px", backgroundRepeat: "repeat-x" }} />
            <div className="flex gap-0 overflow-x-auto pb-2 pt-2 hide-scrollbar snap-x px-4 sm:px-6 lg:px-40">
              {classicReels.map((reel) => (
                <div key={reel.id} className="min-w-[320px] snap-center px-4 border-l-4 border-r-4 border-gray-900 bg-black relative">
                  <div className="relative overflow-hidden aspect-video group cursor-pointer border-2 border-gray-800">
                    <div className="scanline z-20" />
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-70 group-hover:opacity-100 transition-opacity sepia-[0.3]"
                      style={{ backgroundImage: `url('${reel.thumbnail}')` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="size-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform border border-white/30">
                        <span className="material-symbols-outlined text-white" style={{ fontSize: 36 }}>play_arrow</span>
                      </div>
                    </div>
                    {reel.isRecording && (
                      <div className="absolute top-2 right-2 bg-red-600 px-2 py-0.5 text-white text-[10px] font-bold font-terminal uppercase animate-pulse">REC</div>
                    )}
                    <div className="absolute bottom-0 inset-x-0 bg-black/80 p-3 border-t border-gray-700">
                      <p className="text-retro-yellow font-terminal font-bold text-xl uppercase tracking-widest">{reel.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute bottom-2 left-0 right-0 h-6 opacity-80" style={{ backgroundImage: "radial-gradient(#fff 20%, transparent 25%)", backgroundSize: "30px 30px", backgroundRepeat: "repeat-x" }} />
          </div>
        </div>
      </main>

      <Footer variant="sepia" />
    </div>
  );
}
