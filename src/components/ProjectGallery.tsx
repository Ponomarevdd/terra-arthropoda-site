import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { LocationCollection, MacroPhoto } from '../data/photos';
import { LiquidGlassPill } from './LiquidGlassPill';
import { PhotoLightbox } from './PhotoLightbox';

gsap.registerPlugin(ScrollTrigger);

interface ProjectGalleryProps {
  location: LocationCollection;
  backUrl: string;
}

export function ProjectGallery({ location, backUrl }: ProjectGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const pageRef = useRef<HTMLElement | null>(null);

  // Split 12 photos into 3 balanced columns preserving their global lightbox index
  const columns = useMemo(() => {
    const cols: Array<Array<{ photo: MacroPhoto; globalIndex: number }>> = [[], [], []];
    const perCol = Math.ceil(location.photos.length / 3);
    location.photos.forEach((photo, idx) => {
      const colIdx = Math.min(2, Math.floor(idx / perCol));
      cols[colIdx].push({ photo, globalIndex: idx });
    });
    return cols;
  }, [location.photos]);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.prj-head-anim',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.07,
          clearProps: 'transform',
        }
      );

      const cards = gsap.utils.toArray<HTMLElement>('.prj-photo-card');
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            delay: (i % 3) * 0.05,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [location.slug]);

  return (
    <main
      ref={pageRef}
      className="w-full bg-[#FFFFFF]"
      style={{ padding: '40px 12px 116px' }}
    >
      {/* Editorial project header aligned flush with the 12px masonry edge */}
      <header className="flex flex-col gap-[10px] px-1 pb-7">
        <h1
          className="prj-head-anim m-0 font-bold text-[#0B0B0B]"
          style={{
            fontSize: 48,
            lineHeight: 1.02,
            letterSpacing: '-0.03em',
          }}
        >
          {location.title}
        </h1>
        <p
          className="prj-head-anim m-0 font-normal"
          style={{
            fontSize: 15,
            lineHeight: 1.45,
            color: 'rgba(11, 11, 11, 0.64)',
            maxWidth: 720,
          }}
        >
          {location.description}
        </p>
      </header>

      {/* Bounded fullscreen 3-column masonry (tagged for Glisse Liquid Glass refraction) */}
      <section
        data-glisse-backdrop
        aria-label={`Фотографии проекта ${location.title}`}
        className="grid w-full grid-cols-3 items-start gap-[12px]"
      >
        {columns.map((col, colIdx) => (
          <div key={colIdx} className="flex flex-col gap-[12px]">
            {col.map(({ photo, globalIndex }) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(globalIndex)}
                className="prj-photo-card group relative block w-full overflow-hidden bg-[#F4F4F4] text-left"
                style={{
                  aspectRatio: photo.orientation === 'port' ? '4 / 5' : '3 / 2',
                  borderRadius: '0px',
                }}
                aria-label={`Открыть фото: ${photo.alt}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  crossOrigin="anonymous"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.032]"
                />
              </button>
            ))}
          </div>
        ))}
      </section>

      {/* Bottom Floating Glisse Liquid Glass Back Pill (hidden while lightbox is open) */}
      {lightboxIndex === null && (
        <div className="ta-glass-dock">
          <LiquidGlassPill
            label="Назад"
            href={backUrl}
            icon="back"
            variant="clear"
            surface="light"
            tint="rgba(255, 255, 255, 0.56)"
          />
        </div>
      )}

      {/* Fullscreen Lightbox */}
      <PhotoLightbox
        photos={location.photos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </main>
  );
}
