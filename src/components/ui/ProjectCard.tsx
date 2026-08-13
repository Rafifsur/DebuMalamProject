import React from 'react';
import Link from 'next/link';
import { Project } from '@/types';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export default function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className={cn('relative overflow-hidden rounded-xl group cursor-pointer aspect-[4/3] block', className)}>
      <img
        src={project.thumbnail}
        alt={project.title}
        className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <span className="inline-block rounded-full bg-primary/20 text-primary text-xs px-3 py-1 uppercase mb-2">
          {project.category}
        </span>
        <h3 className="text-lg font-bold text-white mb-1">{project.title}</h3>
        <p className="text-sm text-text-secondary">{project.description}</p>
      </div>
    </Link>
  );
}
