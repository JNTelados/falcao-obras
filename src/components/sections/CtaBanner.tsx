'use client';

import { useRef } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { COMPANY, telHref, whatsappHref } from '@/lib/site';
import { useProgresso } from '@/lib/useProgresso';
import { Container } from '@/components/ui/Container';
import { Button, LinkButton } from '@/components/ui/Button';
import { WhatsAppGlyph } from '@/components/ui/WhatsAppFloat';
import { Falcao } from '@/components/arte/Falcao';
import { scrollToSection } from '@/lib/utils';

/** Despedida no mesmo amarelo claro da abertura: o falcão volta e pousa ao lado da chamada. */
export function CtaBanner() {
  const { t } = useI18n();
  const secao = useRef<HTMLElement>(null);
  useProgresso(secao, 1, 1);

  return (
    <section ref={secao} aria-labelledby="cta-title" className="relative overflow-hidden bg-[#ffedb8] text-graphite-900">
      <Container size="wide" className="grid items-center gap-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <h2 id="cta-title" className="font-display text-[2.2rem] leading-[1.1] sm:text-[3rem] lg:text-[3.2rem]">
            {t.cta.title}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">{t.cta.subtitle}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => scrollToSection('pedido')}
              iconRight={<ArrowRight className="h-5 w-5" />}
            >
              {t.cta.primary}
            </Button>
            <LinkButton
              href={whatsappHref()}
              external
              variant="ghost"
              size="lg"
              iconLeft={<WhatsAppGlyph className="h-5 w-5 text-[#1fae54]" />}
            >
              {t.cta.secondary}
            </LinkButton>
            <a href={telHref(0)} className="inline-flex items-center gap-2 rounded-full px-3 py-3 text-lg font-bold hover:text-ember-600">
              <Phone className="h-5 w-5" aria-hidden="true" />
              {COMPANY.phones[0].display}
            </a>
          </div>
        </div>
        <div
          className="pointer-events-none lg:col-span-5"
          style={{ transform: 'translateX(calc((1 - var(--p, 1)) * 70%)) rotate(calc(-5deg + (1 - var(--p, 1)) * 14deg))' }}
          aria-hidden="true"
        >
          <Falcao contorno className="bater mx-auto h-auto w-[min(100%,20rem)] lg:w-full" />
        </div>
      </Container>
    </section>
  );
}
