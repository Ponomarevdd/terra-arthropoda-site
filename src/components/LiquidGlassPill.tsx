import React from 'react';
import { Glass } from 'glisse';
import 'glisse/styles.css';
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from './Icons';

export type PillIcon = 'none' | 'back' | 'close';

/**
 * Translucent milky-white Liquid Glass profile:
 * Optical refraction (Depth 0.55 · Bend 1.70 · Dispersion 1.40 · Zoom 1.29)
 * + elevated frost (--lg-blur: 10px) so the white glass is clearly legible yet translucent.
 */
const LIQUID_GLASS_VARS = {
  '--lg-glass-depth': '0.55',
  '--lg-glass-bend': '1.7',
  '--lg-glass-dispersion': '1.4',
  '--lg-glass-zoom': '1.29',
  '--lg-blur': '10px',
  '--lg-gain': '1.08',
  borderRadius: 999,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
} as React.CSSProperties;

interface LiquidGlassPillProps {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: PillIcon;
  variant?: 'clear' | 'regular';
  backdrop?: 'photo' | 'white';
  tint?: string;
  className?: string;
  ariaLabel?: string;
}

export function LiquidGlassPill({
  label,
  href,
  onClick,
  icon = 'none',
  variant = 'regular',
  backdrop = 'photo',
  tint,
  className = '',
  ariaLabel,
}: LiquidGlassPillProps) {
  const iconNode =
    icon === 'back' ? (
      <ArrowLeftIcon className="ta-icon-left" />
    ) : icon === 'close' ? (
      <CloseIcon className="ta-icon-close" />
    ) : null;

  const resolvedTint =
    tint ??
    (backdrop === 'white'
      ? 'rgba(244, 244, 247, 0.78)'
      : 'rgba(255, 255, 255, 0.58)');

  const content = (
    <>
      {iconNode}
      <span>{label}</span>
    </>
  );

  return (
    <Glass
      variant={variant}
      interactive
      tint={resolvedTint}
      className={`ta-liquid-glass ${backdrop === 'white' ? 'is-on-white' : ''} ${className}`}
      style={LIQUID_GLASS_VARS}
    >
      {href ? (
        <a
          href={href}
          onClick={onClick}
          className="ta-glass-pill-link"
          aria-label={ariaLabel ?? label}
        >
          {content}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          className="ta-glass-pill-link"
          aria-label={ariaLabel ?? label}
        >
          {content}
        </button>
      )}
    </Glass>
  );
}

interface LiquidGlassCircleButtonProps {
  direction: 'prev' | 'next';
  onClick: () => void;
  ariaLabel: string;
  className?: string;
  style?: React.CSSProperties;
}

export function LiquidGlassCircleButton({
  direction,
  onClick,
  ariaLabel,
  className = '',
  style,
}: LiquidGlassCircleButtonProps) {
  return (
    <Glass
      variant="regular"
      interactive
      tint="rgba(244, 244, 247, 0.78)"
      className={`ta-liquid-glass is-on-white ${className}`}
      style={{
        ...LIQUID_GLASS_VARS,
        ...style,
      }}
    >
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className={`ta-glass-circle-btn ${direction === 'prev' ? 'is-prev' : 'is-next'}`}
      >
        {direction === 'prev' ? (
          <ArrowLeftIcon strokeWidth={18} />
        ) : (
          <ArrowRightIcon strokeWidth={18} />
        )}
      </button>
    </Glass>
  );
}

interface FloatingGlassDockProps {
  label: string;
  href: string;
  icon?: PillIcon;
  variant?: 'clear' | 'regular';
  backdrop?: 'photo' | 'white';
}

export function FloatingGlassDock({
  label,
  href,
  icon = 'back',
  variant = 'regular',
  backdrop = 'white',
}: FloatingGlassDockProps) {
  return (
    <div className="ta-glass-dock">
      <LiquidGlassPill
        label={label}
        href={href}
        icon={icon}
        variant={variant}
        backdrop={backdrop}
      />
    </div>
  );
}
