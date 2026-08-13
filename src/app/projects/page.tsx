import { Metadata } from 'next';
import { projects } from '@/data/projects';
import ProjectsGrid from './ProjectsGrid';
import SectionTitle from '@/components/ui/SectionTitle';

export const metadata: Metadata = {
  title: 'Projects',
};

export default function ProjectsPage() {
  return (
    <div>
      <section className="pt-32 pb-8 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle label="PROJECT KAMI" title="ALL PROJECTS" />
        </div>
      </section>
      <ProjectsGrid projects={projects} />
    </div>
  );
}
