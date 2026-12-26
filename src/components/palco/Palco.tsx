'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { whatsappHref } from '@/lib/site';
import { scrollToSection } from '@/lib/utils';
import { Button, LinkButton } from '@/components/ui/Button';
import { WhatsAppGlyph } from '@/components/ui/WhatsAppFloat';
import { Falcao } from '@/components/arte/Falcao';
import { Banho, Cozinha, Obra, Sala } from './Comodos';
import { iniciarPalco } from './motor';
import './palco.css';

/** Título em duas linhas; `--n` (letras) define o tamanho para ele encher a tela. */
function Titulo({ linhas, className = '' }: { linhas: [string, string]; className?: string }) {
  const juntas = linhas.join(' ').length;
  const maior = Math.max(linhas[0].length, linhas[1].length);
  return (
    <span className={`letreiro ${className}`} style={{ '--n1': juntas, '--n2': maior } as CSSProperties}>
      {linhas.map((linha, i) => (
        <span key={i} className="mascara">
          <span>{linha}</span>{' '}
        </span>
      ))}
    </span>
  );
}

/**
 * Abertura do site: o falcão atravessa uma casa em corte, cômodo a cômodo,
 * e no fim a câmera recua e mostra a casa inteira.
 */
export function Palco() {
  const { t } = useI18n();
  const raiz = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!raiz.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    return iniciarPalco(raiz.current);
  }, []);

  const { comodos } = t.palco;

  return (
    <section id="inicio" ref={raiz} className="palco" aria-labelledby="hero-title">
      <div className="palco-tela">
        <div className="mundo-recorte">
          <div className="mundo">
            <div className="telhado" aria-hidden="true">
              <i className="chamine" />
              <i className="telhas" />
              <i className="frontao" />
              <i className="oculo" />
            </div>
            <div className="casca" aria-hidden="true" />

            <div className="comodo c-cozinha" data-cena data-de="0.15" data-ate="0.33">
              <h2>
                <Titulo linhas={comodos.cozinha.titulo} />
              </h2>
              <p className="comodo-texto">{comodos.cozinha.texto}</p>
              <Cozinha />
            </div>

            <div className="comodo c-banho" data-cena data-de="0.325" data-ate="0.5">
              <h2>
                <Titulo linhas={comodos.banho.titulo} />
              </h2>
              <p className="comodo-texto">{comodos.banho.texto}</p>
              <Banho />
            </div>

            <div className="comodo c-obra" data-cena data-de="0.495" data-ate="0.665">
              <h2>
                <Titulo linhas={comodos.obra.titulo} />
              </h2>
              <p className="comodo-texto">{comodos.obra.texto}</p>
              <Obra />
            </div>

            <div className="comodo c-sala" data-cena data-de="0.655" data-ate="0.85">
              <h2>
                <Titulo linhas={comodos.sala.titulo} />
              </h2>
              <p className="comodo-texto">{comodos.sala.texto}</p>
              {/* a mesma parede, já pintada: o rolo revela esta camada */}
              <div className="sala-tinta" aria-hidden="true">
                <Titulo linhas={comodos.sala.titulo} />
                <p className="comodo-texto">{comodos.sala.texto}</p>
              </div>
              <div className="sala-rolo" aria-hidden="true">
                <i />
              </div>
              <Sala />
            </div>

            {/* entre os cômodos: tijolo e os canos que continuam de um lado para o outro */}
            <div className="parede-v" aria-hidden="true">
              <i className="cano cobre" />
              <i className="cano fria" />
              <i className="cano agua-obra" />
              <i className="cano esgoto" />
            </div>
            <div className="laje" aria-hidden="true">
              <i className="cano-v esgoto" />
              <i className="cano-v gas" />
            </div>
            <div className="terra" aria-hidden="true" />
          </div>
        </div>

        <canvas className="fx" aria-hidden="true" />

        <h1 id="hero-title" className="hero-titulo">
          <Titulo linhas={t.palco.hero} className="letreiro-hero" />
          <span className="mascara hero-sub">
            <span>{t.palco.heroSub}</span>
          </span>
        </h1>

        <div className="falcao-ator" aria-hidden="true">
          <Falcao contorno tracado />
        </div>

        <div className="hero-base">
          <div className="hero-texto">
            <p>{t.palco.casaTexto}</p>
            <div className="hero-botoes">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => scrollToSection('pedido')}
                iconRight={<ArrowRight className="h-5 w-5" />}
              >
                {t.hero.ctaPrimary}
              </Button>
              <LinkButton
                href={whatsappHref()}
                external
                variant="ghost"
                size="lg"
                iconLeft={<WhatsAppGlyph className="h-5 w-5 text-[#1fae54]" />}
              >
                {t.hero.ctaSecondary}
              </LinkButton>
            </div>
          </div>
          <button type="button" className="hero-pular" onClick={() => scrollToSection('servicos')}>
            {t.palco.pular}
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="palco-final">
          <h2>
            <Titulo linhas={t.palco.casa} />
          </h2>
        </div>
      </div>
    </section>
  );
}
