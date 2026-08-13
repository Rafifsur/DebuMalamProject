import { Metadata } from 'next';
import SectionTitle from '@/components/ui/SectionTitle';
import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import Team from '@/components/sections/Team';

export const metadata: Metadata = {
  title: 'Tentang Kami',
};

export default function AboutPage() {
  return (
    <div>
      <section className="pt-32 pb-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle label="TENTANG KAMI" title="DEBU MALAM PROJECT" />
          <p className="text-sm text-text-secondary mt-4">Home &gt; About</p>
        </div>
      </section>

      <section className="py-16 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <AnimateOnScroll>
            <div className="space-y-6 text-text-secondary leading-relaxed">
              <p>
                Debu Malam Project berawal dari kecintaan kami terhadap dunia otomotif dan seni pengecatan. Kami berdedikasi untuk memberikan hasil custom paint terbaik bagi kendaraan kesayangan Anda.
              </p>
              <p>
                Dengan pengalaman bertahun-tahun, kami telah menangani berbagai jenis kendaraan mulai dari motor, mobil, hingga truck. Setiap proyek yang kami kerjakan adalah sebuah karya seni yang membutuhkan ketelitian, kesabaran, dan bahan berkualitas.
              </p>
              <p>
                Kami percaya bahwa warna dan detail dapat mengubah karakter sebuah kendaraan. Oleh karena itu, kami berkomitmen untuk terus berinovasi dan mengikuti perkembangan teknologi di bidang pengecatan otomotif demi memberikan hasil yang memuaskan dan tahan lama.
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimateOnScroll>
            <div className="bg-surface rounded-xl p-8 border border-border h-full">
              <h3 className="text-2xl font-bold mb-4 text-white">Visi</h3>
              <p className="text-text-secondary leading-relaxed">
                Menjadi bengkel custom paint terdepan yang menghadirkan karya seni berkualitas tinggi di setiap kendaraan.
              </p>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll>
            <div className="bg-surface rounded-xl p-8 border border-border h-full">
              <h3 className="text-2xl font-bold mb-4 text-white">Misi</h3>
              <ul className="list-disc list-inside space-y-3 text-text-secondary">
                <li>Memberikan pelayanan dan hasil pengecatan yang memuaskan pelanggan.</li>
                <li>Menggunakan bahan berkualitas tinggi untuk hasil yang tahan lama.</li>
                <li>Terus berinovasi dalam teknik pengecatan dan desain.</li>
                <li>Membangun hubungan jangka panjang yang baik dengan setiap pelanggan.</li>
              </ul>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '5+', label: 'Tahun Pengalaman' },
            { value: '500+', label: 'Proyek Selesai' },
            { value: '300+', label: 'Klien Puas' },
            { value: '10+', label: 'Penghargaan' },
          ].map((stat, i) => (
            <AnimateOnScroll key={i}>
              <div className="text-center p-6 bg-surface rounded-xl border border-border">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-text-secondary text-sm md:text-base">{stat.label}</div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </section>

      <Team />
    </div>
  );
}
