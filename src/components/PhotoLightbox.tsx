import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { MacroPhoto } from '../data/photos';
import { LiquidGlassCircleButton, LiquidGlassPill } from './LiquidGlassPill';

interface PhotoLightboxProps {
  photos: MacroPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: PhotoLightboxProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [direction, setDirection] = useState<1 | -1 | 0>(0);

  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const current = isOpen ? photos[activeIndex] : null;

  const goPrev = () => {
    if (activeIndex === null) return;
    setDirection(-1);
    onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    if (activeIndex === null) return;
    setDirection(1);
    onChangeIndex((activeIndex + 1) % photos.length);
  };

  // Entrance animation when opening
  useEffect(() => {
    if (!isOpen || !overlayRef.current) return;
    setDirection(0);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.28, ease: 'power2.out' }
      );
      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { scale: 0.94, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.42, ease: 'power3.out' }
        );
      }
    }, overlayRef);
    return () => ctx.revert();
  }, [isOpen]);

  // Directional slide animation when stepping prev/next
  useEffect(() => {
    if (!isOpen || !imgRef.current || direction === 0) return;
    gsap.fromTo(
      imgRef.current,
      { x: direction * 40, opacity: 0, scale: 0.985 },
      { x: 0, opacity: 1, scale: 1, duration: 0.36, ease: 'power3.out', clearProps: 'transform' }
    );
  }, [activeIndex, direction, isOpen]);

  // Keyboard shortcuts
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, photos.length]);

  // Preload adjacent photos for instant switching
  useEffect(() => {
    if (activeIndex === null || photos.length < 2) return;
    const prev = photos[(activeIndex - 1 + photos.length) % photos.length];
    const next = photos[(activeIndex + 1) % photos.length];
    [prev, next].forEach((p) => {
      const preload = new Image();
      preload.crossOrigin = 'anonymous';
      preload.src = p.src;
    });
  }, [activeIndex, photos]);

  if (!isOpen || !current) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Просмотр фотографии"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#FFFFFF]"
      style={{ padding: '44px 136px 124px' }}
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
    >
      {/* Backdrop layer tagged for Glisse Liquid Glass refraction */}
      <figure
        data-glisse-backdrop
        className="relative m-0 flex max-h-full max-w-full items-center justify-center"
      >
        <img
          ref={imgRef}
          key={current.id}
          src={current.src}
          alt={current.alt}
          crossOrigin="anonymous"
          className="block h-auto w-auto select-none object-contain"
          style={{
            maxWidth: 'calc(100vw - 272px)',
            maxHeight: 'calc(100vh - 168px)',
            borderRadius: '0px',
          }}
          draggable={false}
        />
      </figure>

      {/* Left / Right Glisse Liquid Glass circular arrows */}
      {photos.length > 1 && (
        <>
          <div className="fixed left-9 top-1/2 z-[95] -translate-y-1/2">
            <LiquidGlassCircleButton
              direction="prev"
              onClick={goPrev}
              ariaLabel="Предыдущее фото"
            />
          </div>
          <div className="fixed right-9 top-1/2 z-[95] -translate-y-1/2">
            <LiquidGlassCircleButton
              direction="next"
              onClick={goNext}
              ariaLabel="Следующее фото"
            />
          </div>
        </>
      )}

      {/* Bottom floating Glisse Liquid Glass close pill */}
      <div className="ta-glass-dock" style={{ zIndex: 95 }}>
        <LiquidGlassPill
          label="Закрыть"
          icon="close"
          onClick={onClose}
          variant="regular"
          backdrop="white"
        />
      </div>
    </div>
  );
}
