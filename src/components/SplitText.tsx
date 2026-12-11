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
 * ReactBits-style SplitText component (GSAP-driven char/word wave without hard bottom clipping).
 * Keeps natural word wrapping while allowing each letter/word to rise freely in open space.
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
            <span className={`inline-block will-change-transform ${unitClass} ${hiddenCls}`}>
              {word}
            </span>
            {wIdx < words.length - 1 ? ' ' : null}
          </React.Fragment>
        ))}
      </>
    );
  }

  // splitBy === 'chars': keep words unbroken, animate each character cleanly
  return (
    <>
      {words.map((word, wIdx) => (
        <React.Fragment key={wIdx}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, cIdx) => (
              <span
                key={cIdx}
                className={`inline-block will-change-transform ${unitClass} ${hiddenCls}`}
              >
                {char}
              </span>
            ))}
          </span>
          {wIdx < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </>
  );
}
