import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import SectionTitle from '@/components/ui/SectionTitle';
import { team } from '@/data/team';

export default function Team() {
  return (
    <section className="py-20 md:py-28 px-4 md:px-6 bg-background">
      <div className="container max-w-7xl mx-auto">
        <AnimateOnScroll animation="fade-in">
          <SectionTitle label="TIM KAMI" title="MEET THE TEAM" align="center" />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12 mt-12 max-w-3xl mx-auto">
          {team.map((member, index) => (
            <AnimateOnScroll key={index} animation="slide-up" delay={index * 100}>
              <div className="text-center group">
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-xl mx-auto overflow-hidden bg-surface-2 border border-border-light">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-semibold text-white text-lg mt-5">{member.name}</h3>
                <p className="text-primary text-sm uppercase tracking-wider mt-1">{member.role}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
