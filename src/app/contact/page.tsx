import { Metadata } from 'next';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';
import { contactInfo } from '@/lib/contact';

export const metadata: Metadata = {
  title: 'Hubungi Kami',
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle label="KONTAK" title="HUBUNGI KAMI" />
        
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column */}
          <div>
            <p className="text-text-secondary text-lg mb-8 leading-relaxed">
              Konsultasikan kebutuhan custom paint kendaraan Anda dengan tim kami. Kami siap memberikan solusi terbaik dengan hasil yang memuaskan.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 bg-surface rounded-xl p-4 border border-border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-text-secondary">Telepon / WhatsApp</div>
                  <div className="text-white font-medium">{contactInfo.whatsappNumber}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 bg-surface rounded-xl p-4 border border-border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                    <circle cx="4" cy="4" r="2" stroke="none" fill="currentColor" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-text-secondary">Instagram</div>
                  <a href={contactInfo.instagramUrl} target="_blank" rel="noreferrer" className="text-white font-medium hover:text-primary transition-colors">
                    @debumalam_project
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-surface rounded-xl p-4 border border-border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-text-secondary">Lokasi</div>
                  <div className="text-white font-medium">{contactInfo.address}</div>
                </div>
              </div>
            </div>

            <Button href={contactInfo.whatsappLink} variant="primary" className="w-full sm:w-auto">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Chat via WhatsApp
            </Button>
          </div>

          {/* Right Column */}
          <div className="bg-surface rounded-xl p-8 border border-border h-max">
            <h3 className="text-2xl font-bold text-white mb-6">Kirim Pesan</h3>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="sr-only">Nama Lengkap</label>
                <input type="text" id="name" placeholder="Nama Lengkap" className="w-full bg-surface-2 border border-border rounded-lg px-4 py-3 text-white placeholder-text-tertiary focus:border-primary focus:outline-none transition-colors" />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input type="email" id="email" placeholder="Email Address" className="w-full bg-surface-2 border border-border rounded-lg px-4 py-3 text-white placeholder-text-tertiary focus:border-primary focus:outline-none transition-colors" />
              </div>
              <div>
                <label htmlFor="phone" className="sr-only">Nomor Telepon</label>
                <input type="tel" id="phone" placeholder="Nomor Telepon" className="w-full bg-surface-2 border border-border rounded-lg px-4 py-3 text-white placeholder-text-tertiary focus:border-primary focus:outline-none transition-colors" />
              </div>
              <div>
                <label htmlFor="message" className="sr-only">Pesan</label>
                <textarea id="message" rows={5} placeholder="Pesan Anda..." className="w-full bg-surface-2 border border-border rounded-lg px-4 py-3 text-white placeholder-text-tertiary focus:border-primary focus:outline-none transition-colors resize-none"></textarea>
              </div>
              <Button type="button" variant="primary" className="w-full justify-center mt-2">
                Kirim Pesan
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-16 w-full aspect-[21/9] md:aspect-[21/7] bg-surface-2 rounded-xl img-placeholder flex items-center justify-center border border-border">
          <span className="text-text-tertiary font-medium">{contactInfo.address}</span>
        </div>
      </div>
    </div>
  );
}
