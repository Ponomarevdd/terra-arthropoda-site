import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { HOME_INFINITE_PHOTOS, type MacroPhoto } from '../data/photos';
import { ArrowUpRightIcon } from './Icons';
import { LiquidGlassPill } from './LiquidGlassPill';
import { PhotoLightbox } from './PhotoLightbox';

interface InfiniteGalleryProps {
  logoUrl: string;
  galleryUrl: string;
  aboutUrl: string;
  gearUrl: string;
}

const GAP = 12;
// Vertical stagger rhythm matching the finalized 5-column Doop composition
const COL_STAGGER_FACTORS = [-0.22, -0.18, 0, -0.32, -0.07];

// Exact curated photo indices around the center yellow card (matching 5D2TBdNz77)
const FEATURED_CELLS: Record<string, number> = {
  '-2,-1': 0,
  '-2,0': 1,
  '-2,1': 2,
  '-2,2': 3,
  '-1,-1': 4,
  '-1,0': 5,
  '-1,1': 6,
  '-1,2': 7,
  '0,-1': 8,
  '0,1': 9,
  '0,2': 10,
  '1,-1': 11,
  '1,0': 12,
  '1,1': 13,
  '1,2': 14,
  '2,-1': 15,
  '2,0': 16,
  '2,1': 17,
  '2,2': 18,
};

function getPhotoForCell(col: number, row: number): { photo: MacroPhoto; index: number } {
  const key = `${col},${row}`;
  if (key in FEATURED_CELLS) {
    const idx = FEATURED_CELLS[key] % HOME_INFINITE_PHOTOS.length;
    return { photo: HOME_INFINITE_PHOTOS[idx], index: idx };
  }
  // Deterministic well-distributed hash with no adjacent horizontal/vertical repeats
  const n = HOME_INFINITE_PHOTOS.length;
  const raw = Math.imul(col * 73856093 ^ row * 19349663, 2654435761) >>> 0;
  const idx = (raw + ((col * 7 + row * 13) % n) + n * 10) % n;
  return { photo: HOME_INFINITE_PHOTOS[idx], index: idx };
}

function getColStagger(col: number, tileH: number): number {
  if (col === 0) return 0;
  const idx = (((col + 2) % 5) + 5) % 5;
  return Math.round(COL_STAGGER_FACTORS[idx] * tileH);
}

export function InfiniteGallery({
  logoUrl,
  galleryUrl,
  aboutUrl,
  gearUrl,
}: InfiniteGalleryProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null);
  const scaleWrapRef = useRef<HTMLDivElement | null>(null);

  const [viewport, setViewport] = useState({ w: 1440, h: 900 });
  const [cellBounds, setCellBounds] = useState({
    minCol: -3,
    maxCol: 3,
    minRow: -3,
    maxRow: 3,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [showRecenter, setShowRecenter] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Camera & inertia refs (mutated at 60/120 FPS outside React state)
  const camRef = useRef({ x: 0, y: 0, vx: 0, vy: 0 });
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    moved: 0,
  });
  const boundsRef = useRef(cellBounds);
  const recenterVisibleRef = useRef(false);
  const recenterTweenRef = useRef<gsap.core.Tween | null>(null);

  // Responsive desktop tile metrics (~362px column at 1440px viewport)
  const metrics = useMemo(() => {
    const colW = Math.max(300, Math.min(392, Math.round((viewport.w + 420 - GAP * 4) / 5)));
    const tileH = Math.round((colW * 2) / 3);
    const cardSize = colW; // 1:1 branded yellow card
    const colStep = colW + GAP;
    const rowStep = tileH + GAP;
    return { colW, tileH, cardSize, colStep, rowStep };
  }, [viewport.w]);

  // Measure viewport on mount & resize
  useEffect(() => {
    const updateSize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Entrance radial choreography from the centered Terra Arthropoda card
  useEffect(() => {
    if (!scaleWrapRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        scaleWrapRef.current,
        { opacity: 0, scale: 0.965 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'opacity',
        }
      );
    }, scaleWrapRef);
    return () => ctx.revert();
  }, []);

  // Main 120 FPS animation loop: inertia, GPU translate3d, dynamic virtualization
  useEffect(() => {
    let rafId = 0;
    let currentBreathScale = 1;

    const tick = () => {
      const cam = camRef.current;

      if (!dragRef.current.active && !recenterTweenRef.current?.isActive()) {
        cam.x += cam.vx;
        cam.y += cam.vy;
        cam.vx *= 0.925;
        cam.vy *= 0.925;
        if (Math.abs(cam.vx) < 0.04) cam.vx = 0;
        if (Math.abs(cam.vy) < 0.04) cam.vy = 0;
      }

      const speed = Math.hypot(cam.vx, cam.vy);
      const targetScale = 1 - Math.min(speed * 0.00085, 0.032);
      currentBreathScale += (targetScale - currentBreathScale) * 0.14;

      if (worldRef.current) {
        const tx = viewport.w / 2 - cam.x;
        const ty = viewport.h / 2 - cam.y;
        worldRef.current.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      }

      if (scaleWrapRef.current) {
        scaleWrapRef.current.style.transform =
          Math.abs(currentBreathScale - 1) > 0.0005
            ? `scale(${currentBreathScale.toFixed(4)})`
            : 'scale(1)';
      }

      // Compute visible cell range with 1-cell overscan buffer
      const halfW = viewport.w / 2 + metrics.colStep * 1.4;
      const halfH = viewport.h / 2 + metrics.rowStep * 1.6;
      const minCol = Math.floor((cam.x - halfW) / metrics.colStep);
      const maxCol = Math.ceil((cam.x + halfW) / metrics.colStep);
      const minRow = Math.floor((cam.y - halfH) / metrics.rowStep);
      const maxRow = Math.ceil((cam.y + halfH) / metrics.rowStep);

      const prev = boundsRef.current;
      if (
        minCol !== prev.minCol ||
        maxCol !== prev.maxCol ||
        minRow !== prev.minRow ||
        maxRow !== prev.maxRow
      ) {
        const next = { minCol, maxCol, minRow, maxRow };
        boundsRef.current = next;
        setCellBounds(next);
      }

      // Show "В центр" liquid glass pill once user drifts far from origin
      const distFromOrigin = Math.hypot(cam.x, cam.y);
      const shouldShow = distFromOrigin > 640;
      if (shouldShow !== recenterVisibleRef.current) {
        recenterVisibleRef.current = shouldShow;
        setShowRecenter(shouldShow);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [viewport.w, viewport.h, metrics.colStep, metrics.rowStep]);

  // Smooth 2D wheel & trackpad panning
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (lightboxIndex !== null) return;
      e.preventDefault();
      recenterTweenRef.current?.kill();
      const mult = e.deltaMode === 1 ? 26 : 1;
      camRef.current.vx += e.deltaX * mult * 0.16;
      camRef.current.vy += e.deltaY * mult * 0.16;
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [lightboxIndex]);

  // Pointer drag with inertia throw
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    // Allow normal clicking on links/buttons inside the yellow card or dock
    const target = e.target as HTMLElement;
    if (target.closest('a, button')) return;

    recenterTweenRef.current?.kill();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      moved: 0,
    };
    camRef.current.vx = 0;
    camRef.current.vy = 0;
    setIsDragging(true);
    viewportRef.current?.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.lastX;
    const dy = e.clientY - drag.lastY;
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    drag.moved += Math.hypot(dx, dy);

    camRef.current.x -= dx;
    camRef.current.y -= dy;
    // Smoothed throw velocity
    camRef.current.vx = camRef.current.vx * 0.45 - dx * 0.65;
    camRef.current.vy = camRef.current.vy * 0.45 - dy * 0.65;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || dragRef.current.pointerId !== e.pointerId) return;
    dragRef.current.active = false;
    setIsDragging(false);
    try {
      viewportRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // pointer capture already released
    }
  };

  const handleRecenter = () => {
    camRef.current.vx = 0;
    camRef.current.vy = 0;
    recenterTweenRef.current?.kill();
    recenterTweenRef.current = gsap.to(camRef.current, {
      x: 0,
      y: 0,
      duration: 1.05,
      ease: 'power4.out',
    });
  };

  // Compute visible tiles for current camera window
  const tiles = useMemo(() => {
    const items: Array<{
      key: string;
      col: number;
      row: number;
      left: number;
      top: number;
      width: number;
      height: number;
      isIntroCard: boolean;
      photo?: MacroPhoto;
      photoIndex?: number;
    }> = [];

    const { colW, tileH, cardSize, colStep, rowStep } = metrics;

    for (let col = cellBounds.minCol; col <= cellBounds.maxCol; col++) {
      const left = Math.round(col * colStep - colW / 2);
      const stagger = getColStagger(col, tileH);

      for (let row = cellBounds.minRow; row <= cellBounds.maxRow; row++) {
        const isIntroCard = col === 0 && row === 0;
        let top: number;
        let height: number;

        if (col === 0) {
          if (row === 0) {
            top = Math.round(-cardSize / 2);
            height = cardSize;
          } else if (row < 0) {
            // Stack upward cleanly above the 1:1 yellow card
            top = Math.round(-cardSize / 2 + row * rowStep);
            height = tileH;
          } else {
            // Stack downward cleanly below the 1:1 yellow card
            top = Math.round(cardSize / 2 + GAP + (row - 1) * rowStep);
            height = tileH;
          }
        } else {
          top = Math.round(row * rowStep - tileH / 2 + stagger);
          height = tileH;
        }

        if (isIntroCard) {
          items.push({
            key: 'intro-card',
            col,
            row,
            left,
            top,
            width: colW,
            height,
            isIntroCard: true,
          });
        } else {
          const { photo, index } = getPhotoForCell(col, row);
          items.push({
            key: `${col}:${row}`,
            col,
            row,
            left,
            top,
            width: colW,
            height,
            isIntroCard: false,
            photo,
            photoIndex: index,
          });
        }
      }
    }

    return items;
  }, [cellBounds, metrics]);

  return (
    <main
      ref={viewportRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={`relative h-[100svh] w-screen overflow-hidden bg-[#FFFFFF] select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{ touchAction: 'none' }}
    >
      {/* Infinite 2D GPU-transformed canvas (tagged for Glisse Liquid Glass refraction) */}
      <div
        ref={scaleWrapRef}
        data-glisse-backdrop
        className="absolute inset-0 will-change-transform"
        style={{ transformOrigin: '50% 50%' }}
      >
        <div
          ref={worldRef}
          className="absolute left-0 top-0 will-change-transform"
          style={{
            transform: `translate3d(${viewport.w / 2}px, ${viewport.h / 2}px, 0)`,
          }}
        >
          {tiles.map((tile) => {
            if (tile.isIntroCard) {
              return (
                <article
                  key={tile.key}
                  className="absolute flex flex-col justify-between bg-[#FFD900] text-[#0B0B0B]"
                  style={{
                    left: tile.left,
                    top: tile.top,
                    width: tile.width,
                    height: tile.height,
                    padding: '32px',
                    borderRadius: '0px',
                    cursor: 'default',
                  }}
                >
                  <img
                    src={logoUrl}
                    alt="Terra Arthropoda"
                    className="block flex-none"
                    style={{ width: 150, height: 35 }}
                    draggable={false}
                  />

                  <div className="flex flex-col">
                    <div className="flex flex-col gap-[10px]">
                      <h1
                        className="m-0 font-bold text-[#0B0B0B]"
                        style={{
                          fontSize: 21,
                          lineHeight: 1.15,
                          letterSpacing: '-0.02em',
                        }}
                      >
                        Дмитрий Пономарёв
                      </h1>
                      <p
                        className="m-0 font-normal"
                        style={{
                          fontSize: 14,
                          lineHeight: 1.45,
                          letterSpacing: '-0.01em',
                          color: 'rgba(11, 11, 11, 0.84)',
                        }}
                      >
                        Макрофотограф насекомых, пауков и&nbsp;прочих беспозвоночных
                        в&nbsp;дикой&nbsp;природе.
                      </p>
                    </div>

                    <nav
                      className="mt-[26px] flex items-center gap-[24px]"
                      aria-label="Навигация"
                    >
                      <a href={aboutUrl} className="ta-link-arrow">
                        <span>Обо мне</span>
                        <ArrowUpRightIcon />
                      </a>
                      <a href={gearUrl} className="ta-link-arrow">
                        <span>Оборудование</span>
                        <ArrowUpRightIcon />
                      </a>
                    </nav>
                  </div>
                </article>
              );
            }

            const photo = tile.photo!;
            return (
              <div
                key={tile.key}
                role="button"
                tabIndex={0}
                aria-label={photo.alt}
                onClick={() => {
                  if (dragRef.current.moved > 8) return;
                  if (tile.photoIndex !== undefined) {
                    setLightboxIndex(tile.photoIndex);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (tile.photoIndex !== undefined) {
                      setLightboxIndex(tile.photoIndex);
                    }
                  }
                }}
                className="group absolute overflow-hidden bg-[#F4F4F4]"
                style={{
                  left: tile.left,
                  top: tile.top,
                  width: tile.width,
                  height: tile.height,
                  borderRadius: '0px',
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  crossOrigin="anonymous"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                  style={
                    photo.objectPosition
                      ? { objectPosition: photo.objectPosition }
                      : undefined
                  }
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Floating Glisse Liquid Glass Dock */}
      <div className="ta-glass-dock">
        <LiquidGlassPill
          label="Галерея"
          href={galleryUrl}
          icon="none"
          variant="clear"
          surface="light"
          tint="rgba(255, 255, 255, 0.52)"
        />
        {showRecenter && (
          <LiquidGlassPill
            label="В центр"
            onClick={handleRecenter}
            icon="none"
            variant="clear"
            surface="light"
            tint="rgba(255, 217, 0, 0.42)"
          />
        )}
      </div>

      {/* Instant Lightbox when clicking any photo on the infinite canvas */}
      <PhotoLightbox
        photos={HOME_INFINITE_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </main>
  );
}
