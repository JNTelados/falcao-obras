'use client';

import { useI18n } from '@/i18n/I18nProvider';
import { Container, Section } from '@/components/ui/Container';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function About() {
  const { t } = useI18n();

  return (
    <Section id="sobre" className="bg-white" labelledBy="sobre-title">
      <Container size="wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <SectionHeading align="left" eyebrow={t.about.eyebrow} title={t.about.title} titleId="sobre-title" />
            <p className="mt-8 flex items-end gap-4 text-ember-500 lg:mt-12">
              <span className="font-display text-7xl leading-[0.8] lg:text-8xl">{t.about.badgeYears}</span>
              <span className="text-lg font-semibold leading-none text-graphite-900">{t.about.badgeYearsLabel}</span>
            </p>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:pt-9">
            <p className="text-xl font-semibold leading-relaxed text-graphite-900">{t.about.lead}</p>
            {t.about.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-5 text-lg leading-relaxed text-graphite-600">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {t.about.highlights.map((h) => (
            <RevealItem key={h.title} className="border-t border-graphite-200 pt-5">
              <h3 className="text-lg leading-tight text-graphite-900">{h.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-graphite-600">{h.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
