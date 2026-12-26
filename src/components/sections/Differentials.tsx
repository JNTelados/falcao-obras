'use client';

import { useRef } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { DIFFERENTIAL_IDS } from '@/lib/site';
import { useProgresso } from '@/lib/useProgresso';
import { Container, Section } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';
import { DIFFERENTIAL_ICONS } from '@/components/ui/icons';
import { Falcao } from '@/components/arte/Falcao';

export function Differentials() {
  const { t } = useI18n();

  // O cano enche conforme a rolagem; o falcão vai na ponta.
  const cano = useRef<HTMLDivElement>(null);
  useProgresso(cano, 0.85, 0.55);

  return (
    <Section id="diferenciais" className="overflow-hidden bg-graphite-50" labelledBy="diferenciais-title">
      <Container size="wide">
        <SectionHeading
          eyebrow={t.differentials.eyebrow}
          title={t.differentials.title}
          subtitle={t.differentials.subtitle}
          align="left"
          titleId="diferenciais-title"
        />

        <RevealGroup className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {DIFFERENTIAL_IDS.map((id) => {
            const item = t.differentials.items[id];
            const Icon = DIFFERENTIAL_ICONS[id];
            return (
              <RevealItem key={id} className="flex gap-4">
                <Icon className="mt-0.5 h-6 w-6 shrink-0 text-ember-500" aria-hidden="true" />
                <div>
                  <h3 className="text-lg leading-tight text-graphite-900">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-graphite-600">{item.text}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <div className="mt-20 lg:mt-24">
          <h2 className="font-display text-[1.6rem] leading-[1.15] text-graphite-950 sm:text-[1.9rem] lg:text-[2.1rem]">{t.process.title}</h2>
          <p className="mt-3 max-w-2xl text-lg text-graphite-600">{t.process.subtitle}</p>

          <div ref={cano} className="relative mt-10 lg:mt-24">
            {/* cano na horizontal (computador) */}
            <div className="absolute inset-x-0 top-5 hidden h-1 rounded-full bg-graphite-200 lg:block" aria-hidden="true">
              <div className="h-full origin-left rounded-full bg-ember-500" style={{ transform: 'scaleX(var(--p, 1))' }} />
              <div className="absolute inset-0" style={{ transform: 'translateX(calc((var(--p, 1) - 1) * 100%))' }}>
                <Falcao contorno className="bater absolute bottom-3 right-0 h-16 w-auto max-w-none" />
              </div>
            </div>
            {/* cano na vertical (celular) */}
            <div className="absolute bottom-2 left-5 top-2 w-1 rounded-full bg-graphite-200 lg:hidden" aria-hidden="true">
              <div className="h-full origin-top rounded-full bg-ember-500" style={{ transform: 'scaleY(var(--p, 1))' }} />
            </div>

            <ol className="relative grid gap-9 lg:grid-cols-4 lg:gap-8">
              {t.process.steps.map((step, i) => (
                <li key={step.title} className="relative pl-16 lg:pl-0">
                  <span
                    className="absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full border-2 border-graphite-900 bg-white text-lg font-bold text-graphite-900 lg:static"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <h3 className="text-xl leading-tight text-graphite-900 lg:mt-5">{step.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-graphite-600">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </Section>
  );
}
