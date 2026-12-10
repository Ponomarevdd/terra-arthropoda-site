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
 * Balanced desktop column width + taller rectangular yellow card (+100px proportionally).
 */
function computeCardDimensions(w: number, h: number): { colW: number; cardH: number } {
  const colW = Math.round(Math.max(356, Math.min(w * 0.21, h * 0.44)));
  const cardScale = colW / 362;
  const cardH = colW + Math.round(100 * cardScale);
  return { colW, cardH };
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
  const yellowBackdropRef = useRef<HTMLDivElement | null>(null);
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

  // Silky damped camera physics: target -> current lerp + momentum throw + mouse hover parallax
  const camRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    vx: 0,
    vy: 0,
  });
  const pointerNormRef = useRef({ x: 0, y: 0 });
  const introRef = useRef({ scale: 1.46 });
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    lastX: 0,
    lastY: 0,
    moved: 0,
  });
  const boundsRef = useRef(cellBounds);

  const metrics = useMemo(() => {
    const { colW, cardH } = computeCardDimensions(viewport.w, viewport.h);
    const tileH = Math.round((colW * 2) / 3);
    const gap = Math.round(Math.max(12, Math.min(16, colW * 0.032)));
    const colStep = colW + gap;
    const rowStep = tileH + gap;
    const blockH = cardH + 3 * tileH + 4 * gap;
    const cardScale = colW / 362;
    return { colW, tileH, cardH, gap, colStep, rowStep, blockH, cardScale };
  }, [viewport.w, viewport.h]);

  useEffect(() => {
    const updateSize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Unified nrly.co opening choreography:
  // Fullscreen #FFD900 sits *behind* the real center card (z-index 10 vs card z-20)
  // so logo + text + links are immediately visible and scale down *together* with the yellow screen!
  useEffect(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const { colW, cardH } = computeCardDimensions(w, h);
    const insetX = Math.max(0, (w - colW) / 2);
    const insetY = Math.max(0, (h - cardH) / 2);
    // Keep start scale comfortable so logo & text stay 100% inside viewport on any aspect ratio
    const startScale = Math.min(1.48, (h / cardH) * 0.9);
    introRef.current.scale = startScale;

    const tl = gsap.timeline({
      onComplete: () => {
        setIntroDone(true);
      },
    });

    if (yellowBackdropRef.current) {
      gsap.set(yellowBackdropRef.current, {
        clipPath: 'inset(0px 0px 0px 0px)',
      });
    }

    // Logo, name, bio & links inside the real yellow card fade in immediately together
    tl.fromTo(
      '.ta-card-reveal',
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.56,
        ease: 'power3.out',
        stagger: 0.035,
        clearProps: 'transform',
      },
      0.02
    );

    // Shrink the fullscreen yellow backdrop straight into the center yellow card bounds
    if (yellowBackdropRef.current) {
      tl.to(
        yellowBackdropRef.current,
        {
          clipPath: `inset(${insetY}px ${insetX}px ${insetY}px ${insetX}px)`,
          duration: 1.02,
          ease: 'expo.inOut',
        },
        0.1
      );
    }

    // Simultaneously zoom the real card + surrounding macro wall smoothly into 1.0x
    tl.to(
      introRef.current,
      {
        scale: 1,
        duration: 1.02,
        ease: 'expo.inOut',
      },
      0.1
    );

    // Glide the flat white ГАЛЕРЕЯ button in near the end of the zoom-out
    if (dockRef.current) {
      tl.fromTo(
        dockRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.54,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.68
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  // 120 FPS liquid-smooth loop:
  // Damped target->current camera lerp, 3-plane column parallax, deep inner-photo parallax,
  // gentle cursor parallax at rest, and subtle velocity motion blur on fast flicks (cards stay sharp).
  useEffect(() => {
    let rafId = 0;
    let curTileRx = 0;
    let curTileRy = 0;
    let curTileScale = 1;
    let curImgX = 0;
    let curImgY = 0;
    let curColY0 = 0;
    let curColY1 = 0;
    let curColY2 = 0;
    let curColX0 = 0;
    let curColX1 = 0;
    let curBlur = 0;
    let curHoverX = 0;
    let curHoverY = 0;

    const tick = () => {
      const cam = camRef.current;
      const dragging = dragRef.current.active;

      if (!dragging) {
        cam.targetX += cam.vx;
        cam.targetY += cam.vy;
        cam.vx *= 0.942;
        cam.vy *= 0.942;
        if (Math.abs(cam.vx) < 0.03) cam.vx = 0;
        if (Math.abs(cam.vy) < 0.03) cam.vy = 0;
      }

      // Smooth damped lerp toward target camera position (eliminates rigid/dry 1:1 snap!)
      const lerpFactor = dragging ? 0.16 : 0.095;
      const prevX = cam.x;
      const prevY = cam.y;
      cam.x += (cam.targetX - cam.x) * lerpFactor;
      cam.y += (cam.targetY - cam.y) * lerpFactor;

      const actualVx = cam.x - prevX;
      const actualVy = cam.y - prevY;
      const speed = Math.hypot(actualVx, actualVy);

      // Gentle cursor parallax even when resting
      curHoverX += (pointerNormRef.current.x * 6 - curHoverX) * 0.06;
      curHoverY += (pointerNormRef.current.y * 6 - curHoverY) * 0.06;

      // Volumetric per-photo 3D response + 3-depth column parallax + subtle motion blur on fast motion
      const targetTileRy = Math.max(-9, Math.min(9, -actualVx * 0.28));
      const targetTileRx = Math.max(-9, Math.min(9, actualVy * 0.28));
      const targetTileScale = 1 - Math.min(speed * 0.0014, 0.045);

      const targetImgX = Math.max(-24, Math.min(24, actualVx * 0.68)) + curHoverX;
      const targetImgY = Math.max(-24, Math.min(24, actualVy * 0.68)) + curHoverY;

      // 3 distinct column parallax planes (foreground, neutral, recessed) that glide past each other
      const targetColY0 = Math.max(-24, Math.min(24, actualVy * 0.56));
      const targetColY1 = Math.max(-12, Math.min(12, -actualVy * 0.22));
      const targetColY2 = Math.max(-24, Math.min(24, -actualVy * 0.52));
      const targetColX0 = Math.max(-14, Math.min(14, actualVx * 0.3));
      const targetColX1 = Math.max(-14, Math.min(14, -actualVx * 0.28));

      // Subtle motion blur only when gliding fast (> 7px/frame), crystal sharp at rest
      const targetBlur = speed > 7 ? Math.min((speed - 7) * 0.065, 1.85) : 0;

      curTileRx += (targetTileRx - curTileRx) * 0.11;
      curTileRy += (targetTileRy - curTileRy) * 0.11;
      curTileScale += (targetTileScale - curTileScale) * 0.11;
      curImgX += (targetImgX - curImgX) * 0.12;
      curImgY += (targetImgY - curImgY) * 0.12;
      curColY0 += (targetColY0 - curColY0) * 0.1;
      curColY1 += (targetColY1 - curColY1) * 0.1;
      curColY2 += (targetColY2 - curColY2) * 0.1;
      curColX0 += (targetColX0 - curColX0) * 0.1;
      curColX1 += (targetColX1 - curColX1) * 0.1;
      curBlur += (targetBlur - curBlur) * 0.14;

      if (stageRef.current) {
        const introScale = introRef.current.scale;
        stageRef.current.style.transform =
          Math.abs(introScale - 1) > 0.0004 ? `scale(${introScale.toFixed(4)})` : 'none';

        stageRef.current.style.setProperty('--tile-rx', `${curTileRx.toFixed(3)}deg`);
        stageRef.current.style.setProperty('--tile-ry', `${curTileRy.toFixed(3)}deg`);
        stageRef.current.style.setProperty('--tile-scale', curTileScale.toFixed(4));
        stageRef.current.style.setProperty('--pan-img-x', `${curImgX.toFixed(2)}px`);
        stageRef.current.style.setProperty('--pan-img-y', `${curImgY.toFixed(2)}px`);
        stageRef.current.style.setProperty('--col-y-0', `${curColY0.toFixed(2)}px`);
        stageRef.current.style.setProperty('--col-y-1', `${curColY1.toFixed(2)}px`);
        stageRef.current.style.setProperty('--col-y-2', `${curColY2.toFixed(2)}px`);
        stageRef.current.style.setProperty('--col-x-0', `${curColX0.toFixed(2)}px`);
        stageRef.current.style.setProperty('--col-x-1', `${curColX1.toFixed(2)}px`);

        const imgZoom = 1.095 + Math.min(speed * 0.0014, 0.055);
        stageRef.current.style.setProperty('--pan-img-scale', imgZoom.toFixed(4));
        stageRef.current.style.setProperty(
          '--pan-blur',
          curBlur > 0.06 ? `blur(${curBlur.toFixed(2)}px)` : 'none'
        );
      }

      if (worldRef.current) {
        const tx = viewport.w / 2 - cam.x;
        const ty = viewport.h / 2 - cam.y;
        worldRef.current.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      }

      // Generous 2.4-cell overscan past all 4 edges so edges stay 100% covered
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

  // Smooth 2D trackpad / mouse-wheel panning into damped target camera
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (lightboxIndex !== null) return;
      e.preventDefault();
      const mult = e.deltaMode === 1 ? 28 : 1;
      camRef.current.targetX += e.deltaX * mult * 1.15;
      camRef.current.targetY += e.deltaY * mult * 1.15;
      camRef.current.vx = camRef.current.vx * 0.5 + e.deltaX * mult * 0.08;
      camRef.current.vy = camRef.current.vy * 0.5 + e.deltaY * mult * 0.08;
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [lightboxIndex]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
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
    // Update subtle normalized cursor parallax even when not dragging
    pointerNormRef.current.x = (e.clientX / Math.max(1, viewport.w) - 0.5) * 2;
    pointerNormRef.current.y = (e.clientY / Math.max(1, viewport.h) - 0.5) * 2;

    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.lastX;
    const dy = e.clientY - drag.lastY;
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    drag.moved += Math.hypot(dx, dy);

    camRef.current.targetX -= dx * 1.15;
    camRef.current.targetY -= dy * 1.15;
    camRef.current.vx = camRef.current.vx * 0.45 - dx * 0.62;
    camRef.current.vy = camRef.current.vy * 0.45 - dy * 0.62;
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

  // Compute virtualized infinite tiles with repeating rectangular yellow brand cards
  const tiles = useMemo(() => {
    const items: Array<{
      key: string;
      col: number;
      row: number;
      left: number;
      top: number;
      width: number;
      height: number;
      isBrandCard: boolean;
      isOriginCard: boolean;
      photo?: MacroPhoto;
      photoIndex?: number;
    }> = [];

    const { colW, tileH, cardH, gap, colStep, rowStep, blockH } = metrics;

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
          const blockBase = Math.round(-cardH / 2 + blockIdx * blockH + halfBlockShift);

          if (slot === 0) {
            items.push({
              key: `card:${col}:${row}`,
              col,
              row,
              left,
              top: blockBase,
              width: colW,
              height: cardH,
              isBrandCard: true,
              isOriginCard: col === 0 && row === 0,
            });
          } else {
            const top = blockBase + cardH + gap + (slot - 1) * rowStep;
            const { photo, index } = getPhotoForCell(col, row);
            items.push({
              key: `${col}:${row}`,
              col,
              row,
              left,
              top,
              width: colW,
              height: tileH,
              isBrandCard: false,
              isOriginCard: false,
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
            row,
            left,
            top,
            width: colW,
            height: tileH,
            isBrandCard: false,
            isOriginCard: false,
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
      {/* Edge-locked viewport canvas */}
      <div
        ref={stageRef}
        className="absolute inset-0 will-change-transform"
        style={{
          transformOrigin: '50% 50%',
          transform: `scale(${introRef.current.scale.toFixed(4)})`,
        }}
      >
        <div
          ref={worldRef}
          className="absolute left-0 top-0 will-change-transform"
          style={{
            transform: `translate3d(${viewport.w / 2}px, ${viewport.h / 2}px, 0)`,
          }}
        >
          {/* Fullscreen #FFD900 intro backdrop sits INSIDE worldRef (z-10):
              ABOVE surrounding photo tiles (z-1) and BEHIND the real origin yellow card (z-20),
              so logo + text + links are immediately visible and zoom down together! */}
          {!introDone && (
            <div
              ref={yellowBackdropRef}
              aria-hidden="true"
              className="pointer-events-none absolute bg-[#FFD900]"
              style={{
                left: -viewport.w / 2,
                top: -viewport.h / 2,
                width: viewport.w,
                height: viewport.h,
                zIndex: 10,
              }}
            />
          )}

          {tiles.map((tile) => {
            const plane = mod(tile.col, 3);
            const colYVar =
              plane === 0
                ? 'var(--col-y-0, 0px)'
                : plane === 1
                  ? 'var(--col-y-1, 0px)'
                  : 'var(--col-y-2, 0px)';
            const colXVar = mod(tile.col, 2) === 0 ? 'var(--col-x-0, 0px)' : 'var(--col-x-1, 0px)';
            const isCenterRing = Math.abs(tile.col) <= 2 && Math.abs(tile.row) <= 1;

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
                    zIndex: tile.isOriginCard && !introDone ? 20 : 2,
                    transform: `translate3d(${colXVar}, ${colYVar}, 0) perspective(1000px) rotateX(var(--tile-rx, 0deg)) rotateY(var(--tile-ry, 0deg)) scale(var(--tile-scale, 1))`,
                  }}
                >
                  <img
                    src={logoUrl}
                    alt="Terra Arthropoda"
                    className="ta-card-reveal block flex-none"
                    style={{ width: logoW, height: logoH }}
                    draggable={false}
                  />

                  <div className="flex flex-col">
                    <div
                      className="ta-card-reveal flex flex-col"
                      style={{ gap: `${Math.round(10 * cardScale)}px` }}
                    >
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
                      className="ta-card-reveal flex items-center"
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
                className="group absolute overflow-hidden bg-[#F4F4F4] will-change-transform"
                style={{
                  left: tile.left,
                  top: tile.top,
                  width: tile.width,
                  height: tile.height,
                  borderRadius: '0px',
                  zIndex: 1,
                  transform: `translate3d(${colXVar}, ${colYVar}, 0) perspective(1000px) rotateX(var(--tile-rx, 0deg)) rotateY(var(--tile-ry, 0deg)) scale(var(--tile-scale, 1))`,
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  crossOrigin="anonymous"
                  loading={isCenterRing ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover will-change-transform"
                  style={{
                    transform:
                      'translate3d(var(--pan-img-x, 0px), var(--pan-img-y, 0px), 0) scale(var(--pan-img-scale, 1.095))',
                    filter: 'var(--pan-blur, none)',
                    ...(photo.objectPosition ? { objectPosition: photo.objectPosition } : {}),
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Floating Flat White Gallery Pill with near-black inverted hover */}
      <div ref={dockRef} className="ta-glass-dock">
        <LiquidGlassPill label="Галерея" href={galleryUrl} icon="none" />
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
