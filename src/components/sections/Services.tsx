'use client';

import { ArrowRight } from 'lucide-react';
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
        className={`fileira mt-10 flex gap-4 max-lg:scroll-px-5 max-lg:overflow-x-auto max-lg:pb-2 lg:mt-14 lg:grid lg:grid-cols-4 lg:gap-x-10 lg:gap-y-14 ${LARGURA}`}
      >
        {SERVICE_IDS.map((id) => {
          const s = t.services.items[id];
          return (
            <RevealItem
              key={id}
              className="group relative w-64 shrink-0 snap-start rounded-3xl bg-graphite-50 p-6 sm:w-72 lg:w-auto lg:rounded-none lg:bg-transparent lg:p-0"
            >
              <Ferramenta id={id} className="h-14 w-14" />
              <h3 className="mt-5 text-xl leading-tight text-graphite-900">
                {/* o botão cobre o cartão inteiro */}
                <button
                  type="button"
                  onClick={() => pedir(id)}
                  className="text-left transition-colors after:absolute after:inset-0 group-hover:text-ember-500"
                >
                  {s.title}
                  <ArrowRight
                    className="ml-1.5 inline h-4 w-4 text-ember-500 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </h3>
              <p className="mt-2 text-base leading-relaxed text-graphite-600">{s.summary}</p>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
