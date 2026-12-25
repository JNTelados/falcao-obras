'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useMenosMovimento } from '@/lib/useMenosMovimento';
import { useI18n } from '@/i18n/I18nProvider';
import { DIFFERENTIAL_IDS } from '@/lib/site';
import { Container, Section } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';
import { DIFFERENTIAL_ICONS } from '@/components/ui/icons';
import { Falcao } from '@/components/arte/Falcao';

export function Differentials() {
  const { t } = useI18n();
  const reduce = useMenosMovimento();

  // O cano enche conforme a rolagem; o falcão vai na ponta da água.
  const cano = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: cano, offset: ['start 0.85', 'end 0.55'] });
  const suave = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const cheio = useTransform(suave, (v) => Math.min(1, Math.max(0, v)));
  const ponta = useTransform(cheio, (v) => `${v * 100}%`);

  return (
    <Section id="diferenciais" className="overflow-hidden bg-aqua-500 text-white" labelledBy="diferenciais-title">
      <Container size="wide">
        <SectionHeading
          eyebrow={t.differentials.eyebrow}
          title={t.differentials.title}
          subtitle={t.differentials.subtitle}
          tone="light"
          align="left"
          titleId="diferenciais-title"
        />

        <RevealGroup as="ul" className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3" staggerChildren={0.07}>
          {DIFFERENTIAL_IDS.map((id) => {
            const item = t.differentials.items[id];
            const Icon = DIFFERENTIAL_ICONS[id];
            return (
              <RevealItem as="li" key={id} className="flex gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-flame-400 text-graphite-900">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl leading-tight">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-white/90">{item.text}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <div className="mt-20 lg:mt-28">
          <h3 className="font-display text-[2.1rem] leading-[1.06] sm:text-5xl lg:text-[3.6rem]">{t.process.title}</h3>
          <p className="mt-4 max-w-2xl text-lg text-white/90">{t.process.subtitle}</p>

          <div ref={cano} className="relative mt-14 lg:mt-28">
            {/* cano na horizontal (computador) */}
            <div className="absolute inset-x-0 top-0 hidden h-6 rounded-full bg-graphite-900 p-1.5 lg:block" aria-hidden="true">
              <motion.div className="h-full origin-left rounded-full bg-flame-400" style={{ scaleX: reduce ? 1 : cheio }} />
              <motion.div className="absolute inset-y-0 left-0" style={{ left: reduce ? '100%' : ponta }}>
                <Falcao contorno className="bater absolute bottom-2 right-0 h-24 w-auto max-w-none translate-x-1/3" />
              </motion.div>
            </div>
            {/* cano na vertical (celular) */}
            <div className="absolute inset-y-0 left-0 w-6 rounded-full bg-graphite-900 p-1.5 lg:hidden" aria-hidden="true">
              <motion.div className="h-full origin-top rounded-full bg-flame-400" style={{ scaleY: reduce ? 1 : cheio }} />
            </div>

            <ol className="grid gap-10 pl-14 lg:grid-cols-4 lg:gap-8 lg:pl-0 lg:pt-14">
              {t.process.steps.map((step, i) => (
                <li key={step.title} className="relative">
                  <span
                    className="absolute -left-14 top-0 grid h-12 w-12 -translate-x-3 place-items-center rounded-full border-4 border-graphite-900 bg-white font-display text-xl text-graphite-900 lg:-top-14 lg:left-0 lg:translate-x-0 lg:-translate-y-3"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <h4 className="font-display text-2xl leading-tight">{step.title}</h4>
                  <p className="mt-2 text-base leading-relaxed text-white/90">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </Section>
  );
}
