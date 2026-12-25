'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMenosMovimento } from '@/lib/useMenosMovimento';
import { Minus, Plus } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { FAQ_IDS, whatsappHref } from '@/lib/site';
import { EASE } from '@/lib/motion';
import { Container, Section } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { WhatsAppGlyph } from '@/components/ui/WhatsAppFloat';
import { cn } from '@/lib/utils';

export function Faq() {
  const { t } = useI18n();
  const reduce = useMenosMovimento();
  const [open, setOpen] = useState<string | null>(FAQ_IDS[0]);

  return (
    <Section id="faq" className="bg-aqua-100" labelledBy="faq-title">
      <Container size="wide" className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Coluna de apoio */}
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow={t.faq.eyebrow}
              title={t.faq.title}
              subtitle={t.faq.subtitle}
              align="left"
              titleId="faq-title"
              className="max-w-md"
            />
            <div className="mt-8 rounded-4xl bg-white p-7">
              <p className="font-display text-2xl text-graphite-950">
                {t.faq.stillDoubts}
              </p>
              <p className="mt-2 text-base leading-relaxed text-graphite-600">{t.contact.infoText}</p>
              <LinkButton
                href={whatsappHref()}
                external
                variant="whatsapp"
                fullWidth
                className="mt-5"
                iconLeft={<WhatsAppGlyph className="h-4.5 w-4.5" />}
              >
                {t.faq.talkNow}
              </LinkButton>
            </div>
          </div>

          {/* Acordeão */}
          <div className="lg:col-span-8">
            <RevealGroup as="ul" className="grid gap-3" staggerChildren={0.05}>
              {FAQ_IDS.map((id) => {
                const faq = t.faq.items[id];
                const isOpen = open === id;
                return (
                  <RevealItem
                    as="li"
                    key={id}
                    className={cn(
                      'overflow-hidden rounded-3xl transition-colors duration-300',
                      isOpen ? 'bg-graphite-900 text-white' : 'bg-white text-graphite-900 hover:bg-canvas-soft',
                    )}
                  >
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${id}`}
                        id={`faq-trigger-${id}`}
                        className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                      >
                        <span className="flex items-start gap-4">
                          <span
                            className="font-display text-xl leading-snug sm:text-[1.4rem]"
                          >
                            {faq.question}
                          </span>
                        </span>
                        <span
                          className={cn(
                            'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300',
                            isOpen
                              ? 'bg-flame-400 text-graphite-900'
                              : 'bg-graphite-900 text-white',
                          )}
                          aria-hidden="true"
                        >
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          key="panel"
                          id={`faq-panel-${id}`}
                          role="region"
                          aria-labelledby={`faq-trigger-${id}`}
                          initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                          exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.34, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-3xl px-6 pb-7 text-lg leading-relaxed text-graphite-100">
                            {faq.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </RevealItem>
                );
              })}
            </RevealGroup>

          </div>
        </div>
      </Container>
    </Section>
  );
}
