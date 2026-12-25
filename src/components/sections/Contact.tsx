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
    <Section id="contacto" className="bg-canvas" labelledBy="contacto-title">
      <Container size="wide">
        <SectionHeading
          align="left"
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
          titleId="contacto-title"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          <Reveal className="flex flex-col rounded-4xl bg-aqua-500 p-7 text-white sm:p-9 lg:col-span-5" delay={0.08}>
            <h3 className="font-display text-3xl leading-tight">{t.contact.infoTitle}</h3>
            <p className="mt-2 text-lg leading-snug">{t.contact.infoText}</p>

            <ul className="mt-7 grid gap-1">
              {COMPANY.phones.map((phone, i) => (
                <li key={phone.raw}>
                  <a href={telHref(i)} className="font-display text-[2.4rem] leading-tight transition-colors hover:text-flame-400 sm:text-5xl">
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 flex items-center gap-4 rounded-3xl bg-white px-5 py-4 text-graphite-900 transition-transform duration-300 hover:-translate-y-1"
            >
              <WhatsAppGlyph className="h-9 w-9 shrink-0 text-[#1fae54]" />
              <span>
                <span className="block text-lg font-bold">{t.contact.whatsappTitle}</span>
                <span className="block text-[0.95rem] text-graphite-600">{t.contact.whatsappText}</span>
              </span>
            </a>
            <a href={mailHref()} className="mt-5 inline-flex items-center gap-3 break-all text-lg font-semibold hover:text-flame-400">
              <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
              {COMPANY.email}
            </a>

            <ul className="mt-auto grid gap-4 border-t-2 border-white/30 pt-6 text-base max-lg:mt-7">
              <li className="flex gap-3">
                <Timer className="mt-0.5 h-5 w-5 shrink-0 text-flame-400" aria-hidden="true" />
                <span className="font-semibold">{t.contact.responseTime}</span>
              </li>
              <li className="flex gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-flame-400" aria-hidden="true" />
                <span>
                  <span className="font-semibold">{t.differentials.items.garantia.title}.</span> {t.differentials.items.garantia.text}
                </span>
              </li>
            </ul>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
