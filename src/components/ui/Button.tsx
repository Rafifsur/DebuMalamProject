import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className,
  onClick,
  type = 'button',
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[0.12em] uppercase transition-all duration-300 shadow-lg shadow-violet-950/30';

  const variantClasses = {
    primary: 'bg-gradient-to-r from-violet-500 via-violet-600 to-indigo-600 text-white hover:scale-[1.02] hover:shadow-[0_18px_50px_rgba(124,58,237,0.45)]',
    outline: 'border border-violet-400/60 bg-white/5 text-white hover:border-violet-300 hover:bg-violet-500/10',
    ghost: 'text-slate-200 hover:text-white hover:bg-white/5',
  };

  const sizeClasses = {
    sm: 'px-4 py-2.5 text-[11px]',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-sm',
  };

  const combinedClasses = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={combinedClasses} onClick={onClick}>
      {children}
    </button>
  );
}
