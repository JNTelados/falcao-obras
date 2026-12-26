'use client';

import {
  ArrowUp,
  Mail,
  MapPin,
  Phone,
  Clock,
} from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import {
  COMPANY,
  SERVICE_IDS,
  SECTION_IDS,
  mailHref,
  mapsHref,
  telHref,
  whatsappHref,
  type SectionId,
} from '@/lib/site';
import { scrollToSection } from '@/lib/utils';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  const navItems: SectionId[] = SECTION_IDS.filter((id) => id !== 'contacto');

  return (
    <footer className="relative overflow-hidden bg-graphite-900 text-graphite-100">
      <Container size="wide" className="relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Marca */}
          <div className="lg:col-span-4">
            <Logo variant="claro" height={104} />
            <p className="mt-6 max-w-sm text-base leading-relaxed text-graphite-200">
              {t.footer.about}
            </p>
            <p className="mt-4 font-display text-lg text-flame-400">
              “{COMPANY.tagline}”
            </p>
          </div>

          {/* Navegação */}
          <nav aria-label={t.footer.quickLinks} className="lg:col-span-2">
            <h3 className="text-base text-white">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-5 grid gap-2.5 text-base">
              {navItems.map((id) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(id)}
                    className="text-graphite-200 transition-colors duration-200 hover:text-flame-400"
                  >
                    {t.nav[id]}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Serviços */}
          <div className="lg:col-span-3">
            <h3 className="text-base text-white">
              {t.footer.servicesTitle}
            </h3>
            <ul className="mt-5 grid gap-2.5 text-base">
              {SERVICE_IDS.slice(0, 6).map((id) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection('servicos')}
                    className="text-left text-graphite-200 transition-colors duration-200 hover:text-flame-400"
                  >
                    {t.services.items[id].title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div className="lg:col-span-3">
            <h3 className="text-base text-white">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-5 grid gap-3.5 text-base">
              {COMPANY.phones.map((phone, i) => (
                <li key={phone.raw}>
                  <a
                    href={telHref(i)}
                    className="inline-flex items-start gap-3 text-graphite-100 transition-colors hover:text-flame-400"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-flame-400" aria-hidden="true" />
                    <span className="font-medium">{phone.display}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={mailHref()}
                  className="inline-flex items-start gap-3 text-graphite-200 transition-colors hover:text-flame-400"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-flame-400" aria-hidden="true" />
                  {COMPANY.email}
                </a>
              </li>
              <li>
                <a
                  href={mapsHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-3 text-graphite-200 transition-colors hover:text-flame-400"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-flame-400" aria-hidden="true" />
                  <span>
                    {COMPANY.address.street}
                    <br />
                    {COMPANY.address.postalCode} {COMPANY.address.locality}
                  </span>
                </a>
              </li>
              <li className="inline-flex items-start gap-3 text-graphite-200">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-flame-400" aria-hidden="true" />
                <span>
                  {t.location.weekdays}: 08:00 — 19:00
                  <br />
                  {t.location.saturday}: 09:00 — 14:00
                </span>
              </li>
            </ul>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1fbe5a]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>

        {/* Rodapé inferior */}
        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <LanguageSwitcher tone="light" />
            <p className="text-sm text-graphite-300">
              © {year} {COMPANY.legalName}. {t.footer.rights}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-graphite-300">
            <button
              type="button"
              onClick={() => scrollToSection('inicio')}
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 font-medium text-graphite-100 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:text-flame-400"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              {t.footer.backToTop}
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
