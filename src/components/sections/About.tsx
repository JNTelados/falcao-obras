'use client';

import { useI18n } from '@/i18n/I18nProvider';
import { Container, Section } from '@/components/ui/Container';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/Reveal';

export function About() {
  const { t } = useI18n();

  return (
    <Section id="sobre" className="overflow-hidden bg-ember-500 text-white" labelledBy="sobre-title">
      <Container size="wide">
        <Reveal>
          <p className="font-bold text-flame-400">{t.about.eyebrow}</p>
          <h2 id="sobre-title" className="mt-3 max-w-5xl font-display text-[2.4rem] leading-[1.02] sm:text-6xl lg:text-[5.2rem]">
            {t.about.title}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12">
          <Reveal className="flex items-end gap-4 lg:col-span-5 lg:block">
            <span className="block font-display text-[8.5rem] leading-[0.8] text-flame-400 sm:text-[13rem] lg:text-[19rem]">
              {t.about.badgeYears}
            </span>
            <span className="block font-display text-3xl lg:mt-6 lg:text-5xl">{t.about.badgeYearsLabel}</span>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.05}>
            <p className="text-xl font-semibold leading-snug sm:text-2xl">{t.about.lead}</p>
            {t.about.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        <RevealGroup as="ul" className="mt-14 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4" staggerChildren={0.08}>
          {t.about.highlights.map((h) => (
            <RevealItem as="li" key={h.title} className="border-t-4 border-flame-400 pt-4">
              <h3 className="font-display text-xl leading-tight">{h.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-white/90">{h.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
