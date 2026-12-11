import React from 'react';

interface SplitTextProps {
  text: string;
  splitBy: 'chars' | 'words';
  /** Apply intro animation target classes (only on the origin card during intro). */
  animated: boolean;
  /** Hide units before GSAP mounts on SSR / first paint. */
  hiddenBeforeIntro: boolean;
  /** CSS class name GSAP targets for staggering (e.g. "ta-split-name" or "ta-split-bio"). */
  unitClass: string;
}

/**
 * ReactBits-inspired SplitText component (GSAP-driven masked char/word reveal).
 * Preserves natural word wrapping and includes vertical mask padding (`py-[0.16em] -my-[0.16em]`)
 * so Cyrillic descenders (д, р, у) and diacritics (ё, й) are never clipped.
 */
export function SplitText({
  text,
  splitBy,
  animated,
  hiddenBeforeIntro,
  unitClass,
}: SplitTextProps) {
  if (!animated) {
    return <>{text}</>;
  }

  const words = text.split(' ');
  const hiddenCls = hiddenBeforeIntro ? 'opacity-0' : '';

  if (splitBy === 'words') {
    return (
      <>
        {words.map((word, wIdx) => (
          <React.Fragment key={wIdx}>
            <span className="inline-block overflow-hidden py-[0.16em] -my-[0.16em] align-bottom">
              <span className={`inline-block will-change-transform ${unitClass} ${hiddenCls}`}>
                {word}
              </span>
            </span>
            {wIdx < words.length - 1 ? ' ' : null}
          </React.Fragment>
        ))}
      </>
    );
  }

  // splitBy === 'chars': keep words unbroken, mask each character cleanly
  return (
    <>
      {words.map((word, wIdx) => (
        <React.Fragment key={wIdx}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, cIdx) => (
              <span
                key={cIdx}
                className="inline-block overflow-hidden py-[0.16em] -my-[0.16em] align-bottom"
              >
                <span className={`inline-block will-change-transform ${unitClass} ${hiddenCls}`}>
                  {char}
                </span>
              </span>
            ))}
          </span>
          {wIdx < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </>
  );
}
