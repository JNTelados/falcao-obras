import type { ReactElement } from 'react';
import type { ServiceId } from '@/lib/site';

const N = '#1f2f68';
const V = '#d0231f';
const L = '#f28a24';
const A = '#fcbf1d';
const M = '#b9c1da';
const C = '#e9edf7';

/** Um objeto por serviço, todos em 160 x 160 e com a luz vindo da esquerda. */
const OBJETOS: Record<ServiceId, ReactElement> = {
  // Manómetro com válvula
  gas: (
    <>
      <path d="M12 118h136v22H12z" fill={L} />
      <path d="M12 118h136v7H12z" fill={A} />
      <path d="M8 110h18v38H8zM134 110h18v38h-18z" fill="#bd4a14" />
      <path d="M69 92h22v28H69z" fill={M} />
      <circle cx="80" cy="56" r="46" fill={N} />
      <circle cx="80" cy="56" r="36" fill="#fff" />
      <path d="M54 70a29 29 0 0 1 9-38" fill="none" stroke="#2f69dc" strokeWidth="7" />
      <path d="M66 30a29 29 0 0 1 32 2" fill="none" stroke={A} strokeWidth="7" />
      <path d="M101 35a29 29 0 0 1 5 35" fill="none" stroke={V} strokeWidth="7" />
      <path d="M77 59 62 38l21 17z" fill={N} />
      <circle cx="80" cy="57" r="6" fill={V} />
    </>
  ),
  // Torneira com gota
  aguas: (
    <>
      <path d="M8 58h24v44H8z" fill="#8b96b8" />
      <path d="M30 64h62c26 0 42 14 42 38v8h-28v-6c0-8-6-12-16-12H30z" fill={M} />
      <path d="M30 64h62c20 0 34 8 39 22-8-8-20-12-37-12H30z" fill={C} />
      <path d="M62 38h16v28H62z" fill="#8b96b8" />
      <rect x="34" y="22" width="72" height="18" rx="9" fill={V} />
      <rect x="38" y="25" width="50" height="5" rx="2.5" fill="#f2726b" />
      <path d="M120 118c9 13 14 19 14 26a14 14 0 0 1-28 0c0-7 5-13 14-26z" fill="#2f69dc" />
      <path d="M113 142a8 8 0 0 0 6 8" stroke="#bdd5ff" strokeWidth="4" fill="none" strokeLinecap="round" />
    </>
  ),
  // Colher de pedreiro e azulejo
  remodelacao: (
    <>
      <rect x="72" y="70" width="76" height="76" rx="5" fill="#fff" />
      <path d="M110 76c5 14 14 23 30 32-16 9-25 18-30 32-5-14-14-23-30-32 16-9 25-18 30-32z" fill={N} />
      <circle cx="110" cy="108" r="9" fill={A} />
      <path d="M10 100 62 26c6-8 16-6 20 3l16 45c3 8-3 13-10 11z" fill={M} />
      <path d="M10 100 62 26c4-5 9-6 13-4L36 93z" fill={C} />
      <path d="m84 40 18-16" stroke="#8b96b8" strokeWidth="9" strokeLinecap="round" />
      <path d="m104 24 26-14" stroke={V} strokeWidth="17" strokeLinecap="round" />
    </>
  ),
  // Rolo de pintura
  pintura: (
    <>
      <rect x="14" y="16" width="104" height="44" rx="10" fill={L} />
      <rect x="14" y="20" width="104" height="11" rx="5" fill={A} />
      <path d="M28 58v20c0 7 9 7 9 0V58M60 58v34c0 8 11 8 11 0V58" fill={L} />
      <path d="M118 38h22v44H84v22" fill="none" stroke="#8b96b8" strokeWidth="9" strokeLinejoin="round" />
      <rect x="72" y="100" width="24" height="52" rx="10" fill={N} />
      <rect x="77" y="105" width="6" height="40" rx="3" fill="#5a6ba8" />
    </>
  ),
  // Desentupidor
  esgotos: (
    <>
      <rect x="71" y="6" width="18" height="94" rx="9" fill={A} />
      <rect x="74" y="10" width="5" height="84" rx="2.5" fill="#ffe388" />
      <path d="M30 128c0-30 20-42 50-42s50 12 50 42z" fill={V} />
      <path d="M38 122c2-19 15-28 36-30-14 6-22 15-24 30z" fill="#f2726b" />
      <rect x="20" y="124" width="120" height="16" rx="8" fill="#8f1718" />
      <ellipse cx="80" cy="150" rx="46" ry="5" fill="#2f69dc" opacity=".45" />
    </>
  ),
  // Chave de grifo
  manutencao: (
    <g transform="rotate(38 80 80)">
      <rect x="66" y="62" width="28" height="92" rx="13" fill={V} />
      <rect x="71" y="70" width="7" height="74" rx="3.5" fill="#f2726b" />
      <circle cx="80" cy="140" r="6" fill="#fff" />
      <path d="M58 6h20v34H58z" fill={M} />
      <path d="M54 34h52v32H54z" fill="#8b96b8" />
      <path d="M82 0h30v13H94v14h18v13H82z" fill={C} />
      <path d="M94 13h4v14h-4zM74 12h4v24h-4z" fill={N} />
      <path d="M56 44h48M56 54h48" stroke={N} strokeWidth="4" />
    </g>
  ),
  // Sirene
  emergencia: (
    <>
      <path d="M22 34 8 26M30 18 22 5M138 34l14-8M130 18l8-13" stroke={A} strokeWidth="8" strokeLinecap="round" />
      <path d="M36 108V72a44 44 0 0 1 88 0v36z" fill={V} />
      <path d="M48 104V74c0-16 8-28 22-33-8 9-11 20-11 33v30z" fill="#ff8f88" />
      <path d="M80 58c12 13 17 20 17 30a17 17 0 0 1-34 0c0-10 5-17 17-30z" fill={A} />
      <rect x="22" y="104" width="116" height="22" rx="7" fill={N} />
      <rect x="12" y="124" width="136" height="22" rx="7" fill="#34416f" />
    </>
  ),
  // Prancheta com lupa
  avaliacao: (
    <>
      <rect x="18" y="18" width="98" height="130" rx="10" fill={L} />
      <rect x="28" y="32" width="78" height="106" rx="4" fill="#fff" />
      <rect x="46" y="8" width="42" height="24" rx="7" fill={N} />
      <path d="m38 56 6 6 10-12M38 82l6 6 10-12M38 108l6 6 10-12" stroke="#2f69dc" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M64 58h30M64 84h18" stroke={M} strokeWidth="6" strokeLinecap="round" />
      <circle cx="108" cy="98" r="27" fill="#dbe8ff" stroke={N} strokeWidth="10" />
      <path d="M94 92a16 16 0 0 1 12-10" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="m128 118 20 22" stroke={V} strokeWidth="15" strokeLinecap="round" />
    </>
  ),
};

export function Ferramenta({ id, className }: { id: ServiceId; className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      {OBJETOS[id]}
    </svg>
  );
}
