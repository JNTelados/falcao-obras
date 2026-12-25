import { useId } from 'react';
import { BIRD, BIRD_BODY, BIRD_EYE, BIRD_STOPS, BIRD_VIEWBOX, BIRD_WING } from '@/lib/logo-shapes';

/** Asa montada sobre a dobradiça: `.asa` recebe scaleY (1 = aberta para cima, -0.6 = para baixo). */
function Asa({ children }: { children: React.ReactNode }) {
  return (
    <g transform="translate(1105 815) rotate(-7)">
      <g className="asa">
        <g transform="rotate(7) translate(-1105 -815)">{children}</g>
      </g>
    </g>
  );
}

/**
 * O falcão da logo, com a asa separada do corpo para poder bater.
 * `contorno` põe um filete branco em volta (adesivo), para ler sobre qualquer cor.
 */
export function Falcao({
  className,
  contorno = false,
  tracado = false,
}: {
  className?: string;
  contorno?: boolean;
  tracado?: boolean;
}) {
  const id = useId().replace(/:/g, '');
  const fill = `url(#${id})`;
  return (
    <svg viewBox={BIRD_VIEWBOX} className={className} aria-hidden="true" overflow="visible">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="130" y1="260" x2="1420" y2="990">
          {BIRD_STOPS.map(([offset, color]) => (
            <stop key={offset} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
      </defs>
      {tracado ? (
        <path d={BIRD} pathLength={1} className="falcao-tracado" fill="none" stroke="#1f2f68" strokeWidth={7} />
      ) : null}
      <g className="falcao-cheio">
        {contorno ? (
          <g stroke="#fff" strokeWidth={34} strokeLinejoin="round" fill="#fff" className="falcao-contorno">
            <path d={BIRD_BODY} />
            <Asa>
              <path d={BIRD_WING} />
            </Asa>
          </g>
        ) : null}
        <path d={BIRD_BODY} fill={fill} />
        <Asa>
          <path d={BIRD_WING} fill={fill} />
        </Asa>
        <circle {...BIRD_EYE} fill="#fff" />
      </g>
    </svg>
  );
}
