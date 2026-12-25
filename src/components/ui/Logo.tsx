import { cn } from '@/lib/utils';

type LogoVariant = 'logo' | 'claro' | 'falcao';

const SOURCES: Record<LogoVariant, { src: string; width: number; height: number }> = {
  /** Logo completa, para fundos claros. */
  logo: { src: '/brand/logo.svg', width: 2552, height: 1090 },
  /** Logo com "Falcão" em branco, para fundos escuros. */
  claro: { src: '/brand/logo-claro.svg', width: 2552, height: 1090 },
  /** Só o falcão. */
  falcao: { src: '/brand/falcao.svg', width: 1612, height: 1192 },
};

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  /** Altura renderizada em px. */
  height?: number;
  alt?: string;
}

/** Logo oficial da Falcão Gás (vetorial: nítida em qualquer tamanho). */
export function Logo({ variant = 'logo', className, height = 44, alt = 'Falcão Gás' }: LogoProps) {
  const source = SOURCES[variant];
  const w = Math.round((source.width / source.height) * height);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG não passa pelo otimizador
    <img
      src={source.src}
      alt={alt}
      width={w}
      height={height}
      className={cn('select-none', className)}
      style={{ width: w, height }}
      draggable={false}
    />
  );
}
