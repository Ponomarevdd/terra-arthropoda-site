interface IconProps {
  className?: string;
  strokeWidth?: number;
}

/**
 * Pixel-calibrated sharp Phosphor-inspired stroke icons:
 * strokeLinecap="butt" and strokeLinejoin="miter" for crisp editorial corners.
 * ArrowUpRightIcon uses a viewBox ("50 48 152 152") with clean vertical headroom
 * while staying flush at the right stroke edge so link underlines stop right at the arrow tip.
 */
export function ArrowUpRightIcon({ className, strokeWidth = 19 }: IconProps) {
  return (
    <svg
      viewBox="50 48 152 152"
      overflow="visible"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <line
        x1="64"
        y1="192"
        x2="188"
        y2="68"
        stroke="currentColor"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        strokeWidth={strokeWidth}
      />
      <polyline
        points="88 64 192 64 192 168"
        fill="none"
        stroke="currentColor"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        strokeWidth={strokeWidth}
      />
    </svg>
  );
}

export function ArrowLeftIcon({ className, strokeWidth = 21 }: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="none" aria-hidden="true" className={className}>
      <line
        x1="216"
        y1="128"
        x2="48"
        y2="128"
        stroke="currentColor"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        strokeWidth={strokeWidth}
      />
      <polyline
        points="112 56 40 128 112 200"
        fill="none"
        stroke="currentColor"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        strokeWidth={strokeWidth}
      />
    </svg>
  );
}

export function ArrowRightIcon({ className, strokeWidth = 21 }: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="none" aria-hidden="true" className={className}>
      <line
        x1="40"
        y1="128"
        x2="208"
        y2="128"
        stroke="currentColor"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        strokeWidth={strokeWidth}
      />
      <polyline
        points="144 56 216 128 144 200"
        fill="none"
        stroke="currentColor"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        strokeWidth={strokeWidth}
      />
    </svg>
  );
}

export function CloseIcon({ className, strokeWidth = 21 }: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="none" aria-hidden="true" className={className}>
      <line
        x1="200"
        y1="56"
        x2="56"
        y2="200"
        stroke="currentColor"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        strokeWidth={strokeWidth}
      />
      <line
        x1="200"
        y1="200"
        x2="56"
        y2="56"
        stroke="currentColor"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        strokeWidth={strokeWidth}
      />
    </svg>
  );
}