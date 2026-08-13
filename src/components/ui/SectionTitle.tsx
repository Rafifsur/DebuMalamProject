import React from 'react';
import { cn } from '@/lib/utils';

interface SectionTitleProps {
  label?: string;
  title: string;
  align?: 'center' | 'left';
  className?: string;
}

export default function SectionTitle({
  label,
  title,
  align = 'left',
  className,
}: SectionTitleProps) {
  return (
    <div className={cn('flex flex-col', align === 'center' ? 'items-center text-center' : 'items-start text-left', className)}>
      {label && (
        <span className="mb-3 inline-flex items-center rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-violet-200">
          {label}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white">
        <span className="text-gradient">{title}</span>
      </h2>
    </div>
  );
}
