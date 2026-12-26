'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Plus, RotateCcw } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { EVENTO_PEDIDO, SERVICE_IDS, whatsappHref, type ServiceId } from '@/lib/site';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button, LinkButton } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { WhatsAppGlyph } from '@/components/ui/WhatsAppFloat';
import { Ferramenta } from '@/components/arte/Ferramentas';
import { cn } from '@/lib/utils';

/** Lugar de cada ferramenta na boca da caixa: posição (%), giro e altura à mostra. */
const LUGARES: Record<ServiceId, [number, number, number]> = {
  gas: [15, -10, 60],
  aguas: [30, 6, 66],
  remodelacao: [46, -7, 58],
  pintura: [62, 8, 70],
  esgotos: [77, -5, 62],
  manutencao: [22, 9, 98],
  emergencia: [54, -4, 104],
  avaliacao: [72, 7, 102],
};

/** O visitante escolhe serviços, eles caem na caixa, a tampa fecha e o pedido segue no WhatsApp. */
export function Pedido() {
  const { t } = useI18n();
  const [itens, setItens] = useState<ServiceId[]>([]);
  const [zona, setZona] = useState<number | null>(null);
  const [fechada, setFechada] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);

  const treme = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    caixa.current?.animate(
      [{ transform: 'none' }, { transform: 'translateY(7px) scaleY(.985)' }, { transform: 'translateY(-2px)' }, { transform: 'none' }],
      { duration: 280, delay: 430 },
    );
  }, []);

  const por = useCallback(
    (id: ServiceId) => {
      setFechada(false);
      setItens((v) => (v.includes(id) ? v : [...v, id]));
      treme();
    },
    [treme],
  );
  const trocar = (id: ServiceId) => (itens.includes(id) ? (setFechada(false), setItens(itens.filter((i) => i !== id))) : por(id));

  useEffect(() => {
    const ouvir = (e: Event) => por((e as CustomEvent<ServiceId>).detail);
    window.addEventListener(EVENTO_PEDIDO, ouvir);
    return () => window.removeEventListener(EVENTO_PEDIDO, ouvir);
  }, [por]);

  const zonas = [...t.location.travelFees, { region: t.pedido.zonaOutra, fee: t.pedido.consultar }];
  const texto = [
    t.pedido.mensagem,
    ...itens.map((id) => `• ${t.services.items[id].title}`),
    ...(zona === null ? [] : [`${t.pedido.zona} ${zonas[zona].region}`]),
  ].join('\n');

  return (
    <section id="pedido" aria-labelledby="pedido-title" className="relative overflow-hidden bg-graphite-900 pb-16 pt-24 text-white lg:pb-24 lg:pt-28">
      <Container size="wide">
        <SectionHeading
          eyebrow={t.pedido.eyebrow}
          title={t.pedido.title}
          subtitle={t.pedido.subtitle}
          tone="light"
          align="left"
          titleId="pedido-title"
        />

        <div className="mt-8 grid gap-6 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          {/* prateleira */}
          <ul className="grid grid-cols-2 content-start gap-2.5 lg:gap-2 lg:col-span-4 lg:grid-cols-1">
            {SERVICE_IDS.map((id) => {
              const on = itens.includes(id);
              return (
                <li key={id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => trocar(id)}
                    className={cn(
                      'group flex h-full w-full items-center gap-2.5 rounded-2xl p-2 pr-3 lg:p-1.5 lg:pr-3 text-left text-[0.92rem] font-semibold leading-tight transition-colors duration-200 sm:text-base',
                      on ? 'bg-white text-graphite-900' : 'bg-white/[0.06] text-white hover:bg-white/[0.12]',
                    )}
                  >
                    <span className="grid h-12 w-12 shrink-0 lg:h-11 lg:w-11 place-items-center rounded-xl bg-graphite-50">
                      <Ferramenta id={id} className="h-8 w-8" />
                    </span>
                    <span className="flex-1">{t.services.items[id].title}</span>
                    <span className="max-sm:hidden" aria-hidden="true">
                      {on ? <Check className="h-5 w-5" strokeWidth={3} /> : <Plus className="h-5 w-5 opacity-60" />}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* caixa de ferramentas */}
          <div className="flex items-end justify-center max-lg:order-first lg:sticky lg:top-24 lg:col-span-5 lg:h-[504px]" aria-hidden="true">
            <div ref={caixa} className={cn('caixa', fechada && 'fechada')}>
              <div className="caixa-fundo" />
              <div className="caixa-itens">
                {itens.map((id) => {
                  const [x, r, alt] = LUGARES[id];
                  return (
                    <div key={id} className="caixa-lugar" style={{ left: `${x}%`, bottom: `calc(100% - 100px + ${alt}px)`, rotate: `${r}deg`, zIndex: 120 - alt }}>
                      <div className="caixa-cai">
                        <Ferramenta id={id} className="h-full w-full" />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="caixa-frente">
                <span className="caixa-placa">
                  <Logo height={74} alt="" />
                </span>
              </div>
              <div className="caixa-tampa">
                <i />
              </div>
            </div>
          </div>

          {/* guia de serviço */}
          <div className="flex flex-col rounded-3xl bg-white p-6 text-graphite-900 lg:col-span-3">
            <h3 className="text-xl">{t.pedido.guia}</h3>
            <div aria-live="polite" className="mt-3">
              {itens.length ? (
                <ol className="grid gap-1.5 text-base font-semibold">
                  {itens.map((id, i) => (
                    <li key={id} className="flex gap-2.5 border-b border-graphite-200 pb-1.5">
                      <span className="tabular-nums text-ember-500">{i + 1}.</span>
                      {t.services.items[id].title}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-base text-graphite-600">{t.pedido.vazio}</p>
              )}
            </div>

            <fieldset className="mt-5">
              <legend className="text-[0.95rem] font-bold">{t.pedido.zona}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {zonas.map((z, i) => (
                  <button
                    key={z.region}
                    type="button"
                    aria-pressed={zona === i}
                    onClick={() => setZona(zona === i ? null : i)}
                    className={cn(
                      'rounded-full px-3.5 py-2 text-sm font-semibold transition-colors',
                      zona === i ? 'bg-graphite-900 text-white' : 'bg-white text-graphite-700 ring-1 ring-graphite-200 hover:ring-graphite-500',
                    )}
                  >
                    {z.region}
                  </button>
                ))}
              </div>
            </fieldset>

            <p className="mt-5 flex items-baseline justify-between gap-3 border-t border-graphite-200 pt-3">
              <span className="font-semibold">{t.pedido.deslocacao}</span>
              {zona === null ? null : <span className="font-display text-2xl text-ember-500">{zonas[zona].fee}</span>}
            </p>
            <p className="mt-2 text-sm leading-snug text-graphite-600">{t.pedido.nota}</p>

            <div className="mt-auto pt-6" aria-live="polite">
              {fechada ? (
                <>
                  <p className="text-lg font-bold leading-tight">{t.pedido.prontoTitulo}</p>
                  <p className="mb-4 mt-1 text-[0.95rem] text-graphite-600">{t.pedido.prontoTexto}</p>
                  <LinkButton href={whatsappHref(texto)} external variant="whatsapp" fullWidth iconLeft={<WhatsAppGlyph className="h-5 w-5" />}>
                    {t.pedido.enviar}
                  </LinkButton>
                  <button
                    type="button"
                    onClick={() => setFechada(false)}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 py-1 text-[0.95rem] font-semibold text-graphite-600 hover:text-graphite-900"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    {t.pedido.refazer}
                  </button>
                </>
              ) : (
                <Button
                  variant="secondary"
                  fullWidth
                  disabled={!itens.length}
                  onClick={() => setFechada(true)}
                  iconRight={<ArrowRight className="h-4 w-4" />}
                >
                  {t.pedido.fechar}
                </Button>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
