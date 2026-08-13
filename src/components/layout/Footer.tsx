import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const navItems = ['Home', 'About', 'Services', 'Projects', 'Gallery', 'Contact'];
  const serviceItems = ['Motor Custom', 'Mobil Custom', 'Truck Custom'];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#070b14]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.12),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.12),_transparent_25%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="rounded-[30px] border border-white/10 bg-slate-950/70 p-5 shadow-[0_30px_80px_rgba(2,6,23,0.6)] backdrop-blur-sm md:p-8">
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-[1.3fr_0.9fr_0.9fr_1.2fr]">
            <div className="space-y-5">
              <div className="inline-flex flex-col">
                <span className="text-2xl font-black leading-none tracking-[0.12em] text-white md:text-[2rem]">DEBU MALAM</span>
                <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.34em] text-violet-300">PROJECT</span>
              </div>

              <p className="max-w-sm text-sm leading-relaxed text-slate-300">
                Spesialis custom paint dan finishing premium untuk motor, mobil, dan truck dengan kualitas presisi, detail tinggi, dan hasil yang tahan lama.
              </p>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://wa.me/6288802477906"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300/60 hover:bg-emerald-500/20"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="M8 9h8" /><path d="M8 13h6" /></svg>
                  WhatsApp
                </a>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-violet-300">Menu</h3>
              <ul className="space-y-3">
                {navItems.map((item) => (
                  <li key={item}>
                    <Link
                      href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                      className="inline-flex text-sm text-slate-300 transition-colors duration-200 hover:text-violet-300"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-violet-300">Layanan</h3>
              <ul className="space-y-3">
                {serviceItems.map((item) => (
                  <li key={item}>
                    <Link href="/services" className="inline-flex text-sm text-slate-300 transition-colors duration-200 hover:text-violet-300">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-violet-300">Hubungi Kami</h3>

              <ul className="space-y-4 text-sm text-slate-300">
                <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/3 p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-500/12 text-violet-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </div>
                  <a href="tel:+6288802477906" className="transition-colors hover:text-violet-300">
                    0888-0247-7906
                  </a>
                </li>

                <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/3 p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-pink-500/12 text-pink-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                  </div>
                  <a
                    href="https://www.instagram.com/debumalam_project?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-violet-300"
                  >
                    debumalam_project
                  </a>
                </li>

                <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/3 p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-500/12 text-sky-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <span>Sukorejo - Kendal</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6" />
      </div>
    </footer>
  );
}
