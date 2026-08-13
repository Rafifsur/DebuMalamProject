import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import SectionTitle from '@/components/ui/SectionTitle';
import { services } from '@/data/services';

const icons: Record<string, React.ReactNode> = {
  Motor: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/><path d="M12 17V5l-4 8h8"/></svg>
  ),
  Mobil: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18 10l-2.7-3.6A2 2 0 0 0 13.7 5H10.3a2 2 0 0 0-1.6.9L6 10l-2.5 1.1C2.7 11.3 2 12.1 2 13v3c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>
  ),
  Truck: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 13.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
  ),
};

export default function Services() {
  return (
    <section className="px-4 py-20 md:px-6 md:py-28">
      <div className="container mx-auto max-w-7xl">
        <AnimateOnScroll animation="slide-up">
          <SectionTitle label="Layanan Kami" title="Services" align="left" />
        </AnimateOnScroll>

        <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
          {services.map((service, index) => (
            <AnimateOnScroll key={index} animation="slide-up" delay={index * 100}>
              <div className="group premium-card relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/10 bg-slate-900/70 shadow-[0_30px_80px_rgba(15,23,42,0.32)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-[0_38px_90px_rgba(124,58,237,0.18)]">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-400/10 opacity-80" />
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-950">
                  <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/10 via-transparent to-cyan-400/10" />
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="relative flex flex-grow flex-col p-5 md:p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-400/20 text-violet-200 shadow-[0_12px_30px_rgba(124,58,237,0.2)]">
                    {icons[service.title.split(' ')[0]] || icons['Motor']}
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">{service.title}</h3>
                  <p className="mt-3 flex-grow text-sm leading-6 text-slate-300">{service.description}</p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
