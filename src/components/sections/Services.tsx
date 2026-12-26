'use client';

import { ArrowRight, Check } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { EVENTO_PEDIDO, SERVICE_IDS, type ServiceId } from '@/lib/site';
import { Section } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';
import { Ferramenta } from '@/components/arte/Ferramentas';
import { scrollToSection } from '@/lib/utils';

const LARGURA = 'mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10';

/** Grade calma no computador; no celular, uma fileira que se arrasta com o dedo. */
export function Services() {
  const { t } = useI18n();

  const pedir = (id: ServiceId) => {
    window.dispatchEvent(new CustomEvent(EVENTO_PEDIDO, { detail: id }));
    scrollToSection('pedido');
  };

  return (
    <Section id="servicos" className="bg-white" labelledBy="servicos-title">
      <div className={LARGURA}>
        <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} align="left" titleId="servicos-title" />
      </div>
      <RevealGroup
        className={`fileira mt-10 flex gap-4 max-lg:scroll-px-5 max-lg:overflow-x-auto max-lg:pb-2 lg:mt-14 lg:grid lg:grid-cols-4 lg:gap-5 ${LARGURA}`}
      >
        {SERVICE_IDS.map((id) => {
          const s = t.services.items[id];
          return (
            <RevealItem
              key={id}
              className="flex w-[17.5rem] shrink-0 snap-start flex-col rounded-3xl border border-graphite-200 bg-white p-6 sm:w-80 lg:w-auto"
            >
              <Ferramenta id={id} className="h-14 w-14" />
              <h3 className="mt-5 text-xl leading-tight text-graphite-900">{s.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-graphite-600">{s.summary}</p>
              <ul className="mt-4 grid gap-2 text-sm leading-snug text-graphite-700">
                {s.bullets.slice(0, 4).map((b) => (
                  <li key={b} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => pedir(id)}
                aria-label={`${t.services.cta}: ${s.title}`}
                className="group mt-auto inline-flex items-center gap-2 self-start rounded-lg pt-6 text-[0.95rem] font-semibold text-ember-500 transition-colors hover:text-ember-700"
              >
                {t.nav.orcamento}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
