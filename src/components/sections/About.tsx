import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { team } from '@/data/team';

export default function About() {
  return (
    <section className="bg-surface px-4 py-20 md:px-6 md:py-28">
      <div className="container mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <AnimateOnScroll animation="slide-up">
              <SectionTitle label="Tentang Kami" title="Debu Malam Project" align="left" />
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-up" delay={100}>
              <p className="mb-8 mt-6 max-w-xl text-base text-slate-300 md:text-lg">
                Debu Malam Project adalah bengkel spesialis custom paint untuk motor, mobil, dan truck. Kami menggabungkan keahlian tangan, estetika desain, serta standar finishing premium untuk hasil yang konsisten dan memuaskan.
              </p>
              <Button variant="outline" href="/about">
                Lebih Lanjut
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Button>
            </AnimateOnScroll>

            <AnimateOnScroll animation="slide-up" delay={200} className="mt-12">
              <div className="grid w-full max-w-xl grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8">
                {team.slice(0, 2).map((member, index) => (
                  <div
                    key={index}
                    className={cn(
                      'group premium-card text-center',
                      index === 0 ? 'sm:translate-y-6' : 'sm:-translate-y-2'
                    )}
                  >
                    <div className="relative mx-auto h-52 w-full max-w-[250px] overflow-hidden rounded-[30px] border border-violet-400/40 bg-slate-900 shadow-[0_30px_90px_rgba(124,58,237,0.24)] transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_40px_110px_rgba(124,58,237,0.32)] sm:h-64 lg:h-72">
                      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-transparent to-cyan-400/10 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                      <div className="absolute inset-x-4 bottom-4 z-10 rounded-full border border-white/10 bg-slate-950/60 px-3 py-1.5 backdrop-blur-sm">
                        <p className="text-[9px] font-medium uppercase tracking-[0.24em] text-violet-200">{member.role}</p>
                      </div>
                      <img
                        src={member.image}
                        alt={member.name}
                        className="relative h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                    <h4 className="mt-4 text-base font-semibold text-white">{member.name}</h4>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-violet-300">{member.role}</p>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>

          <div>
            <AnimateOnScroll animation="slide-left" delay={200}>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { value: '2', title: 'Tukang Cat', caption: 'Profesional' },
                  { value: '50+', title: 'Project', caption: 'Telah dikerjakan' },
                  { value: '100%', title: 'Kepuasan', caption: 'Pelanggan' },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 text-center shadow-[0_22px_60px_rgba(15,23,42,0.45)]">
                    <h3 className="text-4xl font-black text-violet-300 md:text-5xl">{item.value}</h3>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">{item.title}</p>
                    <p className="mt-1 text-xs text-slate-400">{item.caption}</p>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
