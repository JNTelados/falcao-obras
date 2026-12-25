'use client';

import { ExternalLink } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { COMPANY, mapsEmbedSrc, mapsHref } from '@/lib/site';
import { Container, Section } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LinkButton } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

export function Location() {
  const { t, locale } = useI18n();
  const { street, postalCode, locality, region } = COMPANY.address;
  const horas = [
    [t.location.weekdays, '08:00 às 19:00', '08:00 to 19:00'],
    [t.location.saturday, '09:00 às 14:00', '09:00 to 14:00'],
    [t.location.sunday, t.services.items.emergencia.title, t.services.items.emergencia.title],
  ];

  return (
    <Section id="localizacao" className="bg-canvas-deep" labelledBy="localizacao-title">
      <Container size="wide">
        <SectionHeading
          align="left"
          eyebrow={t.location.eyebrow}
          title={t.location.title}
          subtitle={t.location.subtitle}
          titleId="localizacao-title"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <Reveal className="flex flex-col overflow-hidden rounded-4xl bg-graphite-900 text-white lg:col-span-7">
            <iframe
              title={t.location.mapTitle}
              src={mapsEmbedSrc()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full flex-1 border-0 lg:h-auto"
            />
            <div className="flex flex-col items-start justify-between gap-5 p-7 sm:flex-row sm:items-center">
              <p>
                <span className="block font-bold text-flame-400">{t.location.addressLabel}</span>
                <span className="mt-1 block text-lg font-semibold leading-snug">
                  {street}
                  <br />
                  {postalCode} {locality}, {region}
                </span>
              </p>
              <LinkButton href={mapsHref()} external variant="secondary" className="shrink-0 hover:!bg-ember-600" iconRight={<ExternalLink className="h-4 w-4" />}>
                {t.location.directions}
              </LinkButton>
            </div>
          </Reveal>

          <div className="grid gap-5 lg:col-span-5">
            <Reveal className="rounded-4xl bg-flame-400 p-7 text-graphite-900 sm:p-8" delay={0.05}>
              <h3 className="font-display text-2xl">{t.location.hoursLabel}</h3>
              <dl className="mt-4 text-lg">
                {horas.map(([dia, pt, en]) => (
                  <div key={dia} className="flex justify-between gap-4 border-t-2 border-graphite-900/15 py-2.5">
                    <dt>{dia}</dt>
                    <dd className="text-right font-bold">{locale === 'en' ? en : pt}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal className="rounded-4xl bg-white p-7 text-graphite-900 sm:p-8" delay={0.1}>
              <h3 className="font-display text-2xl">{t.location.coverageLabel}</h3>
              <p className="mt-3 text-lg leading-relaxed">{t.location.coverage.join(', ')}.</p>
              <h4 className="mt-6 font-display text-2xl">{t.location.travelTitle}</h4>
              <ul className="mt-3 grid grid-cols-2 gap-4">
                {t.location.travelFees.map((item) => (
                  <li key={item.region}>
                    <span className="block font-display text-4xl text-ember-500">{item.fee}</span>
                    <span className="text-base font-semibold">{item.region}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-base leading-relaxed text-graphite-600">{t.location.travelNote}</p>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
