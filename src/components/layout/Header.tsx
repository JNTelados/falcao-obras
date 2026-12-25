'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMenosMovimento } from '@/lib/useMenosMovimento';
import { ArrowRight, Clock, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { COMPANY, SECTION_IDS, mailHref, mapsHref, telHref, whatsappHref, type SectionId } from '@/lib/site';
import { cn, scrollToSection } from '@/lib/utils';
import { EASE } from '@/lib/motion';
import { Button, LinkButton } from '@/components/ui/Button';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { Logo } from '@/components/ui/Logo';
import { WhatsAppGlyph } from '@/components/ui/WhatsAppFloat';

const NAV = SECTION_IDS.filter((id) => id !== 'inicio');

/** Menu em pílula: a logo sempre sobre branco, como na arte original. */
export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<SectionId>('inicio');
  const reduce = useMenosMovimento();

  // Destaca o link da secção visível.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id as SectionId);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Bloqueia o scroll com o menu aberto + fecha com Esc.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToSection(id), open ? 180 : 0);
  };

  return (
    <header data-site-header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 rounded-full bg-white pl-5 pr-2.5 shadow-lift sm:pl-7">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            go('inicio');
          }}
          className="shrink-0 rounded-lg transition-transform duration-300 hover:scale-[1.04]"
          aria-label={`${COMPANY.name} — ${t.nav.inicio}`}
        >
          <Logo height={46} />
        </a>

        <nav aria-label={t.nav.menu} className="hidden items-center xl:flex">
          {NAV.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => go(id)}
              aria-current={active === id ? 'true' : undefined}
              className={cn(
                'relative rounded-full px-3 py-2 text-[0.95rem] font-semibold transition-colors duration-200',
                active === id ? 'text-white' : 'text-graphite-700 hover:text-ember-500',
              )}
            >
              {active === id ? (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full bg-graphite-900"
                  transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
                />
              ) : null}
              <span className="relative">{t.nav[id]}</span>
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher tone="solid" />
          <a
            href={telHref(0)}
            className="hidden h-11 items-center gap-2 rounded-full px-3 text-[0.95rem] font-bold text-graphite-900 transition-colors hover:text-ember-500 md:inline-flex xl:hidden 2xl:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {COMPANY.phones[0].display}
          </a>
          <Button variant="secondary" size="sm" className="hidden sm:inline-flex" onClick={() => go('pedido')}>
            {t.nav.orcamento}
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? t.nav.close : t.nav.openMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-graphite-900 text-white transition-colors hover:bg-ember-500 xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-mobile"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="mx-auto mt-2 max-h-[calc(100svh-6.5rem)] max-w-7xl overflow-y-auto rounded-4xl bg-graphite-900 p-6 text-white shadow-lift xl:hidden"
          >
            <nav aria-label={t.nav.menu} className="grid sm:grid-cols-2">
              {NAV.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => go(id)}
                  className={cn(
                    'flex items-center justify-between py-2 text-left font-display text-[1.6rem] transition-colors',
                    active === id ? 'text-flame-400' : 'hover:text-flame-400',
                  )}
                >
                  {t.nav[id]}
                </button>
              ))}
            </nav>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              <Button
                variant="secondary"
                fullWidth
                className="hover:!bg-ember-600"
                onClick={() => go('pedido')}
                iconRight={<ArrowRight className="h-4 w-4" />}
              >
                {t.nav.orcamento}
              </Button>
              <LinkButton
                href={whatsappHref()}
                external
                variant="whatsapp"
                fullWidth
                iconLeft={<WhatsAppGlyph className="h-4 w-4" />}
              >
                {t.hero.ctaSecondary}
              </LinkButton>
            </div>
            <ul className="mt-5 grid gap-2.5 border-t border-white/15 pt-5 text-[0.95rem] text-graphite-200 sm:grid-cols-2">
              {COMPANY.phones.map((phone, i) => (
                <li key={phone.raw}>
                  <a href={telHref(i)} className="inline-flex items-center gap-2.5 hover:text-white">
                    <Phone className="h-4 w-4 text-flame-400" aria-hidden="true" />
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a href={mailHref()} className="inline-flex items-center gap-2.5 hover:text-white">
                  <Mail className="h-4 w-4 text-flame-400" aria-hidden="true" />
                  {COMPANY.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-flame-400" aria-hidden="true" />
                {t.location.weekdays}, 08:00–19:00
              </li>
              <li>
                <a href={mapsHref()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-white">
                  <MapPin className="h-4 w-4 text-flame-400" aria-hidden="true" />
                  {COMPANY.address.locality}, {COMPANY.address.region}
                </a>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
