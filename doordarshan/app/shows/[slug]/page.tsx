import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { shows, malgudiEpisodes, malgudiCast } from "@/lib/data";

interface Params {
  params: { slug: string };
}

export default function ShowDetailPage({ params }: Params) {
  const show = shows.find((s) => s.slug === params.slug) ?? shows[0];
  const relatedShows = shows.filter((s) => s.slug !== show.slug).slice(0, 5);

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-dd-cream font-display text-[#0d121c] overflow-x-hidden dd-geometric-bg">
      <Navbar variant="cream" />

      <main className="flex-1 flex flex-col">
        {/* Hero Banner */}
        <div className="relative w-full h-[65vh] min-h-[550px] flex items-end justify-start overflow-hidden border-b-8 border-dd-maroon">
          <div className="absolute inset-0 w-full h-full bg-cover bg-center grayscale-[0.2] contrast-[1.1] brightness-[0.9]" style={{ backgroundImage: `url('${show.coverImage}')` }}>
            <div className="absolute inset-0 vhs-overlay" />
            <div className="absolute inset-0 vhs-bleed" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
          </div>

          <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 md:px-10 pb-16 flex flex-col items-start gap-8">
            <div className="flex flex-col gap-4">
              <span className="inline-flex items-center px-3 py-1 bg-dd-gold text-dd-blue font-black text-[10px] tracking-[0.2em] uppercase border-b-2 border-black/30">
                Heritage Broadcast
              </span>
              <div className="relative">
                <h1 className="text-white text-5xl md:text-8xl font-black leading-none tracking-tighter uppercase crt-text italic">
                  {show.title}
                </h1>
                <div className="absolute -top-4 -right-8 text-dd-gold font-mono text-xs opacity-50 select-none hidden lg:block">SP 0:00:12</div>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-dd-gold font-mono text-xs md:text-sm">
                <span className="bg-dd-blue/80 px-2 py-0.5 border border-dd-gold/30">{show.genre?.toUpperCase()}</span>
                <span className="bg-dd-blue/80 px-2 py-0.5 border border-dd-gold/30">{show.year}</span>
                {show.seasons && <span className="bg-dd-blue/80 px-2 py-0.5 border border-dd-gold/30">{show.seasons} SEASONS</span>}
                {show.rating && <span className="bg-dd-blue/80 px-2 py-0.5 border border-dd-gold/30">{show.rating}</span>}
              </div>
              <p className="text-dd-cream/90 max-w-2xl text-base md:text-lg leading-relaxed font-medium drop-shadow-md">
                {show.description}
              </p>
            </div>
            <div className="flex flex-wrap gap-6">
              <button className="retro-button-raised flex items-center justify-center gap-3 min-w-[180px] h-14 px-8 text-white text-base font-black uppercase tracking-widest transition-all">
                <span className="material-symbols-outlined" style={{ fontSize: 24 }}>play_arrow</span>
                Start Broadcast
              </button>
              <button className="retro-button-secondary flex items-center justify-center gap-3 min-w-[180px] h-14 px-8 text-dd-gold text-base font-black uppercase tracking-widest transition-all">
                <span className="material-symbols-outlined" style={{ fontSize: 24 }}>bookmark</span>
                Archive Show
              </button>
            </div>
          </div>

          <div className="absolute top-10 right-10 text-white font-mono text-xl opacity-40 hidden lg:block select-none">
            PLAY ▶<br />00:42:15
          </div>
        </div>

        {/* Content Area */}
        <div className="w-full dd-ident-pattern">
          <div className="max-w-[1200px] mx-auto px-4 md:px-10">
            {/* Sticky Tabs */}
            <div className="sticky top-[68px] z-30 bg-dd-cream/95 backdrop-blur py-4">
              <div className="flex border-b-4 border-dd-blue/10 gap-2 overflow-x-auto hide-scrollbar">
                {["EPISODES", "DESCRIPTION", "CAST & CREW"].map((tab, idx) => (
                  <button
                    key={tab}
                    className={`flex items-center justify-center px-6 py-3 border-t-2 border-l-2 border-r-2 font-black text-xs tracking-widest uppercase ${
                      idx === 0
                        ? "bg-dd-maroon text-dd-cream border-white/20 border-b-dd-maroon"
                        : "bg-dd-gold/20 text-dd-blue/60 hover:bg-dd-gold/30 border-white/20"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Episodes + Sidebar */}
            <div className="py-12 flex flex-col lg:flex-row gap-12">
              {/* Episodes List */}
              <div className="flex-1 flex flex-col gap-8">
                <div className="flex items-center justify-between border-l-4 border-dd-maroon pl-4">
                  <h3 className="text-2xl font-black text-dd-blue uppercase tracking-tight">SEASON 01 — THE MISSION SCHOOL</h3>
                  <div className="flex items-center gap-3 font-mono text-[10px] text-dd-blue/60">
                    <span>FILTER:</span>
                    <select className="bg-white border-2 border-dd-blue/20 font-bold text-dd-blue p-1 uppercase">
                      <option>E01-E50</option>
                      <option>E51-E100</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  {malgudiEpisodes.map((ep) => (
                    <div key={ep.id} className="group flex flex-col sm:flex-row items-stretch bg-white border-4 border-dd-blue/10 hover:border-dd-gold transition-all cursor-pointer overflow-hidden shadow-sm hover:shadow-xl">
                      <div className="relative shrink-0 w-full sm:w-56 aspect-video overflow-hidden">
                        <div className="absolute inset-0 bg-cover bg-center grayscale-[0.3]" style={{ backgroundImage: `url('${ep.thumbnail}')` }} />
                        <div className="absolute inset-0 bg-dd-blue/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="material-symbols-outlined text-white" style={{ fontSize: 48 }}>play_circle</span>
                        </div>
                        <div className="absolute bottom-0 left-0 bg-dd-gold text-dd-blue text-[10px] font-black px-2 py-1 uppercase tracking-tighter">
                          S0{ep.season} E0{ep.episode}
                        </div>
                      </div>
                      <div className="flex flex-col p-5 gap-2 w-full bg-white">
                        <div className="flex justify-between items-start">
                          <h4 className="text-dd-blue text-lg font-black uppercase tracking-tight group-hover:text-dd-maroon transition-colors">{ep.title}</h4>
                          <span className="material-symbols-outlined text-dd-gold">download</span>
                        </div>
                        <p className="text-dd-blue/70 text-sm leading-relaxed line-clamp-2 italic font-medium">{ep.description}</p>
                        <div className="mt-2 text-[10px] font-mono font-bold text-dd-maroon/60 uppercase">AIR DATE: {ep.airDate}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="retro-button-secondary w-full py-4 text-xs font-black text-dd-gold uppercase tracking-[0.3em]">
                  Load More Archives
                </button>
              </div>

              {/* Sidebar */}
              <div className="w-full lg:w-[340px] flex flex-col gap-10 shrink-0">
                {/* Cast Card */}
                <div className="bg-white border-t-8 border-dd-gold p-6 shadow-lg">
                  <h3 className="text-lg font-black text-dd-blue uppercase tracking-tighter mb-6 border-b-2 border-dd-blue/10 pb-2 italic">Cast &amp; Crew</h3>
                  <div className="flex flex-col gap-6">
                    {malgudiCast.map((member) => (
                      <div key={member.id} className="flex items-center gap-4 group cursor-pointer">
                        <div className="size-14 border-2 border-dd-maroon p-1 bg-dd-cream">
                          <div className="size-full bg-cover bg-center" style={{ backgroundImage: `url('${member.photo}')` }} />
                        </div>
                        <div>
                          <p className="text-sm font-black text-dd-blue uppercase group-hover:text-dd-maroon transition-colors">{member.name}</p>
                          <p className="text-[10px] font-mono font-bold text-dd-gold uppercase tracking-widest">{member.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <a href="#" className="inline-block mt-8 text-xs text-dd-maroon font-black uppercase tracking-widest border-b-2 border-dd-maroon">FULL DIRECTORY</a>
                </div>

                {/* Technical Log */}
                <div className="bg-dd-blue text-dd-cream p-6 border-t-8 border-dd-maroon shadow-lg">
                  <h3 className="text-xs font-black text-dd-gold uppercase tracking-widest mb-4 border-b border-dd-cream/10 pb-2 italic">TECHNICAL LOG</h3>
                  <div className="flex flex-col gap-4 font-mono text-[11px]">
                    {[
                      { label: "LANGUAGE", value: show.language ?? "HINDI / ENG" },
                      { label: "ENCODING", value: "MONO / VHS" },
                      { label: "EST. YEAR", value: String(show.year) },
                      { label: "ARCHIVE ID", value: show.archiveId ?? "DD-ARCHIVE" },
                    ].map((item) => (
                      <div key={item.label} className={`flex justify-between items-center ${item.label === "ARCHIVE ID" ? "pt-2 border-t border-dd-cream/10" : ""}`}>
                        <span className="text-dd-cream/50">{item.label}</span>
                        <span className="text-dd-gold font-bold">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* People Also Viewed */}
            <div className="py-16 border-t-4 border-dd-blue/10">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-3xl font-black text-dd-blue uppercase italic tracking-tighter border-l-8 border-dd-gold pl-4">PEOPLE ALSO VIEWED</h3>
                <div className="flex gap-4">
                  <button className="size-10 bg-white border-2 border-dd-blue/10 flex items-center justify-center hover:bg-dd-gold hover:text-white transition-all shadow-[2px_2px_0px_rgba(0,0,0,0.1)]">
                    <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_back</span>
                  </button>
                  <button className="size-10 bg-white border-2 border-dd-blue/10 flex items-center justify-center hover:bg-dd-gold hover:text-white transition-all shadow-[2px_2px_0px_rgba(0,0,0,0.1)]">
                    <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
                {relatedShows.map((related) => (
                  <Link key={related.id} href={`/shows/${related.slug}`} className="group relative cursor-pointer flex flex-col gap-4">
                    <div className="aspect-[2/3] w-full border-4 border-white shadow-xl overflow-hidden bg-dd-blue relative group-hover:border-dd-gold transition-colors">
                      <div className="absolute inset-0 bg-cover bg-center grayscale-[0.2] group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: `url('${related.coverImage}')` }}>
                        <div className="absolute inset-0 bg-gradient-to-t from-dd-blue/90 via-transparent to-transparent opacity-80" />
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <h4 className="font-black text-dd-blue text-base uppercase tracking-tight group-hover:text-dd-maroon transition-colors">{related.title}</h4>
                      <p className="text-[10px] font-mono font-bold text-dd-blue/50 uppercase">{related.genre} • {related.year}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer variant="dd" />
    </div>
  );
}

export function generateStaticParams() {
  return shows.map((show) => ({ slug: show.slug }));
}
