import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'whatsapp';
type Size = 'sm' | 'md' | 'lg';

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  fullWidth?: boolean;
}

const base =
  'group relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold tracking-tight transition duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60';

const sizes: Record<Size, string> = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-6 py-3 text-[0.95rem]',
  lg: 'px-7 py-3.5 text-base',
};

const variants: Record<Variant, string> = {
  primary: 'bg-graphite-900 text-white hover:bg-graphite-700',
  secondary: 'bg-ember-500 text-white hover:bg-ember-600',
  ghost: 'bg-white text-graphite-900 ring-1 ring-graphite-200 hover:ring-graphite-400',
  whatsapp: 'bg-[#25D366] text-white hover:bg-[#1fbe5a]',
};

function Inner({ children, iconLeft, iconRight }: Pick<CommonProps, 'children' | 'iconLeft' | 'iconRight'>) {
  return (
    <>
      {iconLeft ? <span className="shrink-0" aria-hidden="true">{iconLeft}</span> : null}
      <span className="relative">{children}</span>
      {iconRight ? (
        <span className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
          {iconRight}
        </span>
      ) : null}
    </>
  );
}

interface ButtonProps extends CommonProps {
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
  ariaBusy?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  iconLeft,
  iconRight,
  fullWidth,
  onClick,
  type = 'button',
  disabled,
  ariaLabel,
  ariaBusy,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-busy={ariaBusy}
      className={cn(base, sizes[size], variants[variant], fullWidth && 'w-full', className)}
    >
      <Inner iconLeft={iconLeft} iconRight={iconRight}>
        {children}
      </Inner>
    </button>
  );
}

interface LinkButtonProps extends CommonProps {
  href: string;
  external?: boolean;
  ariaLabel?: string;
}

export function LinkButton({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className,
  iconLeft,
  iconRight,
  fullWidth,
  external,
  ariaLabel,
}: LinkButtonProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(base, sizes[size], variants[variant], fullWidth && 'w-full', className)}
    >
      <Inner iconLeft={iconLeft} iconRight={iconRight}>
        {children}
      </Inner>
    </a>
  );
}
