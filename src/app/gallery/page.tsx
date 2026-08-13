import { Metadata } from 'next';
import SectionTitle from '@/components/ui/SectionTitle';
import { projects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Galeri',
};

export default function GalleryPage() {
  return (
    <div className="pt-32 pb-24 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle label="GALERI" title="GALLERY" />
        
        <div className="mt-12 space-y-16">
          {projects.map((project) => (
            <div key={project.slug}>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-6 border-l-4 border-primary pl-4">
                {project.title}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <div className="aspect-square rounded-xl overflow-hidden bg-surface-2 hover:opacity-80 transition-opacity cursor-pointer">
                  <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
                </div>
                {project.gallery.map((img, i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden bg-surface-2 hover:opacity-80 transition-opacity cursor-pointer">
                    <img src={img} alt={`${project.title} ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
