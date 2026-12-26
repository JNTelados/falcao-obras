import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
  /** id aplicado ao <h2>, permitindo aria-labelledby nas secções. */
  titleId?: string;
  children?: ReactNode;
}

/** Cabeçalho de secção com hierarquia consistente em todo o site. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'dark',
  className,
  titleId,
  children,
}: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div
      className={cn(
        'flex max-w-4xl flex-col gap-4',
        centered && 'mx-auto items-center text-center',
        className,
      )}
    >
      <p className={cn('text-base font-semibold', tone === 'dark' ? 'text-graphite-600' : 'text-flame-400')}>{eyebrow}</p>
      <h2
        id={titleId}
        className={cn(
          'font-display text-[1.9rem] leading-[1.15] sm:text-[2.25rem] lg:text-[2.6rem]',
          tone === 'dark' ? 'text-graphite-950' : 'text-white',
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            'max-w-2xl text-lg leading-relaxed',
            tone === 'dark' ? 'text-graphite-600' : 'text-white/90',
          )}
        >
          {subtitle}
        </p>
      ) : null}
      {children}
    </div>
  );
}
