import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { trendingShows, channels, regionalHighlights } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="bg-retro-cream text-retro-navy font-serif overflow-x-hidden flex flex-col min-h-screen retro-grain">
      <Navbar variant="dark" />

      {/* Breaking News Ticker */}
      <div className="bg-black border-y-2 border-gray-700 py-1 relative z-40 overflow-hidden">
        <div className="scanlines absolute inset-0 opacity-30 pointer-events-none z-50" />
        <div className="flex items-center max-w-[1440px] mx-auto px-4 lg:px-8">
          <span className="inline-flex items-center px-3 py-1 bg-retro-red text-white text-base font-digital uppercase tracking-widest mr-4 border border-white/20 animate-pulse">
            Breaking
          </span>
          <div className="overflow-hidden relative w-full font-digital text-xl text-green-400 tracking-widest uppercase">
            <p className="inline-block whitespace-nowrap animate-marquee drop-shadow-[0_0_5px_rgba(74,222,128,0.8)]">
              PM inaugurates new highway project in Varanasi *** Weather update: Heavy rains predicted in Kerala *** ISRO announces next launch date for Chandrayaan-4 *** Sensex up by 400 points as market rallies ***
            </p>
          </div>
        </div>
      </div>

      <main className="flex-grow w-full max-w-[1440px] mx-auto flex flex-col pt-6">

        {/* Hero — CRT Monitor */}
        <section className="p-4 lg:p-8">
          <div className="relative w-full h-[500px] lg:h-[600px] bg-black overflow-hidden shadow-crt border-[12px] border-[#2a2a2a] rounded-[20px]">
            <div className="scanlines absolute inset-0 z-20 pointer-events-none opacity-40" />
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCbv0ZQ3DioZk8GEIJyTGjaFyNJzpxsoGV7sWKWnk69sS1N6Jg11m-i0ZafeedGlJAxZkce7nI37tFsAipMz6ObBehAftckTVfwCLW_awiURHWOifonxry3zoNUFlIfQcx92uMNpXuZJeRBzwNVGdurq2qwMsikq8cl2F435u68VnVsOHC77bGear3NJnhhZq22cskaFHqzhM8X5iOd5tbACjC2cqFzhKlfbqV50dlfCUXEdxXUXoDedv1wb9wHRq7PDOgdoAjtUdk')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-retro-navy/95 via-retro-navy/40 to-transparent z-10" />
            <div className="absolute bottom-0 left-0 w-full p-8 sm:p-12 lg:p-16 flex flex-col items-start gap-4 z-30">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-2 px-4 py-1.5 bg-retro-red border-2 border-white/20 text-white text-sm font-bold uppercase tracking-wider font-digital shadow-[0_0_10px_rgba(255,0,0,0.6)]">
                  <span className="size-2 bg-white rounded-full animate-pulse" /> Live Broadcast
                </span>
                <span className="px-4 py-1.5 bg-retro-blue/80 border-2 border-white/20 text-white text-sm font-bold uppercase tracking-wider font-digital">Mythology</span>
              </div>
              <div className="max-w-4xl">
                <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-retro-paper leading-[0.9] mb-4 tracking-tight drop-shadow-[4px_4px_0_rgba(0,0,0,1)] font-serif uppercase">
                  Mahabharat:<br />
                  <span className="text-retro-gold">The Epic Returns</span>
                </h1>
                <p className="text-retro-gray text-lg sm:text-xl font-medium max-w-2xl leading-relaxed mt-2 bg-black/40 p-2 inline-block">
                  Stream the remastered classic now. Experience the saga of duty, honor, and family.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 mt-4">
                <button className="flex items-center gap-3 h-14 px-8 bg-retro-gold hover:bg-yellow-400 text-retro-navy text-lg font-black uppercase tracking-wide btn-retro transition-transform">
                  <span className="material-symbols-outlined" style={{ fontSize: 24 }}>play_arrow</span>
                  Watch Now
                </button>
                <button className="flex items-center gap-3 h-14 px-8 bg-retro-gray hover:bg-gray-300 text-retro-navy text-lg font-black uppercase tracking-wide btn-retro border-2 border-retro-navy">
                  <span className="material-symbols-outlined" style={{ fontSize: 24 }}>add</span>
                  My List
                </button>
              </div>
            </div>
          </div>
          {/* TV Base */}
          <div className="h-12 bg-[#222] mx-4 sm:mx-10 rounded-b-lg flex items-center justify-between px-8 border-t border-[#333] shadow-xl">
            <div className="flex gap-2">
              <div className="size-3 rounded-full bg-red-600 animate-pulse shadow-[0_0_8px_red]" />
              <div className="w-16 h-1 bg-gray-600 rounded-full" />
            </div>
            <div className="text-[#444] font-bold text-xs uppercase tracking-[0.3em]">Stereo Sound</div>
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => <div key={i} className="w-1 h-3 bg-gray-600" />)}
            </div>
          </div>
        </section>

        {/* Live Channels */}
        <section className="px-4 lg:px-8 py-8">
          <div className="flex items-end justify-between mb-8 border-b-4 border-retro-navy pb-2">
            <h2 className="text-3xl sm:text-4xl font-black text-retro-navy uppercase tracking-tight flex items-center gap-3">
              <span className="size-6 bg-retro-maroon inline-block shadow-retro-sm" />
              Live Channels
            </h2>
            <Link href="/live" className="text-retro-maroon text-base font-bold hover:underline flex items-center gap-1 uppercase tracking-wide bg-retro-paper px-3 py-1 border border-retro-maroon shadow-retro-sm hover:translate-y-0.5 hover:shadow-none transition-all">
              View Guide <span className="material-symbols-outlined" style={{ fontSize: 16 }}>arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {channels.slice(0, 4).map((ch) => (
              <Link key={ch.id} href="/live" className="group relative aspect-[4/3] bg-[#111] border-4 border-gray-400 rounded-lg overflow-hidden cursor-pointer shadow-retro hover:shadow-xl transition-all block">
                <div className="scanlines absolute inset-0 opacity-20 z-10 pointer-events-none" />
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105 grayscale-[0.3] contrast-125"
                  style={{ backgroundImage: `url('${ch.thumbnail}')` }}
                />
                <div className="absolute top-0 left-0 bg-retro-red text-white text-sm font-digital px-2 py-1 z-20 shadow-md">CH {ch.number}</div>
                <div className="absolute bottom-0 inset-x-0 bg-retro-navy/90 p-3 border-t-2 border-retro-gold z-20">
                  <h3 className="text-white font-bold text-lg leading-none font-serif">{ch.name}</h3>
                  <p className="text-retro-gray text-xs font-mono mt-1 uppercase truncate">{ch.currentProgram}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Trending Now */}
        <section className="px-4 lg:px-8 py-8 mx-4 lg:mx-8 bg-retro-paper border-2 border-retro-navy shadow-retro my-6 relative">
          <div className="absolute top-0 left-0 border-t-[20px] border-l-[20px] border-t-retro-maroon border-l-transparent" />
          <div className="absolute top-0 right-0 border-t-[20px] border-r-[20px] border-t-retro-maroon border-r-transparent" />
          <div className="absolute bottom-0 left-0 border-b-[20px] border-l-[20px] border-b-retro-maroon border-l-transparent" />
          <div className="absolute bottom-0 right-0 border-b-[20px] border-r-[20px] border-b-retro-maroon border-r-transparent" />
          <div className="flex items-center justify-between mb-6 px-4 pt-2">
            <h2 className="text-3xl font-black text-retro-navy flex items-center gap-2 uppercase">
              <span className="material-symbols-outlined text-retro-maroon" style={{ fontSize: 28 }}>local_fire_department</span>
              Trending Now
            </h2>
            <div className="flex gap-2">
              <button className="size-10 bg-retro-gray border-2 border-black flex items-center justify-center text-black hover:bg-white btn-retro">
                <span className="material-symbols-outlined font-bold">arrow_back</span>
              </button>
              <button className="size-10 bg-retro-gray border-2 border-black flex items-center justify-center text-black hover:bg-white btn-retro">
                <span className="material-symbols-outlined font-bold">arrow_forward</span>
              </button>
            </div>
          </div>
          <div className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-6 px-4 snap-x snap-mandatory">
            {trendingShows.map((show) => (
              <Link
                key={show.slug}
                href={`/shows/${show.slug}`}
                className="min-w-[180px] sm:min-w-[240px] snap-start flex flex-col gap-2 group cursor-pointer p-2 bg-white border border-gray-300 shadow-sm hover:shadow-retro transition-all"
              >
                <div className="w-full aspect-[3/4] border-2 border-retro-navy overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-300">
                  <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${show.image}')` }} />
                  {show.badge && (
                    <div className={`absolute top-2 right-2 text-xs font-black px-2 py-0.5 border border-black shadow-sm uppercase ${show.badge === "Science" ? "bg-blue-700 text-white" : "bg-retro-gold text-retro-navy"}`}>
                      {show.badge}
                    </div>
                  )}
                </div>
                <div className="border-t-2 border-dotted border-gray-300 pt-2">
                  <h3 className="text-xl font-bold text-retro-navy leading-tight font-serif group-hover:text-retro-maroon">{show.title}</h3>
                  <p className="text-xs text-retro-red font-mono font-bold mt-1 uppercase">{show.genre} • {show.duration}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Regional Highlights */}
        <section className="relative px-4 lg:px-8 py-10 overflow-hidden bg-retro-cream">
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div className="border-l-8 border-retro-maroon pl-4">
                <h2 className="text-3xl font-black text-retro-navy uppercase font-serif">Regional Highlights</h2>
                <p className="text-retro-navy/70 text-sm font-bold uppercase tracking-wide mt-1">Stories from every corner of India</p>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                {["All Regions", "North", "South", "East", "West"].map((r, i) => (
                  <button key={r} className={`px-4 py-1.5 text-sm font-bold border-2 btn-retro uppercase tracking-wider whitespace-nowrap ${i === 0 ? "bg-retro-navy text-white border-retro-navy shadow-retro" : "bg-retro-paper text-retro-navy hover:text-retro-maroon border-retro-navy"}`}>
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regionalHighlights.map((item) => (
                <div key={item.title} className="flex bg-retro-paper border-2 border-retro-navy shadow-retro h-36 md:h-44 group hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-200">
                  <div className="w-1/3 bg-cover bg-center border-r-2 border-retro-navy grayscale group-hover:grayscale-0 transition-all" style={{ backgroundImage: `url('${item.image}')` }} />
                  <div className="w-2/3 p-4 flex flex-col justify-between">
                    <div>
                      <span className="inline-block px-1.5 py-0.5 bg-retro-gold text-retro-navy text-[10px] font-black uppercase tracking-wider mb-2">{item.channel}</span>
                      <h3 className="text-xl font-bold text-retro-navy leading-tight font-serif">{item.title}</h3>
                      <p className="text-xs text-retro-navy/70 mt-1 line-clamp-2 font-medium">{item.description}</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-bold text-retro-red uppercase tracking-wide mt-2 border-t border-retro-gray/30 pt-2">
                      <span className="material-symbols-outlined" style={{ fontSize: 14 }}>schedule</span> {item.timeAgo}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stay Tuned CTA */}
        <section className="px-4 lg:px-8 py-12">
          <div className="bg-retro-blue border-4 border-retro-navy p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-retro">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#fff 2px, transparent 2px)", backgroundSize: "15px 15px" }} />
            <div className="relative z-10 text-center md:text-left border-l-4 border-retro-gold pl-6">
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-2 uppercase font-serif tracking-wide text-shadow-retro">Stay Tuned</h2>
              <p className="text-blue-100 max-w-md font-medium text-lg">Subscribe to the Doordarshan newsletter for weekly schedules and archival gems.</p>
            </div>
            <div className="relative z-10 w-full md:w-auto flex flex-col sm:flex-row gap-0">
              <input className="px-6 py-4 border-2 border-retro-navy min-w-[280px] bg-retro-paper text-retro-navy placeholder:text-retro-navy/50 font-mono font-bold focus:ring-0 focus:border-retro-maroon" placeholder="ENTER EMAIL ADDRESS" type="email" />
              <button className="bg-retro-maroon hover:bg-red-900 text-white font-black py-4 px-8 border-2 border-l-0 border-retro-navy uppercase tracking-wider">Subscribe</button>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="dark" />
    </div>
  );
}
