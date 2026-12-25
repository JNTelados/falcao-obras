/**
 * Ilustrações dos quatro cômodos da casa.
 * Todas usam a mesma escala (viewBox -700 0 1400 560, chão em y = 520) e os canos
 * saem pelas bordas na mesma altura, para continuarem dentro das paredes.
 */
const N = '#1f2f68';
const V = '#d0231f';
const VE = '#8f1718';
const L = '#f28a24';
const A = '#fcbf1d';
const CR = '#fff7e8';
const CZ = '#b9c1da';
const COBRE = '#c9672b';
const FRIA = '#2f69dc';

const SVG = {
  viewBox: '-700 0 1400 560',
  className: 'comodo-arte',
  'aria-hidden': true,
  overflow: 'visible',
} as const;

/** Cano com brilho em cima. */
function Cano({ d, cor, w = 13 }: { d: string; cor: string; w?: number }) {
  return (
    <g fill="none" strokeLinejoin="round">
      <path d={d} stroke={cor} strokeWidth={w} />
      <path d={d} stroke="#fff" strokeOpacity=".38" strokeWidth={w * 0.26} transform={`translate(0 ${-w * 0.2})`} />
    </g>
  );
}

function Chama({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0-92C16-62 27-44 27-22a27 25 0 0 1-54 0c0-22 11-40 27-70z" fill={FRIA} />
      <path d="M0-58c9 17 15 26 15 39a15 15 0 0 1-30 0c0-13 6-22 15-39z" fill="#8fb8ff" />
      <path d="M0-30c5 9 8 13 8 19a8 8 0 0 1-16 0c0-6 3-10 8-19z" fill="#fff" />
    </g>
  );
}

export function Cozinha() {
  return (
    <svg {...SVG}>
      {/* azulejo atrás do balcão */}
      <g stroke="#e5a312" strokeWidth="3" opacity=".55">
        <path d="M-4000 206H4000M-4000 268H4000" />
        {Array.from({ length: 42 }, (_, i) => (
          <path key={i} d={`M${-1300 + i * 62} 206V330`} />
        ))}
      </g>
      {/* gás chegando: amarelo, com válvula e manómetro */}
      <Cano d="M-4000 238H-252V336" cor={L} w={15} />
      <g transform="translate(-338 238)">
        <rect x="-20" y="-14" width="40" height="28" rx="5" fill="#bd4a14" />
        <rect x="-4" y="-30" width="8" height="20" fill="#7c3013" />
        <rect x="-34" y="-40" width="68" height="13" rx="6.5" fill={V} />
      </g>
      <g transform="translate(-252 206)">
        <path d="M-5 0h10v30H-5z" fill="#bd4a14" />
        <circle r="31" cy="-18" fill={N} />
        <circle r="24" cy="-18" fill="#fff" />
        <path d="M-16-8A19 19 0 0 1 6-36" stroke={FRIA} strokeWidth="5" fill="none" />
        <path d="M10-34A19 19 0 0 1 16-8" stroke={V} strokeWidth="5" fill="none" />
        <path data-ponteiro d="M-2-18 0-36 2-18z" fill={N} stroke={N} strokeWidth="2" />
        <circle r="4" cy="-18" fill={V} />
      </g>
      {/* esquentador: aquece a água que segue para o banheiro */}
      <Cano d="M236 214V270H4000" cor={COBRE} w={12} />
      <Cano d="M276 214V292H4000" cor={FRIA} w={12} />
      <path d="M257 30V-2q0-16 16-16h34" stroke={CZ} strokeWidth="26" fill="none" />
      <path d="M249 30V-4q0-22 22-22h36" stroke="#e9edf7" strokeWidth="6" fill="none" />
      <rect x="304" y="-40" width="12" height="44" rx="4" fill="#8b96b8" />
      <rect x="196" y="22" width="122" height="196" rx="14" fill="#fff" />
      <path d="M298 22h6a14 14 0 0 1 14 14v168a14 14 0 0 1-14 14h-6z" fill="#dfe4f1" />
      <rect x="216" y="42" width="70" height="26" rx="5" fill={N} />
      <text x="251" y="62" textAnchor="middle" fontSize="19" fontWeight="700" fill={A} fontFamily="monospace">
        42°
      </text>
      <rect x="220" y="104" width="62" height="58" rx="10" fill={N} />
      <g data-fogo>
        <Chama x={236} y={158} s={0.42} />
        <Chama x={266} y={158} s={0.42} />
        <Chama x={251} y={158} s={0.5} />
      </g>
      <circle cx="233" cy="190" r="10" fill={V} />
      <circle cx="269" cy="190" r="10" fill={CZ} />
      {/* balcão e armários */}
      <path d="M-4000 352H4000V506H-4000z" fill={N} />
      <path d="M-4000 506H4000V522H-4000z" fill="#16224f" />
      {[-860, -700, -540, -380, 180, 340, 500, 660, 820].map((x) => (
        <g key={x}>
          <rect x={x + 10} y="366" width="140" height="128" rx="6" fill="#28376f" />
          <rect x={x + 58} y="378" width="44" height="8" rx="4" fill={A} />
        </g>
      ))}
      <path d="M-4000 332H4000V354H-4000z" fill={CR} />
      <path d="M-4000 350H4000V356H-4000z" fill="#e3cfa6" />
      {/* fogão */}
      <rect x="-170" y="326" width="340" height="184" rx="8" fill="#fff" />
      <path d="M142 326h20a8 8 0 0 1 8 8v168a8 8 0 0 1-8 8h-20z" fill="#dfe4f1" />
      <rect x="-170" y="322" width="340" height="14" rx="5" fill={N} />
      {[-128, -76, 76, 128].map((x) => (
        <g key={x} transform={`translate(${x} 358)`}>
          <circle r="13" fill={V} />
          <path d="M-2-11h4v11h-4z" fill="#fff" />
        </g>
      ))}
      <rect x="-34" y="348" width="68" height="20" rx="4" fill={N} />
      <rect x="-140" y="384" width="270" height="9" rx="4.5" fill={CZ} />
      <rect x="-140" y="404" width="270" height="86" rx="9" fill={N} />
      <rect data-brilho x="-128" y="414" width="246" height="66" rx="5" fill={L} />
      <path d="M-128 458H118" stroke={N} strokeWidth="4" />
      <path d="M-52 456c2-34 90-34 92 0z" fill={VE} />
      {/* bocas */}
      <path d="M-134 312h116M18 312h132" stroke="#16224f" strokeWidth="10" strokeLinecap="round" />
      <path d="M-118 312v12M-34 312v12M34 312v12M134 312v12" stroke="#16224f" strokeWidth="8" />
      {/* a chama azul que o falcão acende */}
      <g data-fogo>
        <Chama x={48} y={314} s={0.72} />
        <Chama x={120} y={314} s={0.72} />
        <Chama x={66} y={314} s={0.95} />
        <Chama x={102} y={314} s={0.95} />
        <Chama x={84} y={314} s={1.25} />
      </g>
      <g data-fogo>
        {[-112, -94, -76, -58, -40].map((x) => (
          <Chama key={x} x={x} y={318} s={0.24} />
        ))}
      </g>
      {/* panela */}
      <path d="M-142 222h132v62a16 16 0 0 1-16 16h-100a16 16 0 0 1-16-16z" fill={V} />
      <path d="M-134 222h20v60c0 8 4 14 10 18h-12a18 18 0 0 1-18-18z" fill="#f2726b" />
      <path d="M-160 236h20v13h-20zM-12 236h20v13h-20z" fill={VE} />
      <path d="M-148 222c0-18 28-28 72-28s72 10 72 28z" fill={VE} />
      <circle cx="-76" cy="188" r="10" fill={N} />
      <g data-vapor fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round">
        <path d="M-104 168c-14-18 14-28 0-48" />
        <path d="M-74 160c-14-18 14-28 0-48" />
        <path d="M-44 168c-14-18 14-28 0-48" />
      </g>
      {/* chão em xadrez */}
      <path d="M-4000 520H4000V600H-4000z" fill={CR} />
      {Array.from({ length: 24 }, (_, i) => (
        <path key={i} d={`M${-1200 + i * 100} 520h50l-12 40h-54z`} fill={N} opacity=".9" />
      ))}
    </svg>
  );
}

export function Banho() {
  return (
    <svg {...SVG}>
      {/* azulejos */}
      <path d="M-4000 196H4000V520H-4000z" fill="#dbe8ff" />
      <path d="M-4000 184H4000V200H-4000z" fill={N} />
      <g stroke="#a9c6fb" strokeWidth="3">
        <path d="M-4000 250H4000M-4000 304H4000M-4000 358H4000M-4000 412H4000M-4000 466H4000" />
        {Array.from({ length: 48 }, (_, i) => (
          <path key={i} d={`M${-1290 + i * 54} 200V520`} />
        ))}
      </g>
      {/* janela */}
      <g transform="translate(258 214)">
        <rect x="-62" y="-14" width="124" height="112" rx="8" fill="#fff" />
        <rect x="-52" y="-4" width="104" height="92" rx="4" fill={A} />
        <circle cx="18" cy="34" r="22" fill="#fff1c4" />
        <path d="M-52 62c24-22 46-12 62 0s30 6 42-4v30H-52z" fill={L} />
        <path d="M-4-4h8v92h-8z" fill="#fff" />
      </g>
      {/* canos vindos da parede e coluna do chuveiro */}
      <Cano d="M-4000 292H-262V268" cor={FRIA} w={12} />
      <Cano d="M-4000 270H-236V36H-120V56" cor={COBRE} w={12} />
      <rect x="-288" y="254" width="78" height="30" rx="8" fill={CZ} />
      <circle cx="-268" cy="269" r="13" fill={V} />
      <circle cx="-230" cy="269" r="13" fill={FRIA} />
      <path d="M-156 78c0-18 16-26 36-26s36 8 36 26z" fill={CZ} />
      <rect x="-160" y="76" width="80" height="10" rx="5" fill="#8b96b8" />
      {/* fuga que o falcão encontra */}
      <g data-fuga stroke={FRIA} strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M-352 262c-6-26-22-40-40-44M-346 260c2-24-2-42-14-60M-340 262c8-22 22-34 38-38M-350 280c-8 20-20 32-34 38M-342 282c6 20 16 32 30 40" />
      </g>
      <g data-remendo>
        <rect x="-370" y="256" width="48" height="28" rx="6" fill={N} />
        <path d="M-358 250v40M-334 250v40" stroke={A} strokeWidth="7" strokeLinecap="round" />
      </g>
      {/* água */}
      <g data-agua stroke="#5a91f7" strokeWidth="6" strokeLinecap="round" strokeDasharray="26 20">
        {[-150, -135, -120, -105, -90].map((x, i) => (
          <path key={x} d={`M${x} ${92 + (i % 2) * 8}L${x + (x + 120) * 0.5} 345`} />
        ))}
      </g>
      {/* banheira */}
      <path d="M178 496v40" stroke={CZ} strokeWidth="18" />
      <path d="M-196 500c-10 8-14 14-14 22h34l12-22zM170 500c10 8 14 14 14 22h-34l-12-22z" fill={L} />
      <path d="M-236 346h464c4 90-30 162-96 162h-272c-66 0-100-72-96-162z" fill="#fff" />
      <path d="M130 346h98c4 90-30 162-96 162H98c56-20 72-90 32-162z" fill="#dfe4f1" />
      <rect x="-256" y="334" width="504" height="22" rx="11" fill="#fff" />
      <path d="M-250 350h490a11 11 0 0 1-6 6h-478a11 11 0 0 1-6-6z" fill={CZ} />
      {/* espuma */}
      <g data-espuma fill="#fff" stroke="#bdd5ff" strokeWidth="3">
        {[
          [-196, 328, 20], [-164, 318, 27], [-126, 324, 22], [-92, 314, 29], [-52, 322, 23], [-20, 326, 18],
          [150, 326, 20], [182, 318, 26], [214, 328, 18],
        ].map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} />
        ))}
      </g>
      {/* pato */}
      <g data-pato>
        <path d="M44 306c0-8 8-10 20-8 16 3 22-2 26-10 24 4 32 44-2 50H64c-16-2-22-18-20-32z" fill={A} />
        <circle cx="98" cy="276" r="21" fill={A} />
        <path d="M116 272l20 6-19 10z" fill={L} />
        <circle cx="104" cy="270" r="4" fill={N} />
        <path d="M60 312c12 10 26 8 32-4" stroke={L} strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
      {/* toalha */}
      <path d="M330 226h120" stroke={N} strokeWidth="9" strokeLinecap="round" />
      <path d="M348 226h72v128h-72z" fill={V} />
      <path d="M348 320h72v12h-72z" fill="#fff" />
      <path d="M-4000 520H4000V600H-4000z" fill={N} />
      <path d="M-4000 520H4000V530H-4000z" fill="#34416f" />
    </svg>
  );
}

function Azulejo({ x, y }: { x: number; y: number }) {
  return (
    <g data-azulejo style={{ transformOrigin: `${x + 40}px ${y + 40}px` }}>
      <rect x={x + 1.5} y={y + 1.5} width="77" height="77" rx="3" fill="#fff" />
      <g transform={`translate(${x + 40} ${y + 40})`} fill={N}>
        <path d="M0-31C5-15 15-5 31 0 15 5 5 15 0 31-5 15-15 5-31 0-15-5-5-15 0-31z" />
        <path d="M-38-38h17c0 10-7 17-17 17zM38-38v17c-10 0-17-7-17-17zM38 38H21c0-10 7-17 17-17zM-38 38V21c10 0 17 7 17 17z" fill={FRIA} />
        <circle r="8" fill={A} />
      </g>
    </g>
  );
}

export function Obra() {
  const colunas = [-280, -200, -120, -40, 40, 120, 200];
  return (
    <svg {...SVG}>
      {/* reboco aberto: tijolo à vista */}
      <path
        d="M-430 520 -418 396l-26-70 34-86-12-78 66-40 88 16 92-40 118 26 96-30 104 32 78-12 40 74-20 92 34 80-26 74 14 86z"
        fill={VE}
      />
      <clipPath id="reboco">
        <path d="M-430 520 -418 396l-26-70 34-86-12-78 66-40 88 16 92-40 118 26 96-30 104 32 78-12 40 74-20 92 34 80-26 74 14 86z" />
      </clipPath>
      <g clipPath="url(#reboco)">
        {Array.from({ length: 15 }, (_, r) =>
          Array.from({ length: 13 }, (_, c) => (
            <rect
              key={`${r}-${c}`}
              x={-480 + c * 78 + (r % 2) * 39}
              y={70 + r * 31}
              width="72"
              height="25"
              rx="2"
              fill={(r * 5 + c * 3) % 7 === 0 ? '#c9512a' : (r + c) % 3 ? '#b5401f' : '#a93a1d'}
            />
          )),
        )}
      </g>
      {/* o que a parede esconde */}
      <path d="M178-900V120M60-900V120" stroke="#b31b1a" strokeWidth="16" />
      <Cano d="M178 92V430H4000" cor="#8b96b8" w={18} />
      <Cano d="M-140 520V200H60V84" cor={L} w={13} />
      <Cano d="M-60 520V340H4000" cor={FRIA} w={11} />
      {[4, 3, 2, 1].map((r) => colunas.map((x) => <Azulejo key={`${r}-${x}`} x={x} y={120 + r * 80 - 0} />))}
      {/* escada */}
      <g strokeLinecap="round">
        <path d="M-396 518-352 96M-268 518-312 96" stroke={L} strokeWidth="15" />
        <path d="M-386 440h110M-379 370h96M-372 300h82M-365 230h68M-358 160h52" stroke={A} strokeWidth="12" />
      </g>
      {/* saco de cimento, balde e capacete */}
      <path d="M306 410c-8 34-10 76-2 110h124c8-34 6-76-2-110z" fill={CR} />
      <path d="M302 398h128l-6 18H308z" fill="#e3cfa6" />
      <rect x="318" y="442" width="96" height="42" rx="4" fill={N} />
      <text x="366" y="470" textAnchor="middle" fontSize="20" fontWeight="700" fill="#fff" fontFamily="var(--fonte-texto)">
        25 KG
      </text>
      <g transform="translate(366 398)">
        <path d="M-46 0a46 42 0 0 1 92 0z" fill={A} />
        <path d="M-10-41h20V0h-20z" fill={L} />
        <rect x="-58" y="-6" width="116" height="12" rx="6" fill={A} />
      </g>
      <g transform="translate(236 520)">
        <path d="M-40-62h80l-10 62h-60z" fill={N} />
        <ellipse cy="-62" rx="40" ry="9" fill={CZ} />
        <path d="M-40-62C-34-112 34-112 40-62" stroke="#8b96b8" strokeWidth="5" fill="none" />
        <path d="m6-66 22-56" stroke={V} strokeWidth="11" strokeLinecap="round" />
      </g>
      <path d="M-4000 520H4000V600H-4000z" fill="#662a14" />
      <path d="M-4000 520H4000V530H-4000z" fill="#8a3f1d" />
    </svg>
  );
}

export function Sala() {
  return (
    <svg {...SVG}>
      {/* tapete e chão */}
      <path d="M-4000 520H4000V600H-4000z" fill="#7c3013" />
      <path d="M-4000 520H4000V529H-4000z" fill="#a34a1c" />
      {/* planta */}
      <g>
        <path d="M-394 520c0-90 8-140 16-196" stroke="#1f6b4a" strokeWidth="8" fill="none" />
        <path d="M-380 400c-60-10-78-48-76-86 44 6 76 34 76 86zM-378 372c50-14 74-54 66-96-44 10-72 46-66 96zM-378 330c-36-20-46-56-30-92 32 18 44 52 30 92z" fill="#2c8a5f" />
        <path d="M-430 446h84l-12 74h-60z" fill="#fff" />
        <path d="M-434 440h92v16h-92z" fill={A} />
      </g>
      {/* candeeiro */}
      <path d="M300 520V222" stroke={CR} strokeWidth="9" />
      <rect x="262" y="508" width="76" height="14" rx="7" fill={N} />
      <path d="M262 150h76l26 86H236z" fill={A} />
      <path d="M276 160h16l-6 66h-28z" fill="#ffe388" />
      {/* sofá */}
      <rect x="-214" y="330" width="428" height="140" rx="30" fill={V} />
      <path d="M-196 352h188v78h-188zM8 352h188v78H8z" fill="#e2453d" />
      <rect x="-250" y="376" width="66" height="124" rx="26" fill={VE} />
      <rect x="184" y="376" width="66" height="124" rx="26" fill={VE} />
      <rect x="-190" y="424" width="380" height="72" rx="14" fill={V} />
      <path d="M-2 428h4v62h-4z" fill={VE} />
      <path d="M-206 498h22v24h-22zM184 498h22v24h-22z" fill={N} />
      <rect x="-160" y="366" width="78" height="70" rx="12" fill={CR} transform="rotate(-9 -120 400)" />
      <rect x="86" y="368" width="74" height="68" rx="12" fill={A} transform="rotate(10 124 402)" />
      {/* lata de tinta */}
      <g transform="translate(430 520)">
        <path d="M-36-70h72V0h-72z" fill={CR} />
        <ellipse cy="-70" rx="36" ry="9" fill={L} />
        <path d="M-36-46h72v26h-72z" fill={L} />
        <path d="M18-70c0 20 12 14 12 40" stroke={L} strokeWidth="10" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}
