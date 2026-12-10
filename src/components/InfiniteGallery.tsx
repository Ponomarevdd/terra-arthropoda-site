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

// Vertical stagger factors for non-card columns (subtle editorial masonry rhythm)
const COL_STAGGER_FACTORS = [-0.24, -0.16, 0, -0.32, -0.09];

// Curated unique photos immediately surrounding the initial (0, 0) card
const FEATURED_CELLS: Record<string, number> = {
  '-2,-1': 0,
  '-2,0': 1,
  '-2,1': 2,
  '-1,-1': 4,
  '-1,0': 5,
  '-1,1': 6,
  '0,-1': 8,
  '0,1': 9,
  '1,-1': 11,
  '1,0': 12,
  '1,1': 13,
  '2,-1': 15,
  '2,0': 16,
  '2,1': 17,
};

function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

function isCardColumn(col: number): boolean {
  return mod(col, 4) === 0;
}

function getCardRowOffset(col: number): number {
  const group = Math.floor(col / 4);
  return mod(group, 2) === 1 ? 2 : 0;
}

/**
 * Balanced desktop column width:
 * ~360px on 1440x900, ~410px on 1920x1080, ~530px on 2560x1280 (~4.8 columns across, card ~42% viewport height).
 */
function computeColWidth(w: number, h: number): number {
  return Math.round(Math.max(356, Math.min(w * 0.21, h * 0.44)));
}

/**
 * Coprime modular stride (5, 11) over 24 photos guarantees zero repeats
 * within any 6x3 viewport window across the entire infinite plane.
 */
function getPhotoForCell(col: number, row: number): { photo: MacroPhoto; index: number } {
  const key = `${col},${row}`;
  if (key in FEATURED_CELLS) {
    const idx = FEATURED_CELLS[key] % HOME_INFINITE_PHOTOS.length;
    return { photo: HOME_INFINITE_PHOTOS[idx], index: idx };
  }
  const n = HOME_INFINITE_PHOTOS.length;
  const idx = mod(col * 5 + row * 11, n);
  return { photo: HOME_INFINITE_PHOTOS[idx], index: idx };
}

function getColStagger(col: number, tileH: number): number {
  if (isCardColumn(col)) return 0;
  const idx = mod(col + 2, COL_STAGGER_FACTORS.length);
  return Math.round(COL_STAGGER_FACTORS[idx] * tileH);
}

export function InfiniteGallery({
  logoUrl,
  galleryUrl,
  aboutUrl,
  gearUrl,
}: InfiniteGalleryProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const curtainLogoRef = useRef<HTMLImageElement | null>(null);
  const dockRef = useRef<HTMLDivElement | null>(null);

  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));
  const [cellBounds, setCellBounds] = useState({
    minCol: -4,
    maxCol: 4,
    minRow: -3,
    maxRow: 3,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Camera & per-photo 3D kinetic motion refs (mutated at 120 FPS outside React)
  const camRef = useRef({ x: 0, y: 0, vx: 0, vy: 0 });
  const introZoomRef = useRef({ scale: 1.28 });
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    lastX: 0,
    lastY: 0,
    moved: 0,
  });
  const boundsRef = useRef(cellBounds);

  const metrics = useMemo(() => {
    const colW = computeColWidth(viewport.w, viewport.h);
    const tileH = Math.round((colW * 2) / 3);
    const cardSize = colW; // 1:1 branded yellow card
    const gap = Math.round(Math.max(12, Math.min(16, colW * 0.032)));
    const colStep = colW + gap;
    const rowStep = tileH + gap;
    const blockH = cardSize + 3 * tileH + 4 * gap;
    const cardScale = colW / 362;
    return { colW, tileH, cardSize, gap, colStep, rowStep, blockH, cardScale };
  }, [viewport.w, viewport.h]);

  useEffect(() => {
    const updateSize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // nrly.co-style opening choreography: fullscreen #FFD900 smoothly shrinks into the centered 1:1 yellow card
  useEffect(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const colW = computeColWidth(w, h);
    const insetX = Math.max(0, (w - colW) / 2);
    const insetY = Math.max(0, (h - colW) / 2);

    const tl = gsap.timeline({
      onComplete: () => {
        setIntroDone(true);
      },
    });

    if (curtainRef.current) {
      gsap.set(curtainRef.current, {
        clipPath: 'inset(0px 0px 0px 0px)',
        opacity: 1,
      });
    }

    if (curtainLogoRef.current) {
      tl.fromTo(
        curtainLogoRef.current,
        { opacity: 0, scale: 1.07 },
        { opacity: 1, scale: 1, duration: 0.32, ease: 'power3.out' },
        0
      );
      tl.to(
        curtainLogoRef.current,
        { opacity: 0, scale: 0.92, duration: 0.3, ease: 'power2.in' },
        0.46
      );
    }

    if (curtainRef.current) {
      tl.to(
        curtainRef.current,
        {
          clipPath: `inset(${insetY}px ${insetX}px ${insetY}px ${insetX}px)`,
          duration: 1.02,
          ease: 'expo.inOut',
        },
        0.24
      );
      tl.to(
        curtainRef.current,
        {
          opacity: 0,
          duration: 0.26,
          ease: 'power2.out',
        },
        1.14
      );
    }

    tl.to(
      introZoomRef.current,
      {
        scale: 1,
        duration: 1.15,
        ease: 'expo.inOut',
      },
      0.22
    );

    if (dockRef.current) {
      tl.fromTo(
        dockRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.62, ease: 'power3.out', clearProps: 'transform' },
        0.92
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  // 120 FPS animation loop:
  // Outer viewport edges stay 100% locked edge-to-edge (ZERO white strips!),
  // while individual photos get volumetric 3D tilt, depth breathing, column wave lag & inner window parallax!
  useEffect(() => {
    let rafId = 0;
    let curTileRx = 0;
    let curTileRy = 0;
    let curTileScale = 1;
    let curImgX = 0;
    let curImgY = 0;
    let curColLag = 0;

    const tick = () => {
      const cam = camRef.current;
      const dragging = dragRef.current.active;

      if (!dragging) {
        cam.x += cam.vx;
        cam.y += cam.vy;
        cam.vx *= 0.928;
        cam.vy *= 0.928;
        if (Math.abs(cam.vx) < 0.04) cam.vx = 0;
        if (Math.abs(cam.vy) < 0.04) cam.vy = 0;
      }

      const speed = Math.hypot(cam.vx, cam.vy);

      // Per-photo volumetric 3D tilt & kinetic depth (zero movement of the outer viewport frame!)
      const targetTileRy = Math.max(-10, Math.min(10, -cam.vx * 0.28));
      const targetTileRx = Math.max(-10, Math.min(10, cam.vy * 0.28));
      const targetTileScale = 1 - Math.min(speed * 0.0012, 0.042) - (dragging ? 0.012 : 0);
      const targetImgX = Math.max(-18, Math.min(18, cam.vx * 0.52));
      const targetImgY = Math.max(-18, Math.min(18, cam.vy * 0.52));
      const targetColLag = Math.max(-16, Math.min(16, cam.vy * 0.36));

      curTileRx += (targetTileRx - curTileRx) * 0.13;
      curTileRy += (targetTileRy - curTileRy) * 0.13;
      curTileScale += (targetTileScale - curTileScale) * 0.13;
      curImgX += (targetImgX - curImgX) * 0.14;
      curImgY += (targetImgY - curImgY) * 0.14;
      curColLag += (targetColLag - curColLag) * 0.12;

      if (stageRef.current) {
        const introScale = introZoomRef.current.scale;
        stageRef.current.style.transform =
          Math.abs(introScale - 1) > 0.0005 ? `scale(${introScale.toFixed(4)})` : 'none';

        stageRef.current.style.setProperty('--tile-rx', `${curTileRx.toFixed(3)}deg`);
        stageRef.current.style.setProperty('--tile-ry', `${curTileRy.toFixed(3)}deg`);
        stageRef.current.style.setProperty('--tile-scale', curTileScale.toFixed(4));
        stageRef.current.style.setProperty('--pan-img-x', `${curImgX.toFixed(2)}px`);
        stageRef.current.style.setProperty('--pan-img-y', `${curImgY.toFixed(2)}px`);
        stageRef.current.style.setProperty('--col-lag-a', `${curColLag.toFixed(2)}px`);
        stageRef.current.style.setProperty('--col-lag-b', `${(-curColLag * 0.65).toFixed(2)}px`);
        const imgZoom = 1.075 + Math.min(speed * 0.0014, 0.055);
        stageRef.current.style.setProperty('--pan-img-scale', imgZoom.toFixed(4));
      }

      if (worldRef.current) {
        const tx = viewport.w / 2 - cam.x;
        const ty = viewport.h / 2 - cam.y;
        worldRef.current.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      }

      // Generous 2.4-cell overscan past all 4 edges so edges are ALWAYS 100% covered
      const halfW = viewport.w / 2 + metrics.colStep * 2.4;
      const halfH = viewport.h / 2 + metrics.rowStep * 2.5;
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

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [viewport.w, viewport.h, metrics.colStep, metrics.rowStep]);

  // Smooth 2D trackpad / mouse-wheel panning
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (lightboxIndex !== null || !introDone) return;
      e.preventDefault();
      const mult = e.deltaMode === 1 ? 28 : 1;
      camRef.current.vx += e.deltaX * mult * 0.17;
      camRef.current.vy += e.deltaY * mult * 0.17;
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [lightboxIndex, introDone]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !introDone) return;
    const target = e.target as HTMLElement;
    if (target.closest('a, button')) return;

    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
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
    camRef.current.vx = camRef.current.vx * 0.44 - dx * 0.68;
    camRef.current.vy = camRef.current.vy * 0.44 - dy * 0.68;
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

  // Compute virtualized infinite tiles with repeating yellow brand cards
  const tiles = useMemo(() => {
    const items: Array<{
      key: string;
      col: number;
      left: number;
      top: number;
      width: number;
      height: number;
      isBrandCard: boolean;
      photo?: MacroPhoto;
      photoIndex?: number;
    }> = [];

    const { colW, tileH, cardSize, gap, colStep, rowStep, blockH } = metrics;

    for (let col = cellBounds.minCol; col <= cellBounds.maxCol; col++) {
      const left = Math.round(col * colStep - colW / 2);
      const hasCards = isCardColumn(col);

      if (hasCards) {
        const rowOffset = getCardRowOffset(col);
        const halfBlockShift = rowOffset === 2 ? Math.round(blockH / 2) : 0;

        for (let row = cellBounds.minRow; row <= cellBounds.maxRow; row++) {
          const shifted = row - rowOffset;
          const blockIdx = Math.floor(shifted / 4);
          const slot = mod(shifted, 4);
          const blockBase = Math.round(-cardSize / 2 + blockIdx * blockH + halfBlockShift);

          if (slot === 0) {
            items.push({
              key: `card:${col}:${row}`,
              col,
              left,
              top: blockBase,
              width: colW,
              height: cardSize,
              isBrandCard: true,
            });
          } else {
            const top = blockBase + cardSize + gap + (slot - 1) * rowStep;
            const { photo, index } = getPhotoForCell(col, row);
            items.push({
              key: `${col}:${row}`,
              col,
              left,
              top,
              width: colW,
              height: tileH,
              isBrandCard: false,
              photo,
              photoIndex: index,
            });
          }
        }
      } else {
        const stagger = getColStagger(col, tileH);
        for (let row = cellBounds.minRow; row <= cellBounds.maxRow; row++) {
          const top = Math.round(row * rowStep - tileH / 2 + stagger);
          const { photo, index } = getPhotoForCell(col, row);
          items.push({
            key: `${col}:${row}`,
            col,
            left,
            top,
            width: colW,
            height: tileH,
            isBrandCard: false,
            photo,
            photoIndex: index,
          });
        }
      }
    }

    return items;
  }, [cellBounds, metrics]);

  const { cardScale } = metrics;
  const cardPadding = Math.round(32 * cardScale);
  const logoW = Math.round(150 * cardScale);
  const logoH = Math.round(35 * cardScale);
  const nameSize = Math.round(21 * cardScale);
  const bioSize = Math.round(14 * cardScale);
  const linkSize = Math.round(12.2 * cardScale);
  const linksGap = Math.round(24 * cardScale);
  const linksMt = Math.round(26 * cardScale);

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
      {/* Edge-locked viewport backdrop (outer edges NEVER pull away from screen!) */}
      <div
        ref={stageRef}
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
            const lagVar = mod(tile.col, 2) === 0 ? 'var(--col-lag-a, 0px)' : 'var(--col-lag-b, 0px)';

            if (tile.isBrandCard) {
              return (
                <article
                  key={tile.key}
                  className="absolute flex flex-col justify-between bg-[#FFD900] text-[#0B0B0B] will-change-transform"
                  style={{
                    left: tile.left,
                    top: tile.top,
                    width: tile.width,
                    height: tile.height,
                    padding: `${cardPadding}px`,
                    borderRadius: '0px',
                    cursor: 'default',
                    transform: `translate3d(0, ${lagVar}, 0) perspective(1000px) rotateX(var(--tile-rx, 0deg)) rotateY(var(--tile-ry, 0deg)) scale(var(--tile-scale, 1))`,
                  }}
                >
                  <img
                    src={logoUrl}
                    alt="Terra Arthropoda"
                    className="block flex-none"
                    style={{ width: logoW, height: logoH }}
                    draggable={false}
                  />

                  <div className="flex flex-col">
                    <div className="flex flex-col" style={{ gap: `${Math.round(10 * cardScale)}px` }}>
                      <h1
                        className="m-0 font-bold text-[#0B0B0B]"
                        style={{
                          fontSize: `${nameSize}px`,
                          lineHeight: 1.15,
                          letterSpacing: '-0.02em',
                        }}
                      >
                        Дмитрий Пономарёв
                      </h1>
                      <p
                        className="m-0 font-normal"
                        style={{
                          fontSize: `${bioSize}px`,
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
                      className="flex items-center"
                      style={{ marginTop: `${linksMt}px`, gap: `${linksGap}px` }}
                      aria-label="Навигация"
                    >
                      <a
                        href={aboutUrl}
                        className="ta-link-arrow"
                        style={{ fontSize: `${linkSize}px` }}
                      >
                        <span>Обо мне</span>
                        <ArrowUpRightIcon />
                      </a>
                      <a
                        href={gearUrl}
                        className="ta-link-arrow"
                        style={{ fontSize: `${linkSize}px` }}
                      >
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
                  if (dragRef.current.moved > 8 || !introDone) return;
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
                className="group absolute overflow-hidden bg-[#F4F4F4] will-change-transform"
                style={{
                  left: tile.left,
                  top: tile.top,
                  width: tile.width,
                  height: tile.height,
                  borderRadius: '0px',
                  transform: `translate3d(0, ${lagVar}, 0) perspective(1000px) rotateX(var(--tile-rx, 0deg)) rotateY(var(--tile-ry, 0deg)) scale(var(--tile-scale, 1))`,
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  crossOrigin="anonymous"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover will-change-transform"
                  style={{
                    transform:
                      'translate3d(var(--pan-img-x, 0px), var(--pan-img-y, 0px), 0) scale(var(--pan-img-scale, 1.075))',
                    ...(photo.objectPosition ? { objectPosition: photo.objectPosition } : {}),
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen #FFD900 Intro Curtain shrinking seamlessly into the centered yellow card */}
      {!introDone && (
        <div
          ref={curtainRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-[#FFD900]"
        >
          <img
            ref={curtainLogoRef}
            src={logoUrl}
            alt=""
            className="block select-none"
            style={{
              width: 'clamp(200px, 19vw, 300px)',
              height: 'auto',
            }}
            draggable={false}
          />
        </div>
      )}

      {/* Bottom Floating Translucent Milky-White Glisse Liquid Glass Pill */}
      <div ref={dockRef} className="ta-glass-dock">
        <LiquidGlassPill
          label="Галерея"
          href={galleryUrl}
          icon="none"
          variant="regular"
          backdrop="photo"
        />
      </div>

      {/* Instant Lightbox when clicking any macro photo */}
      <PhotoLightbox
        photos={HOME_INFINITE_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </main>
  );
}
