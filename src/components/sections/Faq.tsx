'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { FAQ_IDS, whatsappHref } from '@/lib/site';
import { Container, Section } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { WhatsAppGlyph } from '@/components/ui/WhatsAppFloat';
import { cn } from '@/lib/utils';

export function Faq() {
  const { t } = useI18n();
  const [open, setOpen] = useState<string | null>(FAQ_IDS[0]);

  return (
    <Section id="faq" className="bg-graphite-50" labelledBy="faq-title">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Coluna de apoio */}
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow={t.faq.eyebrow}
              title={t.faq.title}
              subtitle={t.faq.subtitle}
              align="left"
              titleId="faq-title"
            />
            <p className="mt-8 font-semibold text-graphite-900">{t.faq.stillDoubts}</p>
            <LinkButton
              href={whatsappHref()}
              external
              variant="ghost"
              className="mt-3"
              iconLeft={<WhatsAppGlyph className="h-5 w-5 text-[#1fae54]" />}
            >
              {t.faq.talkNow}
            </LinkButton>
          </div>

          {/* Acordeão */}
          <Reveal className="lg:col-span-8">
            <ul className="border-b border-graphite-200">
              {FAQ_IDS.map((id) => {
                const faq = t.faq.items[id];
                const isOpen = open === id;
                return (
                  <li key={id} className="border-t border-graphite-200">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${id}`}
                        id={`faq-trigger-${id}`}
                        className="flex w-full items-center justify-between gap-5 rounded-lg py-5 text-left text-lg leading-snug text-graphite-900 transition-colors hover:text-ember-500"
                      >
                        {faq.question}
                        <Plus
                          className={cn('h-5 w-5 shrink-0 text-ember-500 transition-transform duration-300', isOpen && 'rotate-45')}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {/* A resposta fica sempre no HTML; `invisible` a tira do teclado e do leitor de tela. */}
                    <div
                      id={`faq-panel-${id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${id}`}
                      className={cn(
                        'grid transition-[grid-template-rows,visibility] duration-300 ease-smooth',
                        isOpen ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr]',
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-3xl pb-6 text-base leading-relaxed text-graphite-600">{faq.answer}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
