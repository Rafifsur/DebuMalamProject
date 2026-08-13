import { Metadata } from 'next';
import SectionTitle from '@/components/ui/SectionTitle';
import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import ContactCTA from '@/components/sections/ContactCTA';
import { services } from '@/data/services';

export const metadata: Metadata = {
  title: 'Layanan',
};

export default function ServicesPage() {
  return (
    <div>
      <section className="pt-32 pb-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle label="LAYANAN KAMI" title="SERVICES" />
        </div>
      </section>

      <div className="space-y-24 py-12 px-4 md:px-6">
        {services.map((service, index) => {
          const isEven = index % 2 === 1;
          return (
            <section key={service.slug} className="max-w-7xl mx-auto">
              <AnimateOnScroll>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={`w-full aspect-video rounded-xl overflow-hidden bg-surface-2 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className={`space-y-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">{service.title}</h2>
                    <p className="text-text-secondary leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-4 pt-4">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-text-secondary">
                          <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimateOnScroll>
            </section>
          );
        })}
      </div>

      <ContactCTA />
    </div>
  );
}
