import React from 'react';
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from './Icons';

export type PillIcon = 'none' | 'back' | 'close';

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
  className = '',
  ariaLabel,
}: LiquidGlassPillProps) {
  const iconNode =
    icon === 'back' ? (
      <ArrowLeftIcon className="ta-icon-left" />
    ) : icon === 'close' ? (
      <CloseIcon className="ta-icon-close" />
    ) : null;

  const content = (
    <>
      {iconNode}
      <span>{label}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={`ta-pill-btn ${className}`}
        aria-label={ariaLabel ?? label}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`ta-pill-btn ${className}`}
      aria-label={ariaLabel ?? label}
    >
      {content}
    </button>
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
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      style={style}
      className={`ta-circle-btn ${direction === 'prev' ? 'is-prev' : 'is-next'} ${className}`}
    >
      {direction === 'prev' ? (
        <ArrowLeftIcon strokeWidth={18} />
      ) : (
        <ArrowRightIcon strokeWidth={18} />
      )}
    </button>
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
}: FloatingGlassDockProps) {
  return (
    <div className="ta-glass-dock">
      <LiquidGlassPill label={label} href={href} icon={icon} />
    </div>
  );
}
