import Link from 'next/link';
import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';
import { projects } from '@/data/projects';
import { getCategoryLabel } from '@/lib/utils';

export default function Projects() {
  return (
    <section className="py-20 md:py-28 px-4 md:px-6">
      <div className="container max-w-7xl mx-auto">
        <AnimateOnScroll animation="fade-in">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
            <SectionTitle label="PROJECT TERBARU" title="GALLERY PROJECT" align="left" />
            <Button variant="outline" size="sm" href="/projects">
              LIHAT SEMUA PROJECT
            </Button>
          </div>
          
          <div 
            className="flex gap-6 overflow-x-auto pb-4" 
            style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
          >
            <style dangerouslySetInnerHTML={{ __html: `
              .flex::-webkit-scrollbar { display: none; }
            ` }} />
            
            {projects.slice(0, 6).map((project, index) => (
              <Link 
                key={index} 
                href={`/projects/${project.slug}`}
                className="group block w-[250px] flex-shrink-0 md:w-[280px]"
              >
                <div className="premium-card relative overflow-hidden rounded-[22px] border border-white/10 bg-surface-2 shadow-[0_20px_50px_rgba(15,23,42,0.28)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-violet-400/40 group-hover:shadow-[0_30px_80px_rgba(124,58,237,0.2)]">
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80" />
                  <div className="absolute left-3 top-3 z-20 rounded-full border border-white/10 bg-slate-950/60 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.24em] text-violet-200 backdrop-blur-sm">
                    {getCategoryLabel(project.category)}
                  </div>
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <h3 className="mt-3 text-sm font-bold text-white transition-colors group-hover:text-violet-300">{project.title}</h3>
                <p className="mt-1 text-xs text-slate-400">{getCategoryLabel(project.category)}</p>
              </Link>
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
