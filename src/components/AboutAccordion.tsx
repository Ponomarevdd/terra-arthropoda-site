import { useState } from 'react';
import { ABOUT_ACCORDION_PHOTOS } from '../data/photos';
import { PhotoLightbox } from './PhotoLightbox';

export function AboutAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <div
        data-glisse-backdrop
        aria-label="Галерея-аккордеон"
        className="flex w-full gap-3"
        style={{ height: 'clamp(420px, 30vw, 540px)' }}
      >
        {ABOUT_ACCORDION_PHOTOS.map((photo, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={photo.id}
              type="button"
              aria-label={`Фото ${idx + 1}: ${photo.alt}`}
              aria-pressed={isActive}
              onClick={() => {
                if (isActive) {
                  setLightboxIndex(idx);
                } else {
                  setActiveIndex(idx);
                }
              }}
              className="group relative h-full overflow-hidden bg-[#F4F4F4] p-0"
              style={{
                flex: isActive ? '1 1 0%' : '0 0 clamp(88px, 6.2vw, 112px)',
                borderRadius: '0px',
                transition: 'flex 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-full w-full object-cover"
                style={{
                  filter: isActive
                    ? 'none'
                    : 'grayscale(100%) brightness(0.68) contrast(1.06)',
                  transition:
                    'filter 380ms ease, transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                  ...(photo.objectPosition ? { objectPosition: photo.objectPosition } : {}),
                }}
              />
              {!isActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-white/0 transition-colors duration-300 group-hover:bg-white/10"
                />
              )}
            </button>
          );
        })}
      </div>

      <PhotoLightbox
        photos={ABOUT_ACCORDION_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}