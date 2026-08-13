import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import SectionTitle from '@/components/ui/SectionTitle';

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    ),
    title: 'Kualitas Premium',
    desc: 'Cat dan material berkualitas tinggi untuk hasil terbaik.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
    ),
    title: 'Berpengalaman',
    desc: 'Pengalaman menangani berbagai jenis kendaraan dan kebutuhan custom.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>
    ),
    title: 'Desain Custom',
    desc: 'Setiap desain dibuat sesuai preferensi pelanggan dan karakter kendaraan.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
    ),
    title: 'Garansi Kepuasan',
    desc: 'Kepuasan pelanggan adalah prioritas utama dalam setiap proses kerja.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-surface px-4 py-20 md:px-6 md:py-28">
      <div className="container mx-auto max-w-7xl">
        <AnimateOnScroll animation="slide-up">
          <SectionTitle label="Keunggulan" title="Mengapa Memilih Kami" align="center" />
        </AnimateOnScroll>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <AnimateOnScroll key={index} animation="slide-up" delay={index * 100}>
              <div className="group premium-card h-full rounded-[24px] border border-white/10 bg-slate-900/70 p-6 text-center shadow-[0_22px_60px_rgba(15,23,42,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-[0_30px_90px_rgba(124,58,237,0.14)]">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/15 to-cyan-400/15 text-violet-200 transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_14px_30px_rgba(124,58,237,0.25)]">
                  {feature.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{feature.desc}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
