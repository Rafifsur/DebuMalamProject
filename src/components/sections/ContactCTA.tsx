import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import Button from '@/components/ui/Button';
import { contactInfo } from '@/lib/contact';

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden px-4 py-20 md:px-6 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 via-slate-950 to-cyan-400/10 -z-20" />
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-3xl -z-10" />

      <div className="container relative z-10 mx-auto max-w-3xl text-center">
        <AnimateOnScroll animation="fade-in">
          <p className="text-base font-medium uppercase tracking-[0.24em] text-slate-300 md:text-lg">
            Punya ide custom sendiri?
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll animation="slide-up" delay={100}>
          <h2 className="mt-3 font-display text-3xl font-black text-white md:text-4xl lg:text-5xl">
            Kami Wujudkan Untuk Anda!
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll animation="slide-up" delay={200}>
          <p className="mx-auto mt-5 max-w-xl text-base text-slate-300">
            Konsultasikan konsep kendaraanmu bersama Debu Malam Project dan dapatkan hasil terbaik yang siap tampil berbeda.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll animation="slide-up" delay={300} className="mt-8 flex justify-center">
          <Button
            variant="outline"
            size="lg"
            href={contactInfo.whatsappLink}
            className="border-violet-400/40 bg-violet-500/5 text-white hover:bg-violet-500/10"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Konsultasi Sekarang
          </Button>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
