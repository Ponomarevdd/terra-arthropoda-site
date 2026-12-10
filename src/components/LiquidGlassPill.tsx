import React from 'react';
import { Glass } from 'glisse';
import 'glisse/styles.css';
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from './Icons';

export type PillIcon = 'none' | 'back' | 'close';

/**
 * Custom Liquid Glass optical profile matching the user's Glisse tuning:
 * Depth 0.55 · Bend 1.70 · Dispersion 1.40 · Zoom 1.29 · Frost 2.0
 */
const LIQUID_GLASS_VARS = {
  '--lg-glass-depth': '0.55',
  '--lg-glass-bend': '1.7',
  '--lg-glass-dispersion': '1.4',
  '--lg-glass-zoom': '1.29',
  '--lg-blur': '2px',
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
  /**
   * "photo" sits over vivid photography (clearer dark-smoke tint);
   * "white" sits over pure white pages (slightly deeper smoke tint so crisp white text pops).
   */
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
  variant = 'clear',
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
      ? 'rgba(14, 14, 16, 0.50)'
      : 'rgba(14, 14, 16, 0.28)');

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
      className={`ta-liquid-glass ${className}`}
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
      variant="clear"
      interactive
      tint="rgba(14, 14, 16, 0.44)"
      className={`ta-liquid-glass ${className}`}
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

/**
 * Standalone floating dock island for Astro pages (About, Gear).
 */
export function FloatingGlassDock({
  label,
  href,
  icon = 'back',
  variant = 'clear',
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
