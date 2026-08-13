import { Metadata } from 'next';
import { projects } from '@/data/projects';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getCategoryLabel } from '@/lib/utils';

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);
  
  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: project.title,
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <div className="pt-32 pb-24 px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        <Link href="/projects" className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors mb-8">
          <span>&larr;</span> Kembali ke Projects
        </Link>
        
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <span className="rounded-full bg-primary/20 text-primary text-sm px-4 py-1 font-medium">
              {getCategoryLabel(project.category)}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">{project.title}</h1>
          <p className="text-text-secondary leading-relaxed text-lg max-w-3xl">
            {project.description}
          </p>
        </div>

        <div className="mb-16">
          <div className="w-full aspect-video rounded-xl overflow-hidden bg-surface-2 mb-4">
            <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.gallery.map((img, i) => (
              <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-2 hover:opacity-80 transition-opacity cursor-pointer">
                <img src={img} alt={`${project.title} ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-8 border-t border-border">
          {prevProject ? (
            <Link href={`/projects/${prevProject.slug}`} className="group flex flex-col gap-1">
              <span className="text-sm text-text-secondary group-hover:text-primary transition-colors">Previous</span>
              <span className="text-white font-medium">{prevProject.title}</span>
            </Link>
          ) : <div />}
          
          {nextProject ? (
            <Link href={`/projects/${nextProject.slug}`} className="group flex flex-col gap-1 text-right">
              <span className="text-sm text-text-secondary group-hover:text-primary transition-colors">Next</span>
              <span className="text-white font-medium">{nextProject.title}</span>
            </Link>
          ) : <div />}
        </div>
      </div>
    </div>
  );
}
