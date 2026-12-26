'use client';

import { Mail, ShieldCheck, Timer } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { COMPANY, mailHref, telHref, whatsappHref } from '@/lib/site';
import { Container, Section } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { WhatsAppGlyph } from '@/components/ui/WhatsAppFloat';
import { ContactForm } from './ContactForm';

export function Contact() {
  const { t } = useI18n();

  return (
    <Section id="contacto" className="bg-white" labelledBy="contacto-title">
      <Container size="wide">
        <SectionHeading
          align="left"
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
          titleId="contacto-title"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          <Reveal className="lg:col-span-5 lg:pt-8" delay={0.08}>
            <h3 className="text-xl leading-tight text-graphite-900">{t.contact.infoTitle}</h3>
            <p className="mt-2 text-base leading-relaxed text-graphite-600">{t.contact.infoText}</p>

            <ul className="mt-6 grid gap-2">
              {COMPANY.phones.map((phone, i) => (
                <li key={phone.raw}>
                  <a href={telHref(i)} className="font-display text-3xl leading-tight text-graphite-900 transition-colors hover:text-ember-500 sm:text-4xl">
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center gap-4 border-t border-graphite-200 pt-5 text-graphite-900 transition-colors hover:text-ember-500"
            >
              <WhatsAppGlyph className="h-7 w-7 shrink-0 text-[#1fae54]" />
              <span>
                <span className="block font-semibold">{t.contact.whatsappTitle}</span>
                <span className="block text-[0.95rem] text-graphite-600">{t.contact.whatsappText}</span>
              </span>
            </a>
            <a
              href={mailHref()}
              className="mt-5 flex items-center gap-4 break-all border-t border-graphite-200 pt-5 font-semibold text-graphite-900 transition-colors hover:text-ember-500"
            >
              <Mail className="mx-0.5 h-6 w-6 shrink-0 text-ember-500" aria-hidden="true" />
              {COMPANY.email}
            </a>

            <ul className="mt-5 grid gap-4 border-t border-graphite-200 pt-5 text-[0.95rem] leading-relaxed text-graphite-600">
              <li className="flex gap-4">
                <Timer className="mx-0.5 h-6 w-6 shrink-0 text-ember-500" aria-hidden="true" />
                {t.contact.responseTime}
              </li>
              <li className="flex gap-4">
                <ShieldCheck className="mx-0.5 h-6 w-6 shrink-0 text-ember-500" aria-hidden="true" />
                <span>
                  <span className="font-semibold text-graphite-900">{t.differentials.items.garantia.title}.</span>{' '}
                  {t.differentials.items.garantia.text}
                </span>
              </li>
            </ul>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
