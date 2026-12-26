'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { cn } from '@/lib/utils';

/** Um observador só para a página inteira. */
let observador: IntersectionObserver | null = null;

function observar(el: HTMLElement) {
  observador ??= new IntersectionObserver(
    (entradas, o) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        (e.target as HTMLElement).dataset.surge = 'visto';
        o.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  observador.observe(el);
}

/**
 * Só esconde o que ainda está abaixo da tela depois de montar. O HTML inicial
 * (sem JavaScript, buscadores, capturas) fica sempre visível; o resto é CSS (`data-surge`).
 */
function useSurge(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.surge = 'espera';
    observar(el);
    return () => {
      observador?.unobserve(el);
      delete el.dataset.surge;
    };
  }, [ref]);
}

/** Revela o conteúdo com um fade discreto quando entra na tela. */
export function Reveal({ children, className, delay }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useSurge(ref);
  return (
    <div ref={ref} className={cn('surge', className)} style={delay ? ({ '--atraso': `${delay}s` } as CSSProperties) : undefined}>
      {children}
    </div>
  );
}

/** Lista que revela os filhos em cascata (usar com <RevealItem>). */
export function RevealGroup({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  useSurge(ref);
  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}

/** Item animado dentro de <RevealGroup>. */
export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return <li className={cn('surge-item', className)}>{children}</li>;
}
