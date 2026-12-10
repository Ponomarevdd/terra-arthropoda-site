import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { LOCATIONS } from '../data/photos';
import { ArrowUpRightIcon } from './Icons';
import { LiquidGlassPill } from './LiquidGlassPill';

interface LocationsStageProps {
  homeUrl: string;
  baseGalleryUrl: string;
}

export function LocationsStage({ homeUrl, baseGalleryUrl }: LocationsStageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const heroCopyRef = useRef<HTMLDivElement | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const railListRef = useRef<HTMLElement | null>(null);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const bgRefs = useRef<Array<HTMLImageElement | null>>([]);
  const wheelLockRef = useRef(0);

  const active = LOCATIONS[activeIndex];
  const projectHref = `${baseGalleryUrl.replace(/\/+$/, '')}/${active.slug}/`;

  // Preload all 4 location hero photos on mount for instant transitions
  useEffect(() => {
    LOCATIONS.forEach((loc) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = loc.heroImage;
    });
  }, []);

  // Animate background cross-scale, title reveal, preview strip stagger, and gliding yellow rail bar
  useEffect(() => {
    const activeBg = bgRefs.current[activeIndex];
    if (activeBg) {
      gsap.fromTo(
        activeBg,
        { scale: 1.08 },
        { scale: 1.0, duration: 1.15, ease: 'power3.out' }
      );
    }

    if (heroCopyRef.current) {
      gsap.fromTo(
        heroCopyRef.current.children,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          ease: 'power3.out',
          stagger: 0.06,
          clearProps: 'transform',
        }
      );
    }

    if (stripRef.current) {
      gsap.fromTo(
        stripRef.current.children,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.56,
          ease: 'power3.out',
          stagger: 0.05,
          delay: 0.06,
          clearProps: 'transform',
        }
      );
    }

    const activeBtn = itemRefs.current[activeIndex];
    if (activeBtn && indicatorRef.current) {
      gsap.to(indicatorRef.current, {
        y: activeBtn.offsetTop + 6,
        height: Math.max(26, activeBtn.offsetHeight - 12),
        duration: 0.48,
        ease: 'power3.out',
      });
    }
  }, [activeIndex]);

  // Wheel + Keyboard (ArrowUp / ArrowDown / Escape) navigation
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const now = performance.now();
      if (now - wheelLockRef.current < 420) return;
      if (Math.abs(e.deltaY) < 18) return;
      wheelLockRef.current = now;
      setActiveIndex((prev) =>
        e.deltaY > 0
          ? (prev + 1) % LOCATIONS.length
          : (prev - 1 + LOCATIONS.length) % LOCATIONS.length
      );
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % LOCATIONS.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + LOCATIONS.length) % LOCATIONS.length);
      } else if (e.key === 'Escape') {
        window.location.href = homeUrl;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [homeUrl]);

  return (
    <main
      className="relative h-[100svh] w-screen overflow-hidden text-[#FFFFFF] transition-colors duration-700"
      style={{ backgroundColor: active.accentBg }}
    >
      {/* Full-bleed crossfading background photographs (Glisse refraction backdrop) */}
      <div data-glisse-backdrop className="absolute inset-0">
        {LOCATIONS.map((loc, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <img
              key={loc.slug}
              ref={(el) => {
                bgRefs.current[idx] = el;
              }}
              src={loc.heroImage}
              alt={loc.heroAlt}
              crossOrigin="anonymous"
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out will-change-transform"
              style={{
                opacity: isCurrent ? 1 : 0,
                objectPosition: loc.heroPosition ?? '50% 45%',
                pointerEvents: 'none',
              }}
            />
          );
        })}

        {/* Subtle bottom-only dark gradient so lower 3:2 thumbnails never blend into the photo */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2]"
          style={{
            height: '42%',
            background:
              'linear-gradient(180deg, rgba(8, 8, 7, 0) 0%, rgba(8, 8, 7, 0.24) 48%, rgba(8, 8, 7, 0.56) 100%)',
          }}
        />
      </div>

      {/* Lower-left Active Location Hero + Instant 3:2 Photo Strip + Branded Yellow CTA */}
      <section
        aria-label="Текущая локация"
        className="absolute z-10 flex flex-col"
        style={{
          left: 'clamp(44px, 3.2vw, 68px)',
          bottom: 'clamp(108px, 8.8vh, 138px)',
          maxWidth: 'clamp(760px, 54vw, 960px)',
          gap: 'clamp(22px, 1.8vw, 30px)',
        }}
      >
        <div ref={heroCopyRef} className="flex flex-col gap-3">
          <h1
            className="m-0 font-bold text-[#FFFFFF]"
            style={{
              fontSize: 'clamp(64px, 4.4vw, 84px)',
              lineHeight: 0.98,
              letterSpacing: '-0.03em',
            }}
          >
            {active.title}
          </h1>
          <p
            className="m-0 font-normal"
            style={{
              fontSize: 'clamp(15px, 1.02vw, 18px)',
              lineHeight: 1.45,
              color: 'rgba(255, 255, 255, 0.90)',
              maxWidth: 'clamp(480px, 34vw, 580px)',
            }}
          >
            {active.description}
          </p>
        </div>

        <div ref={stripRef} className="flex items-stretch gap-3">
          {active.previewPhotos.map((photo) => (
            <a
              key={photo.id}
              href={projectHref}
              className="group relative block overflow-hidden bg-white/10"
              style={{
                width: 'clamp(152px, 10.6vw, 198px)',
                aspectRatio: '3 / 2',
                borderRadius: '0px',
              }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                crossOrigin="anonymous"
                className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
              />
            </a>
          ))}

          <a
            href={projectHref}
            className="group flex flex-col justify-end bg-[#FFD900] text-[#0B0B0B] transition-colors duration-200 hover:bg-[#ffe133]"
            style={{
              width: 'clamp(152px, 10.6vw, 198px)',
              aspectRatio: '3 / 2',
              padding: 'clamp(16px, 1.25vw, 22px)',
              borderRadius: '0px',
            }}
          >
            <span className="ta-link-arrow">
              <span>Смотреть</span>
              <ArrowUpRightIcon />
            </span>
          </a>
        </div>
      </section>

      {/* Right-side minimal vertical location switcher (4 locations, gliding yellow bar) */}
      <aside
        aria-label="Переключение локаций"
        className="absolute top-1/2 z-10 -translate-y-1/2"
        style={{
          right: 'clamp(44px, 3.6vw, 80px)',
          width: 'clamp(260px, 18vw, 340px)',
        }}
      >
        <nav
          ref={railListRef}
          className="relative flex flex-col gap-1 pr-5"
          style={{ borderRight: '1px solid rgba(255, 255, 255, 0.30)' }}
        >
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 w-[3px] bg-[#FFD900]"
            style={{ right: -2, height: 36 }}
          />

          {LOCATIONS.map((loc, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={loc.slug}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="relative flex items-center justify-end text-right transition-colors duration-250"
                style={{
                  padding: isCurrent ? '13px 0' : '11px 0',
                  color: isCurrent ? '#FFFFFF' : 'rgba(255, 255, 255, 0.70)',
                }}
              >
                <span
                  className="transition-all duration-250"
                  style={{
                    fontSize: isCurrent
                      ? 'clamp(18px, 1.32vw, 23px)'
                      : 'clamp(16px, 1.12vw, 19.5px)',
                    fontWeight: isCurrent ? 700 : 500,
                    lineHeight: 1.25,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {loc.title}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Bottom Floating Glisse Liquid Glass Close Pill */}
      <div className="ta-glass-dock">
        <LiquidGlassPill
          label="Закрыть"
          href={homeUrl}
          icon="close"
          variant="regular"
          backdrop="photo"
        />
      </div>
    </main>
  );
}
