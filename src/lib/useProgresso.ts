import { useEffect, type RefObject } from 'react';

/**
 * Escreve em `--p` (0 a 1) quanto o elemento já atravessou a tela, com suavização.
 * `inicio`: altura da tela onde o topo do elemento marca 0; `fim`: onde a base marca 1.
 * Fora da tela, põe `data-fora` (o CSS pausa as animações) e não gasta nenhum quadro.
 * Sem JavaScript ou com menos movimento, o CSS usa `var(--p, 1)`: tudo no estado final.
 */
export function useProgresso(ref: RefObject<HTMLElement | null>, inicio: number, fim: number) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0, cur = -1, antes = 0;
    const alvo = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      return Math.min(1, Math.max(0, (inicio * vh - r.top) / ((inicio - fim) * vh + r.height)));
    };
    const passo = (t: number) => {
      const a = alvo(), dt = Math.min(0.05, Math.max(0, (t - antes) / 1000));
      antes = t;
      cur = cur < 0 ? a : cur + (a - cur) * (1 - Math.exp(-dt * 9));
      if (Math.abs(a - cur) < 0.0005) cur = a;
      el.style.setProperty('--p', cur.toFixed(4));
      raf = cur === a ? 0 : requestAnimationFrame(passo);
    };
    const pedir = () => {
      if (raf) return;
      antes = performance.now();
      raf = requestAnimationFrame(passo);
    };
    const io = new IntersectionObserver(([e]) => {
      el.toggleAttribute('data-fora', !e.isIntersecting);
      if (e.isIntersecting) window.addEventListener('scroll', pedir, { passive: true });
      else window.removeEventListener('scroll', pedir);
      pedir();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', pedir);
      el.style.removeProperty('--p');
      el.removeAttribute('data-fora');
    };
  }, [ref, inicio, fim]);
}
