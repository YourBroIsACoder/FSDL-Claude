import Navbar from "@/components/layout/Navbar";
import { channels, tvGuide } from "@/lib/data";

export default function LiveTVPage() {
  const activeChannel = channels[0];

  return (
    <div className="bg-[#2a2a2a] text-retro-beige font-display overflow-x-hidden flex flex-col min-h-screen">
      <Navbar variant="charcoal" />

      <main className="flex-1 px-4 py-8 md:px-8 lg:px-12 max-w-[1600px] mx-auto w-full">
        {/* Wooden TV Frame */}
        <div className="wood-grain p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] border-[12px] border-[#2a1b15] relative">
          <div className="absolute inset-2 border-2 border-[#888] rounded-2xl pointer-events-none opacity-30" />

          <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-8 relative z-10">
            {/* Left — Player + Info + Tuner */}
            <div className="flex flex-col gap-6">
              {/* CRT Player */}
              <div className="plastic-casing p-6 rounded-[3rem] relative bg-[#111]">
                <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[#555] font-digital text-xs tracking-[0.3em] uppercase opacity-70">Solid State</div>
                <div className="relative w-full aspect-video bg-black rounded-[2rem] overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,1)] ring-4 ring-[#000]">
                  <div className="relative w-full h-full crt-screen overflow-hidden group">
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-80 contrast-125 brightness-110 saturate-150"
                      style={{ backgroundImage: `url('${activeChannel.thumbnail}')` }}
                    />
                    <div className="absolute inset-0 crt-overlay z-20" />
                    <div className="flicker z-20" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30 z-10" />

                    {/* Hover Controls */}
                    <div className="absolute top-0 left-0 right-0 p-8 flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
                      <div className="flex items-center gap-3">
                        <span className="bg-red-600/80 text-white text-xs font-bold px-3 py-1 border border-red-400 flex items-center gap-1 animate-pulse font-digital tracking-widest shadow-[0_0_10px_red]">
                          <span className="material-symbols-outlined" style={{ fontSize: 10 }}>fiber_manual_record</span> REC
                        </span>
                        <h3 className="text-retro-beige font-digital text-xl uppercase tracking-wider drop-shadow-md">CH 01: Republic Day</h3>
                      </div>
                      <div className="text-[#0f0] text-xl font-digital drop-shadow-[0_0_5px_rgba(0,255,0,0.8)] tracking-widest">STEREO</div>
                    </div>

                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center z-30">
                      <button className="bg-white/10 backdrop-blur-sm hover:bg-retro-orange/80 hover:scale-110 transition-all rounded-full p-6 text-retro-beige border-2 border-retro-beige/30 group-hover:border-retro-orange shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                        <span className="material-symbols-outlined" style={{ fontSize: 48 }}>play_arrow</span>
                      </button>
                    </div>

                    {/* Bottom Controls */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
                      <div className="w-full h-2 bg-[#333] border border-[#555] mb-4 cursor-pointer relative overflow-hidden">
                        <div className="w-[85%] h-full bg-retro-orange relative shadow-[0_0_10px_#d97706]" />
                      </div>
                      <div className="flex justify-between items-center text-retro-beige font-digital text-lg">
                        <div className="flex items-center gap-4">
                          <button className="hover:text-retro-orange"><span className="material-symbols-outlined">play_arrow</span></button>
                          <button className="hover:text-retro-orange"><span className="material-symbols-outlined">volume_up</span></button>
                          <span className="text-retro-orange tracking-widest">LIVE FEED</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <button className="hover:text-retro-orange"><span className="material-symbols-outlined">closed_caption</span></button>
                          <button className="hover:text-retro-orange"><span className="material-symbols-outlined">settings</span></button>
                          <button className="hover:text-retro-orange"><span className="material-symbols-outlined">fullscreen</span></button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Speaker / Power indicator */}
                <div className="mt-4 flex justify-between items-center px-4">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-12 h-1 bg-[#444] rounded-full" />
                      <span className="text-[10px] text-[#666] font-bold uppercase tracking-wider">Speaker</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="size-3 rounded-full bg-red-800 border border-red-900" />
                    <div className="w-px h-3 bg-[#444]" />
                    <span className="font-digital text-[#0f0] text-sm animate-pulse">PWR ON</span>
                  </div>
                </div>
              </div>

              {/* Now Playing Info */}
              <div className="bg-[#264653] p-6 rounded-lg border-t-4 border-[#1a1a1a] shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                  <span className="material-symbols-outlined text-white" style={{ fontSize: 80 }}>satellite_alt</span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-[#3a5a69] relative z-10">
                  <div>
                    <h1 className="text-2xl font-bold text-retro-beige leading-tight tracking-wide">Republic Day Parade 2024</h1>
                    <div className="flex items-center gap-3 mt-2 flex-wrap">
                      <span className="text-white/80 text-sm font-bold bg-black/20 px-2 py-0.5">DD National</span>
                      <span className="text-retro-beige/60 text-xs">●</span>
                      <span className="text-white/80 text-sm">News &amp; Events</span>
                      <span className="text-retro-beige/60 text-xs">●</span>
                      <span className="text-white/80 text-sm">Hindi/English</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#3a5a69] hover:bg-[#4a6a79] text-retro-beige text-sm font-bold transition-all tactile-btn border border-[#557]">
                      <span className="material-symbols-outlined" style={{ fontSize: 18 }}>thumb_up</span> Like
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#3a5a69] hover:bg-[#4a6a79] text-retro-beige text-sm font-bold transition-all tactile-btn border border-[#557]">
                      <span className="material-symbols-outlined" style={{ fontSize: 18 }}>share</span> Share
                    </button>
                  </div>
                </div>
              </div>

              {/* Channel Tuner */}
              <div className="flex flex-col gap-5 p-6 bg-[#2a2a2a] rounded-lg border-2 border-[#1a1a1a] shadow-inner">
                <div className="flex items-center justify-between">
                  <h2 className="text-retro-beige text-xl font-bold uppercase tracking-widest font-digital flex items-center gap-2">
                    <span className="w-2 h-2 bg-retro-orange rounded-full animate-pulse" /> Tuner Select
                  </h2>
                  <div className="flex gap-2">
                    <button className="size-8 bg-[#444] flex items-center justify-center text-[#999] hover:bg-[#555] tactile-btn">
                      <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <button className="size-8 bg-[#444] flex items-center justify-center text-[#999] hover:bg-[#555] tactile-btn">
                      <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {channels.map((ch, idx) => {
                    const isActive = idx === 0;
                    return (
                      <button
                        key={ch.id}
                        className={`group relative flex flex-col items-center justify-center p-2 rounded cursor-pointer tactile-btn border-b-4 border-r-4 transition-all h-32 ${
                          isActive
                            ? "bg-[#222] border-[#111] active:border-0"
                            : "bg-[#333] hover:bg-[#3a3a3a] border-[#1a1a1a]"
                        }`}
                      >
                        {isActive && (
                          <div className="absolute top-2 right-2 flex size-2">
                            <span className="relative inline-flex rounded-full size-2 bg-red-500 shadow-[0_0_5px_red]" />
                          </div>
                        )}
                        <div className={`size-14 rounded-full border-2 flex items-center justify-center mb-3 shadow-[inset_0_2px_5px_rgba(0,0,0,0.8)] ${isActive ? "bg-[#1a1a1a] border-[#333] group-hover:border-retro-orange" : "bg-[#222] border-[#444]"}`}>
                          <span className={`font-digital text-lg ${isActive ? "text-retro-orange" : "text-[#666] group-hover:text-white"}`}>{ch.number}</span>
                        </div>
                        <span className={`text-xs font-bold uppercase tracking-wider ${isActive ? "text-[#aaa] group-hover:text-white" : "text-[#888] group-hover:text-retro-beige"}`}>{ch.name}</span>
                        <div className={`w-8 h-1 mt-2 rounded-full ${isActive ? "bg-retro-orange shadow-[0_0_5px_rgba(217,119,6,0.8)]" : "bg-[#222] shadow-inner"}`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right — TV Guide */}
            <div className="flex flex-col h-full min-h-[500px] bg-[#e6dcc3] text-[#2c2c2c] rounded-lg shadow-[5px_5px_15px_rgba(0,0,0,0.5)] overflow-hidden relative">
              <div className="p-4 border-b-2 border-[#d4c5a3] bg-[#f0e6d2] sticky top-0 z-10 flex justify-between items-center shadow-sm">
                <h3 className="text-lg font-black uppercase tracking-wider text-[#7f1d1d]">TV Guide</h3>
                <button className="text-xs font-bold text-[#7f1d1d] hover:underline uppercase tracking-wide">Jan 26, 1984</button>
              </div>
              <div className="overflow-y-auto flex-1 p-0">
                {tvGuide.map((item, idx) => (
                  <div
                    key={idx}
                    className={`relative flex gap-4 p-4 ${
                      item.isLive
                        ? "bg-[#fffdf5] border-l-4 border-[#7f1d1d] shadow-sm"
                        : "border-b border-[#d4c5a3] hover:bg-[#fff9e6] transition-colors group"
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1 min-w-[50px]">
                      <span className={`text-sm font-bold font-digital text-lg ${item.isLive ? "text-[#7f1d1d]" : "text-[#444]"}`}>{item.time}</span>
                      <span className={`text-[10px] font-bold uppercase ${item.isLive ? "text-[#7f1d1d]" : "text-[#888]"}`}>{item.period}</span>
                    </div>
                    <div className="flex flex-col gap-1 w-full">
                      {item.isLive && (
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-1.5 py-0.5 text-[10px] font-bold bg-[#7f1d1d] text-[#e9d5a1] animate-pulse">ON AIR</span>
                        </div>
                      )}
                      <h4 className={`font-bold leading-tight ${item.isLive ? "text-base text-[#1a1a1a]" : "text-sm text-[#333] group-hover:text-[#7f1d1d] transition-colors uppercase"}`}>{item.title}</h4>
                      <p className="text-xs text-[#666] italic">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
