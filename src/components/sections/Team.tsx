'use client';

import { ShieldCheck } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { TEAM_IDS, type TeamId } from '@/lib/site';
import { Container, Section } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';
import { TEAM_FALLBACK_ICONS } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

const CORES: Record<TeamId, string> = {
  olavo: 'bg-ember-500 text-white',
  luisa: 'bg-aqua-500 text-white',
  'olavo-junior': 'bg-graphite-900 text-white',
  ricardo: 'bg-flame-400 text-graphite-900',
};

const iniciais = (nome: string) =>
  nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

export function Team() {
  const { t } = useI18n();

  return (
    <Section id="equipa" className="bg-white" labelledBy="equipa-title">
      <Container size="wide">
        <SectionHeading
          eyebrow={t.team.eyebrow}
          title={t.team.title}
          subtitle={t.team.subtitle}
          align="left"
          titleId="equipa-title"
        />
        <RevealGroup as="ul" className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" staggerChildren={0.08}>
          {TEAM_IDS.map((id) => {
            const m = t.team.items[id];
            const Icon = TEAM_FALLBACK_ICONS[id];
            return (
              <RevealItem as="li" key={id} className="group">
                <div className={cn('relative flex h-52 items-end overflow-hidden rounded-4xl px-5', CORES[id])} aria-hidden="true">
                  <span className="font-display text-[8.5rem] leading-[0.82] transition-transform duration-500 ease-smooth group-hover:-translate-y-3">
                    {iniciais(m.name)}
                  </span>
                  <Icon className="absolute right-5 top-5 h-9 w-9 transition-transform duration-500 ease-smooth group-hover:rotate-12 group-hover:scale-110" />
                </div>
                <h3 className="mt-5 font-display text-2xl leading-tight text-graphite-900">{m.name}</h3>
                <p className="mt-1 font-bold text-ember-500">{m.role}</p>
                <p className="mt-3 text-base leading-relaxed text-graphite-700">{m.bio}</p>
                {m.responsibility ? (
                  <p className="mt-3 flex gap-2 text-[0.95rem] font-semibold leading-snug text-graphite-900">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-aqua-500" aria-hidden="true" />
                    <span>
                      {m.certifies ? `${m.certifies}: ` : ''}
                      {m.responsibility}
                    </span>
                  </p>
                ) : null}
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </Section>
  );
}
