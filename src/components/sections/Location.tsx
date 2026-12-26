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
    <Section id="localizacao" className="bg-white" labelledBy="localizacao-title">
      <Container size="wide">
        <SectionHeading
          align="left"
          eyebrow={t.location.eyebrow}
          title={t.location.title}
          subtitle={t.location.subtitle}
          titleId="localizacao-title"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="flex flex-col overflow-hidden rounded-3xl border border-graphite-200 lg:col-span-7">
            <iframe
              title={t.location.mapTitle}
              src={mapsEmbedSrc()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full flex-1 border-0 lg:h-auto"
            />
            <div className="flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center">
              <p>
                <span className="block text-[0.95rem] text-graphite-600">{t.location.addressLabel}</span>
                <span className="mt-1 block text-lg font-semibold leading-snug text-graphite-900">
                  {street}
                  <br />
                  {postalCode} {locality}, {region}
                </span>
              </p>
              <LinkButton href={mapsHref()} external variant="ghost" className="shrink-0" iconRight={<ExternalLink className="h-4 w-4" />}>
                {t.location.directions}
              </LinkButton>
            </div>
          </Reveal>

          <Reveal className="grid content-start gap-10 lg:col-span-5" delay={0.08}>
            <div>
              <h3 className="text-xl text-graphite-900">{t.location.hoursLabel}</h3>
              <dl className="mt-3 text-base">
                {horas.map(([dia, pt, en]) => (
                  <div key={dia} className="flex justify-between gap-4 border-t border-graphite-200 py-3">
                    <dt>{dia}</dt>
                    <dd className="text-right font-semibold text-graphite-900">{locale === 'en' ? en : pt}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="text-xl text-graphite-900">{t.location.coverageLabel}</h3>
              <p className="mt-2 text-base leading-relaxed">{t.location.coverage.join(', ')}.</p>
            </div>

            <div>
              <h3 className="text-xl text-graphite-900">{t.location.travelTitle}</h3>
              <ul className="mt-3 grid grid-cols-2 gap-4">
                {t.location.travelFees.map((item) => (
                  <li key={item.region}>
                    <span className="block font-display text-3xl text-ember-500">{item.fee}</span>
                    <span className="text-base">{item.region}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-graphite-600">{t.location.travelNote}</p>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
