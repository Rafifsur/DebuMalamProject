import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import Button from '@/components/ui/Button';
import { imageSrc } from '@/lib/images';
import { contactInfo } from '@/lib/contact';

const heroPhrase = 'PAINT CUSTOM BODY MOTOR';
const headlineLines = [
  'Paint Custom',
  'Body Motor',
];

export default function Hero() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden pt-24">
      <div className="hero-texture z-0" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.04),_transparent_30%),radial-gradient(circle_at_80%_20%,_rgba(168,85,247,0.12),_transparent_26%),radial-gradient(circle_at_bottom,_rgba(148,163,184,0.08),_transparent_28%)]" />
      <div className="absolute inset-0 z-0 grid-pattern opacity-30" />
      <div className="absolute left-1/4 top-20 z-0 h-80 w-80 rounded-full bg-violet-500/12 blur-3xl" />
      <div className="absolute bottom-8 right-10 z-0 h-96 w-96 rounded-full bg-slate-400/8 blur-3xl" />

      <div className="container relative z-10 mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex min-h-[calc(100vh-6rem)] items-center justify-center">
          <div className="relative z-10 w-full max-w-3xl text-center">
            <a
              href={contactInfo.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="absolute -right-2 top-12 hidden rounded-2xl border border-emerald-400/30 bg-slate-900/85 px-4 py-3 text-left shadow-[0_25px_60px_rgba(16,185,129,0.18)] backdrop-blur-md transition-transform duration-300 hover:scale-[1.02] md:block"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[9px] uppercase tracking-[0.22em] text-slate-400">Call Now</div>
                  <div className="mt-1 text-sm font-bold text-white">0888-0247-7906</div>
                </div>
              </div>
            </a>

            <AnimateOnScroll animation="fade-in">
              <div className="logo-float relative mx-auto mb-8 flex h-52 w-52 items-center justify-center rounded-full border border-violet-400/25 bg-[radial-gradient(circle_at_30%_20%,rgba(168,85,247,0.24),transparent_26%),linear-gradient(135deg,rgba(9,12,18,0.96)_0%,rgba(17,24,39,0.9)_45%,rgba(15,23,42,0.75)_100%)] p-5 shadow-[0_24px_75px_rgba(15,23,42,0.7),0_0_0_1px_rgba(255,255,255,0.04)] md:h-72 md:w-72">
                <div className="absolute inset-0 rounded-full bg-violet-500/5" />
                <div className="absolute inset-2 rounded-full border border-white/10" />
                <img
                  src={imageSrc('branding/logo.jpg')}
                  alt="Debu Malam Project logo"
                  className="relative h-full w-full rounded-full object-cover border border-white/10 shadow-[0_18px_40px_rgba(15,23,42,0.7)] transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-up">
              <div className="mb-5 flex flex-wrap items-center justify-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/8 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-violet-200 shadow-[0_10px_30px_rgba(168,85,247,0.08)]">
                  <span className="h-2 w-2 rounded-full bg-cyan-300" />
                  Debu Malam Project
                </span>
                <span className="rounded-full border border-slate-400/20 bg-slate-800/60 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-slate-200">
                  Since 2024
                </span>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-up" delay={100}>
              <h1 className="font-display text-4xl font-black leading-[0.9] tracking-[-0.06em] text-white md:text-6xl">
                <span className="block text-white/95 drop-shadow-[0_8px_24px_rgba(148,163,184,0.18)]">
                  {headlineLines[0].split('').map((char, charIndex) => (
                    <span
                      key={`paint-${charIndex}`}
                      className="headline-sweep"
                      style={{ animationDelay: `${charIndex * 90}ms` }}
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  ))}
                </span>
                <span className="mt-2 block bg-gradient-to-r from-[#ffffff] via-[#e2e8f0] to-[#7dd3fc] bg-clip-text text-transparent drop-shadow-[0_10px_26px_rgba(125,211,252,0.12)]">
                  {headlineLines[1].split('').map((char, charIndex) => (
                    <span
                      key={`body-${charIndex}`}
                      className="headline-sweep"
                      style={{ animationDelay: `${500 + charIndex * 110}ms` }}
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  ))}
                </span>
              </h1>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-up" delay={150}>
              <div className="mt-5 overflow-hidden">
                <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-[2px] text-center font-display text-[11px] font-black uppercase tracking-[0.18em] text-slate-200 md:text-[15px]">
                  {heroPhrase.split('').map((char, index) => (
                    <span
                      key={`${char}-${index}`}
                      className="letter-sweep"
                      style={{ animationDelay: `${index * 120}ms` }}
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-up" delay={200} className="stagger-2 mt-5">
              <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
                Spesialis custom paint motor, mobil, dan truck dengan hasil premium, rapi, dan tahan lama.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-up" delay={300} className="stagger-3 mt-8 flex flex-wrap justify-center gap-4">
              <Button variant="primary" href="/projects">
                Lihat Project
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Button>
              <Button variant="outline" href={contactInfo.whatsappLink}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Konsultasi Gratis
              </Button>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-up" delay={400} className="stagger-4 mt-10 flex flex-wrap items-center justify-center gap-3">
              {[
                'Premium Finish',
                'Detail Presisi',
                'Custom Concept',
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-slate-900/65 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-slate-200 shadow-[0_12px_30px_rgba(15,23,42,0.35)]"
                >
                  {item}
                </span>
              ))}
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
