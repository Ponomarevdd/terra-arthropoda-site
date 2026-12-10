import React from 'react';
import { Glass } from 'glisse';
import 'glisse/styles.css';
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from './Icons';

export type PillIcon = 'none' | 'back' | 'close';

interface LiquidGlassPillProps {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: PillIcon;
  /**
   * "clear" lets rich photography refract vividly through the liquid glass rim;
   * "regular" adds subtle frosting for crisp legibility over pure white pages.
   */
  variant?: 'clear' | 'regular';
  /** Dark photo background beneath clear glass — uses crisp white label or high-contrast glass */
  surface?: 'light' | 'dark';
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
  surface = 'light',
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
    (surface === 'dark'
      ? 'rgba(255, 255, 255, 0.22)'
      : 'rgba(255, 255, 255, 0.62)');

  const content = (
    <>
      {iconNode}
      <span>{label}</span>
    </>
  );

  const innerClass = `ta-glass-pill-link ${surface === 'dark' ? 'is-dark-surface' : ''}`;

  return (
    <Glass
      variant={variant}
      interactive
      tint={resolvedTint}
      className={className}
      style={{
        borderRadius: 999,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {href ? (
        <a href={href} onClick={onClick} className={innerClass} aria-label={ariaLabel ?? label}>
          {content}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          className={innerClass}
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
      tint="rgba(255, 255, 255, 0.65)"
      className={className}
      style={{
        borderRadius: 999,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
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
  surface?: 'light' | 'dark';
}

/**
 * Standalone floating dock island for Astro pages (About, Gear).
 */
export function FloatingGlassDock({
  label,
  href,
  icon = 'back',
  variant = 'regular',
  surface = 'light',
}: FloatingGlassDockProps) {
  return (
    <div className="ta-glass-dock">
      <LiquidGlassPill
        label={label}
        href={href}
        icon={icon}
        variant={variant}
        surface={surface}
      />
    </div>
  );
}
