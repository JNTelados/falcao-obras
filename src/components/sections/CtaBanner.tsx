'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useMenosMovimento } from '@/lib/useMenosMovimento';
import { ArrowRight, Phone } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { COMPANY, telHref, whatsappHref } from '@/lib/site';
import { Container } from '@/components/ui/Container';
import { Button, LinkButton } from '@/components/ui/Button';
import { WhatsAppGlyph } from '@/components/ui/WhatsAppFloat';
import { Falcao } from '@/components/arte/Falcao';
import { scrollToSection } from '@/lib/utils';

/** Despedida em cor cheia: o falcão volta e pousa ao lado da chamada. */
export function CtaBanner() {
  const { t } = useI18n();
  const reduce = useMenosMovimento();
  const secao = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: secao, offset: ['start end', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], ['-130%', '0%']);
  const y = useTransform(scrollYProgress, [0, 0.6, 1], ['-30%', '16%', '0%']);
  const rotate = useTransform(scrollYProgress, [0, 0.6, 1], [14, -10, -5]);

  return (
    <section ref={secao} aria-labelledby="cta-title" className="relative overflow-hidden bg-flame-400 text-graphite-900">
      <Container size="wide" className="grid items-center gap-8 py-20 lg:min-h-[92vh] lg:grid-cols-12 lg:py-24">
        <div className="relative z-10 lg:col-span-7">
          <h2 id="cta-title" className="font-display text-[2.7rem] leading-[1] sm:text-7xl lg:text-[5.4rem]">
            {t.cta.title}
          </h2>
          <p className="mt-6 max-w-xl text-xl font-medium leading-snug">{t.cta.subtitle}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => scrollToSection('pedido')}
              iconRight={<ArrowRight className="h-5 w-5" />}
            >
              {t.cta.primary}
            </Button>
            <LinkButton href={whatsappHref()} external variant="primary" size="lg" iconLeft={<WhatsAppGlyph className="h-5 w-5" />}>
              {t.cta.secondary}
            </LinkButton>
            <a href={telHref(0)} className="inline-flex items-center gap-2 rounded-full px-3 py-3 font-display text-xl hover:text-ember-500">
              <Phone className="h-5 w-5" aria-hidden="true" />
              {COMPANY.phones[0].display}
            </a>
          </div>
        </div>
        <motion.div style={reduce ? { rotate: -5 } : { x, y, rotate }} className="pointer-events-none lg:col-span-5" aria-hidden="true">
          <Falcao contorno className="bater mx-auto h-auto w-[min(100%,26rem)] lg:-ml-10 lg:w-[128%] lg:max-w-none" />
        </motion.div>
      </Container>
    </section>
  );
}
