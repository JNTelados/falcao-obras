'use client';

import { ShieldCheck } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { TEAM_IDS } from '@/lib/site';
import { Container, Section } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';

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
    <Section id="equipa" className="bg-graphite-50" labelledBy="equipa-title">
      <Container size="wide">
        <SectionHeading
          eyebrow={t.team.eyebrow}
          title={t.team.title}
          subtitle={t.team.subtitle}
          align="left"
          titleId="equipa-title"
        />
        <RevealGroup className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_IDS.map((id) => {
            const m = t.team.items[id];
            return (
              <RevealItem key={id}>
                <span
                  className="grid h-14 w-14 place-items-center rounded-full bg-white text-lg font-bold text-graphite-900"
                  aria-hidden="true"
                >
                  {iniciais(m.name)}
                </span>
                <h3 className="mt-5 text-xl leading-tight text-graphite-900">{m.name}</h3>
                <p className="mt-1 text-[0.95rem] font-semibold text-graphite-700">{m.role}</p>
                <p className="mt-3 text-base leading-relaxed text-graphite-600">{m.bio}</p>
                {m.responsibility ? (
                  <p className="mt-3 flex gap-2 text-sm font-semibold leading-snug text-graphite-900">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ember-500" aria-hidden="true" />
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
