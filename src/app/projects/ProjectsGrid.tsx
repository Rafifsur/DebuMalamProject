'use client';

import { useState } from 'react';
import { Project } from '@/types';
import ProjectCard from '@/components/ui/ProjectCard';

interface ProjectsGridProps {
  projects: Project[];
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = [
    { label: 'Semua', value: null },
    { label: 'Motor', value: 'motor' },
    { label: 'Mobil', value: 'mobil' },
    { label: 'Truck', value: 'truck' },
  ];

  const filteredProjects = activeCategory
    ? projects.filter((p) => p.category === activeCategory)
    : projects;

  return (
    <section className="pb-24 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-6 py-2 rounded-full transition-colors ${
                activeCategory === cat.value
                  ? 'bg-primary text-white'
                  : 'bg-surface-2 text-text-secondary hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        
        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-text-secondary">
            Belum ada project di kategori ini.
          </div>
        )}
      </div>
    </section>
  );
}
