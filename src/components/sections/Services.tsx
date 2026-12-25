'use client';

import { useEffect, useRef } from 'react';
import { Check, Plus } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { EVENTO_PEDIDO, SERVICE_IDS, type ServiceId } from '@/lib/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Ferramenta } from '@/components/arte/Ferramentas';
import { cn, scrollToSection } from '@/lib/utils';

/** Um mundo de cor por serviço, sempre da paleta da logo. */
const CORES: Record<ServiceId, string> = {
  gas: 'bg-flame-400 text-graphite-900',
  aguas: 'bg-aqua-500 text-white',
  remodelacao: 'bg-ember-500 text-white',
  pintura: 'bg-canvas-deep text-graphite-900',
  esgotos: 'bg-graphite-900 text-white',
  manutencao: 'bg-aqua-100 text-graphite-900',
  emergencia: 'bg-flame-400 text-graphite-900',
  avaliacao: 'bg-graphite-900 text-white',
};

export function Services() {
  const { t } = useI18n();
  const secao = useRef<HTMLElement>(null);
  const trilho = useRef<HTMLUListElement>(null);

  // No computador a galeria fica presa e a rolagem anda na horizontal;
  // no toque (e com menos movimento) é uma lista que se arrasta com o dedo.
  useEffect(() => {
    const s = secao.current!, ul = trilho.current!;
    const mq = window.matchMedia('(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)');
    let raf = 0, cur = 0, sobra = 0;
    const alvo = () => Math.min(1, Math.max(0, -s.getBoundingClientRect().top / Math.max(1, s.offsetHeight - window.innerHeight)));
    const passo = () => {
      raf = 0;
      const a = alvo();
      cur += (a - cur) * 0.14;
      if (Math.abs(a - cur) < 0.0004) cur = a;
      ul.style.transform = `translate3d(${-cur * sobra}px,0,0)`;
      if (cur !== a) raf = requestAnimationFrame(passo);
    };
    const pedir = () => {
      if (mq.matches && !raf) raf = requestAnimationFrame(passo);
    };
    const medir = () => {
      s.classList.toggle('presa', mq.matches);
      if (mq.matches) {
        sobra = Math.max(0, ul.scrollWidth - ul.parentElement!.clientWidth);
        s.style.height = `${window.innerHeight + sobra}px`;
        pedir();
      } else {
        s.style.height = '';
        ul.style.transform = '';
      }
    };
    // Com o teclado, leva a rolagem até o cartão que recebeu o foco.
    const foco = (e: FocusEvent) => {
      const li = (e.target as HTMLElement).closest('li');
      if (!mq.matches || !li || !sobra) return;
      ul.parentElement!.scrollLeft = 0;
      const r = li.getBoundingClientRect();
      if (r.left >= 0 && r.right <= window.innerWidth) return;
      const p = Math.min(1, Math.max(0, (li.offsetLeft - 80) / sobra));
      window.scrollTo({ top: s.getBoundingClientRect().top + window.scrollY + p * sobra });
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(ul);
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', medir);
    ul.addEventListener('focusin', foco);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', medir);
      ul.removeEventListener('focusin', foco);
    };
  }, []);

  const pedir = (id: ServiceId) => {
    window.dispatchEvent(new CustomEvent(EVENTO_PEDIDO, { detail: id }));
    scrollToSection('pedido');
  };

  return (
    <section ref={secao} id="servicos" aria-labelledby="servicos-title" className="galeria relative bg-canvas">
      <div className="galeria-tela flex flex-col justify-center gap-8 pb-16 pt-24 lg:pb-8 lg:pt-24">
        <SectionHeading
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          align="left"
          titleId="servicos-title"
          className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:max-w-none lg:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]"
        />
        <div className="galeria-janela">
          <ul ref={trilho} className="flex w-max gap-4 px-5 sm:px-8 lg:gap-5 lg:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
            {SERVICE_IDS.map((id, i) => {
              const s = t.services.items[id];
              return (
                <li
                  key={id}
                  className={cn(
                    'group relative flex w-[19.5rem] shrink-0 snap-center flex-col overflow-hidden rounded-4xl p-7 sm:w-[25rem] lg:h-[min(62vh,35rem)]',
                    CORES[id],
                  )}
                >
                  <Ferramenta
                    id={id}
                    className={cn(
                      'pointer-events-none -mb-1 h-32 w-32 self-end transition-transform duration-500 ease-smooth group-hover:-translate-y-1 group-hover:scale-110 lg:h-[clamp(5.5rem,17vh,9rem)] lg:w-[clamp(5.5rem,17vh,9rem)]',
                      i % 2 ? 'group-hover:rotate-6' : 'group-hover:-rotate-6',
                    )}
                  />
                  <h3 className="font-display text-[1.75rem] leading-[1.08] sm:text-[2rem]">{s.title}</h3>
                  <p className="mt-3 text-[1.02rem] font-medium leading-snug opacity-90">{s.summary}</p>
                  <ul className="mt-4 grid gap-1.5 text-[0.95rem] leading-snug">
                    {s.bullets.slice(0, 4).map((b) => (
                      <li key={b} className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={3} aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => pedir(id)}
                    aria-label={`${t.services.cta}: ${s.title}`}
                    className="mt-auto inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-[0.95rem] font-bold text-graphite-900 transition-colors hover:bg-graphite-950 hover:text-white max-lg:mt-6"
                  >
                    <Plus className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                    {t.nav.orcamento}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
