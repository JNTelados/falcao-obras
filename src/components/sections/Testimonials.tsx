'use client';

import { Star } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { COMPANY, TESTIMONIAL_IDS } from '@/lib/site';
import { Container, Section } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

const BLOCOS = [
  'bg-flame-400 text-graphite-900 lg:col-span-7',
  'bg-graphite-900 text-white lg:col-span-5',
  'bg-aqua-100 text-graphite-900 lg:col-span-5',
  'bg-ember-500 text-white lg:col-span-7',
];

export function Testimonials() {
  const { t, locale } = useI18n();
  const num = (n: number) => n.toLocaleString(locale === 'en' ? 'en-US' : 'pt-BR', { useGrouping: 'always' } as Intl.NumberFormatOptions);

  return (
    <Section id="depoimentos" className="bg-canvas" labelledBy="depoimentos-title">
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
            <span className="font-display text-7xl leading-none">{num(COMPANY.stats.rating)}</span>
            <span className="text-base font-semibold leading-tight">
              <span className="mb-1 flex gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-5 w-5 fill-gold-500 text-gold-500" />
                ))}
              </span>
              {t.testimonials.ratingLabel}
              <br />
              {num(COMPANY.stats.reviews)} {t.testimonials.reviewsLabel}
            </span>
          </p>
        </div>

        <RevealGroup as="ul" className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-5" staggerChildren={0.08}>
          {TESTIMONIAL_IDS.map((id, i) => {
            const item = t.testimonials.items[id];
            return (
              <RevealItem as="li" key={id} className={cn('rounded-4xl p-7 sm:p-9', BLOCOS[i % BLOCOS.length])}>
                <figure className="flex h-full flex-col">
                  <blockquote className="text-xl font-semibold leading-snug sm:text-2xl">“{item.quote}”</blockquote>
                  <figcaption className="mt-auto pt-7">
                    <span className="block font-display text-xl">{item.name}</span>
                    <span className="mt-1 block text-[0.95rem] opacity-90">{item.role}</span>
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
