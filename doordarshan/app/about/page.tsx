import Navbar from "@/components/layout/Navbar";

const scrapbookPhotos = [
  {
    year: "1959 - The First Signal",
    caption: "Experimental broadcasts from a tiny Delhi studio...",
    rotation: "rotate-[-1deg]",
    align: "self-start",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsPnmRnt_jn6quffL3WD2GBypYotXHdUwwW55e9KEX03-CgiwqCce9_Xpc9luFom6sOi2-mvemHJDstEdRI339kSloPjOrxGR13viwV5R0Os2KmRyB2s3UiVtWsQqUbWgJjuP3yN731DlRvM102iGtwbqEqvXhVFnvnlkynPlj46Unio08ty8XEp7y5pqnhBVByhG3KPQkoUxs2C0MKagHV60yGiFrkHL3hkl0kHhBpO_jO3F9q7ZpdF18fediIyG0Iq0LnUJkaOc",
  },
  {
    year: "1982 - Color TV!",
    caption: "The Asian Games changed everything. The nation saw in color.",
    rotation: "rotate-[2deg]",
    align: "self-end ml-auto",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTswZy8Qwb2i6OVk-0K9Ar6ujRDk0RYNw5N0czgRN1jzoljVN--UZI2N8tPEX7uqZXLZbXO2owWUIT6-yW7DoWmTuPWQjeQJo7AAbLb5tr2BceiUB16kKqpqxJQt8J0t3P8U6lALNeEvFzXsOSgokKfF3-pu4fyvi6QEQVc3HxURcrPPof0AyyY9VORAdajBcNMAr6Cn5QCXJQ218h6AFxouNJpA1lNCTAwazmX6ijFc1tJ7KMxIbLVnirNMSA8FQCYT1N0eF_URw",
  },
  {
    year: "The Digital Dawn",
    caption: "New millennium, new ways to reach every home.",
    rotation: "rotate-[-1.5deg]",
    align: "self-start",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDfh7YgeM5UsVBxo80EvyvvEuqZliFFCuZzzAymD-rCYYrywmqPjrNp6jPZOMkR1nexJsVIN--ErqhskRIM3psxK32YTewUl2_zl4gOG0AG-7HHgv8I8ZdeGAfBnqXQe4kNJcQ2EzDjmes5Tn4gwCTDZJN7ktWd-UvhQ7Mz1orIPViWPc75M1zKCUCZvz6WTnZqiaixJED4hklmLkDJM6Dbzw93BgMP7CITnM15GIGqS-oTjH9WaQyjlJBojkhcAj8o3W43u45zDs",
  },
];

export default function AboutPage() {
  return (
    <div className="overflow-x-hidden flex flex-col min-h-screen" style={{ backgroundColor: "var(--vintage-cream)" }}>
      {/* We use a transparent/light header for this page */}
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-[#dcd0bc] bg-[#f4ece1]/90 backdrop-blur-sm px-6 lg:px-10 py-3">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4 text-[#1a1a1a]">
            <div className="size-8 text-[#1a1a1a]">
              <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.8261 30.5736C16.7203 29.8826 20.2244 29.4783 24 29.4783C27.7756 29.4783 31.2797 29.8826 34.1739 30.5736C36.9144 31.2278 39.9967 32.7669 41.3563 33.8352L24.8486 7.36089C24.4571 6.73303 23.5429 6.73303 23.1514 7.36089L6.64374 33.8352C8.00331 32.7669 11.0856 31.2278 13.8261 30.5736Z" fill="currentColor" />
                <path clipRule="evenodd" d="M39.998 35.764C39.9944 35.7463 39.9875 35.7155 39.9748 35.6706C39.9436 35.5601 39.8949 35.4259 39.8346 35.2825C39.8168 35.2403 39.7989 35.1993 39.7813 35.1602C38.5103 34.2887 35.9788 33.0607 33.7095 32.5189C30.9875 31.8691 27.6413 31.4783 24 31.4783C20.3587 31.4783 17.0125 31.8691 14.2905 32.5189C12.0012 33.0654 9.44505 34.3104 8.18538 35.1832C8.17384 35.2075 8.16216 35.233 8.15052 35.2592C8.09919 35.3751 8.05721 35.4886 8.02977 35.589C8.00356 35.6848 8.00039 35.7333 8.00004 35.7388C8.00004 35.739 8 35.7393 8.00004 35.7388C8.00004 35.7641 8.0104 36.0767 8.68485 36.6314C9.34546 37.1746 10.4222 37.7531 11.9291 38.2772C14.9242 39.319 19.1919 40 24 40C28.8081 40 33.0758 39.319 36.0709 38.2772C37.5778 37.7531 38.6545 37.1746 39.3151 36.6314C39.9006 36.1499 39.9857 35.8511 39.998 35.764ZM4.95178 32.7688L21.4543 6.30267C22.6288 4.4191 25.3712 4.41909 26.5457 6.30267L43.0534 32.777C43.0709 32.8052 43.0878 32.8338 43.104 32.8629L41.3563 33.8352C43.104 32.8629 43.1038 32.8626 43.104 32.8629L43.1051 32.865L43.1065 32.8675L43.1101 32.8739L43.1199 32.8918C43.1276 32.906 43.1377 32.9246 43.1497 32.9473C43.1738 32.9925 43.2062 33.0545 43.244 33.1299C43.319 33.2792 43.4196 33.489 43.5217 33.7317C43.6901 34.1321 44 34.9311 44 35.7391C44 37.4427 43.003 38.7775 41.8558 39.7209C40.6947 40.6757 39.1354 41.4464 37.385 42.0552C33.8654 43.2794 29.133 44 24 44C18.867 44 14.1346 43.2794 10.615 42.0552C8.86463 41.4464 7.30529 40.6757 6.14419 39.7209C4.99695 38.7775 3.99999 37.4427 3.99999 35.7391C3.99999 34.8725 4.29264 34.0922 4.49321 33.6393C4.60375 33.3898 4.71348 33.1804 4.79687 33.0311C4.83898 32.9556 4.87547 32.8935 4.9035 32.8471C4.91754 32.8238 4.92954 32.8043 4.93916 32.7889L4.94662 32.777L4.95178 32.7688ZM35.9868 29.004L24 9.77997L12.0131 29.004C12.4661 28.8609 12.9179 28.7342 13.3617 28.6282C16.4281 27.8961 20.0901 27.4783 24 27.4783C27.9099 27.4783 31.5719 27.8961 34.6383 28.6282C35.082 28.7342 35.5339 28.8609 35.9868 29.004Z" fill="currentColor" fillRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-xl font-bold uppercase tracking-widest" style={{ fontFamily: "'Crimson Pro', serif" }}>Doordarshan</h2>
          </div>
          <nav className="hidden md:flex items-center gap-9 text-xs font-bold" style={{ fontFamily: "'Courier Prime', monospace" }}>
            {[{ label: "HOME", href: "/" }, { label: "LIVE_TV", href: "/live" }, { label: "ARCHIVES", href: "/movies" }, { label: "ABOUT_US", href: "/about" }].map((link) => (
              <a key={link.href} href={link.href} className={`hover:underline ${link.href === "/about" ? "underline decoration-2 underline-offset-4" : ""}`}>{link.label}</a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <label className="hidden md:flex flex-col min-w-40 h-10 max-w-64">
            <div className="flex w-full flex-1 items-stretch border border-black bg-transparent">
              <div className="flex items-center justify-center pl-3">
                <span className="material-symbols-outlined" style={{ fontSize: 20 }}>search</span>
              </div>
              <input className="flex w-full bg-transparent border-none text-sm focus:ring-0 px-2" style={{ fontFamily: "'Courier Prime', monospace" }} placeholder="QUERY..." />
            </div>
          </label>
        </div>
      </header>

      <main className="flex-grow grid grid-cols-1 lg:grid-cols-12">
        {/* Left — Scrapbook */}
        <section className="lg:col-span-5 p-6 lg:p-12 xl:p-16 border-r border-[#dcd0bc] relative overflow-hidden" style={{ backgroundColor: "var(--paper-dark)" }}>
          <div className="relative z-10">
            <div className="mb-12">
              <h1
                className="text-5xl font-bold text-[#2a2a2a] rotate-[-2deg] inline-block"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                Our Story
              </h1>
              <p className="mt-4 text-lg text-[#4a4a4a] max-w-sm leading-relaxed" style={{ fontFamily: "'Caveat', cursive" }}>
                A collection of memories, flickers of light, and the voice of a changing nation since 1959.
              </p>
            </div>

            <div className="space-y-16">
              {scrapbookPhotos.map((photo, idx) => (
                <div key={idx} className={`relative flex flex-col gap-2 max-w-xs ${photo.rotation} ${photo.align}`}>
                  <div className="scrapbook-tape absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 rotate-[-2deg] z-20" />
                  <div className="bg-white p-3 shadow-xl border border-gray-200">
                    <div className="w-full aspect-square overflow-hidden mb-2 bg-gray-200">
                      <div className="w-full h-full bg-cover bg-center grainy-photo" style={{ backgroundImage: `url('${photo.image}')` }} />
                    </div>
                    <p className="text-xl font-bold" style={{ fontFamily: "'Caveat', cursive" }}>{photo.year}</p>
                    <p className="text-sm text-gray-600" style={{ fontFamily: "'Caveat', cursive" }}>{photo.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right — Official Correspondence */}
        <section className="lg:col-span-7 p-6 lg:p-12 xl:p-20 relative" style={{ backgroundColor: "var(--vintage-cream)" }}>
          <div className="max-w-3xl mx-auto w-full flex flex-col min-h-full">
            {/* Letterhead */}
            <div className="border-b-4 border-black pb-8 mb-12 flex justify-between items-start">
              <div style={{ fontFamily: "'Crimson Pro', serif" }}>
                <h2 className="text-2xl font-black uppercase leading-tight tracking-tighter">Doordarshan</h2>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Directorate General: Prasar Bharati</p>
                <div className="text-xs space-y-0.5" style={{ fontFamily: "'Courier Prime', monospace" }}>
                  <p>Doordarshan Bhawan, Copernicus Marg</p>
                  <p>New Delhi - 110001, INDIA</p>
                  <p>Ref: DD/HQ/PUBLIC-AFFAIRS/1994-A</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-4">
                <div className="official-seal" style={{ fontFamily: "'Crimson Pro', serif" }}>
                  CENTRAL<br />BROADCAST<br />AUTHORITY
                </div>
                <div className="text-xs text-right mt-2 font-bold" style={{ fontFamily: "'Courier Prime', monospace" }}>
                  DATE: <span className="border-b border-black px-2">24 OCTOBER 1994</span>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="flex-grow">
              <div className="mb-10">
                <h3 className="font-bold text-lg mb-6" style={{ fontFamily: "'Courier Prime', monospace" }}>
                  SUBJECT: FEEDBACK AND PUBLIC CORRESPONDENCE FORM
                </h3>
                <p className="text-sm leading-relaxed mb-8" style={{ fontFamily: "'Courier Prime', monospace" }}>
                  The recipient is requested to duly fill out the following fields for formal record keeping. All correspondence will be processed within 15 working days.
                </p>
              </div>

              <div className="space-y-8" style={{ fontFamily: "'Courier Prime', monospace" }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                  <div className="flex flex-col border-b border-black pb-1">
                    <span className="text-[10px] font-bold uppercase opacity-60">Full Name / Sender:</span>
                    <input className="bg-transparent border-none p-0 text-sm focus:ring-0 placeholder:text-gray-300 focus:outline-none" style={{ fontFamily: "'Courier Prime', monospace" }} placeholder="NAME HERE..." type="text" />
                  </div>
                  <div className="flex flex-col border-b border-black pb-1">
                    <span className="text-[10px] font-bold uppercase opacity-60">Electronic Mail:</span>
                    <input className="bg-transparent border-none p-0 text-sm focus:ring-0 placeholder:text-gray-300 focus:outline-none" style={{ fontFamily: "'Courier Prime', monospace" }} placeholder="EMAIL@DOMAIN.GOV.IN" type="email" />
                  </div>
                </div>

                <div className="flex flex-col border-b border-black pb-1">
                  <span className="text-[10px] font-bold uppercase opacity-60">Departmental Inquiry Category:</span>
                  <select className="bg-transparent border-none p-0 text-sm focus:ring-0 uppercase font-bold appearance-none focus:outline-none" style={{ fontFamily: "'Courier Prime', monospace" }}>
                    <option>GENERAL_FEEDBACK</option>
                    <option>PROGRAM_COMPLAINT</option>
                    <option>TECHNICAL_SIGNAL_ISSUE</option>
                    <option>ARCHIVE_ACCESS_REQUEST</option>
                  </select>
                </div>

                <div className="flex flex-col border border-black p-4 bg-white/30">
                  <span className="text-[10px] font-bold uppercase opacity-60 mb-2">Message Body / Formal Statement:</span>
                  <textarea className="bg-transparent border-none p-0 text-sm focus:ring-0 resize-none h-32 focus:outline-none" style={{ fontFamily: "'Courier Prime', monospace" }} placeholder="TYPE YOUR MESSAGE HERE..." />
                </div>

                <div className="flex justify-between items-end pt-4">
                  <div className="official-stamp" style={{ fontFamily: "'Courier Prime', monospace" }}>RECEIVED</div>
                  <button className="bg-black text-white px-8 py-3 font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors" type="button" style={{ fontFamily: "'Courier Prime', monospace" }}>
                    Dispatch Message
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Details */}
            <div className="mt-20 pt-8 border-t border-black/20 grid grid-cols-2 gap-8" style={{ fontFamily: "'Courier Prime', monospace", fontSize: "10px" }}>
              <div>
                <h4 className="font-bold uppercase mb-2 underline">Central Helpline</h4>
                <p>TOLL FREE: 1800-11-2000</p>
                <p>LANDLINE: 011-23382021</p>
                <p>FAX: +91 11 2338 6542</p>
              </div>
              <div className="flex flex-col items-end">
                <div className="w-32 h-20 border-2 border-dashed border-gray-400 flex items-center justify-center mb-2">
                  <span className="text-[8px] uppercase text-gray-400 text-center">Place Postage Stamp Here</span>
                </div>
                <p className="text-right uppercase">For Official Use Only</p>
              </div>
            </div>

            {/* Map */}
            <div className="mt-8 h-40 border border-black grayscale opacity-80 relative overflow-hidden cursor-pointer group">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBtGSXeRNXO07l3Xa4_mBm-3JkBD1XE7hazKM45OrJKbDzFviNvTJ6da2SPVQIBdlWq5ngTOJJPjWySUt2aOY8_hWgBjEjJfq3Ih03BrtBOeZB_qZWNwz_XTl_L0kOfom-yxrVeCToaI6xQweFD3sx69fXxjj3KCgDOETGTnZQE-tEDzNr6d8kdzffxeXkdu05U9E7pq1eOH9-i86BNC-BqM3HsWdaBH9DXtllfBXyYoBN39_pO2E_hRi7N4udzVyJYG40fktKu0QY')" }} />
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 px-3 py-1 border border-black font-bold text-[10px]" style={{ fontFamily: "'Courier Prime', monospace" }}>
                GEOGRAPHICAL LOCATION: HQ-DELHI
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
