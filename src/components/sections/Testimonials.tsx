'use client';

import { Star } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { COMPANY, TESTIMONIAL_IDS } from '@/lib/site';
import { Container, Section } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';

export function Testimonials() {
  const { t, locale } = useI18n();
  const num = (n: number) => n.toLocaleString(locale === 'en' ? 'en-US' : 'pt-BR', { useGrouping: 'always' } as Intl.NumberFormatOptions);

  return (
    <Section id="depoimentos" className="bg-white" labelledBy="depoimentos-title">
      <Container size="wide">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow={t.testimonials.eyebrow}
            title={t.testimonials.title}
            subtitle={t.testimonials.subtitle}
            align="left"
            titleId="depoimentos-title"
          />
          <p className="flex items-center gap-4 text-graphite-900">
            <span className="font-display text-5xl leading-none">{num(COMPANY.stats.rating)}</span>
            <span className="text-sm leading-snug text-graphite-600">
              <span className="mb-1 flex gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                ))}
              </span>
              {t.testimonials.ratingLabel}
              <br />
              {num(COMPANY.stats.reviews)} {t.testimonials.reviewsLabel}
            </span>
          </p>
        </div>

        <RevealGroup className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {TESTIMONIAL_IDS.map((id) => {
            const item = t.testimonials.items[id];
            return (
              <RevealItem key={id} className="border-t border-graphite-200 pt-7">
                <figure className="flex h-full flex-col">
                  <blockquote className="text-lg leading-relaxed text-graphite-900">“{item.quote}”</blockquote>
                  <figcaption className="mt-auto pt-6">
                    <span className="block font-bold text-graphite-900">{item.name}</span>
                    <span className="mt-0.5 block text-[0.95rem] text-graphite-600">{item.role}</span>
                  </figcaption>
                </figure>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </Section>
  );
}
