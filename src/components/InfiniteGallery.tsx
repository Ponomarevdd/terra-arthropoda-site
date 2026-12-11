import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { HOME_INFINITE_PHOTOS, type MacroPhoto } from '../data/photos';
import { ArrowUpRightIcon } from './Icons';
import { LiquidGlassPill } from './LiquidGlassPill';
import { PhotoLightbox } from './PhotoLightbox';
import { SplitText } from './SplitText';

interface InfiniteGalleryProps {
  logoUrl: string;
  galleryUrl: string;
  aboutUrl: string;
  gearUrl: string;
}

// Vertical stagger factors for non-card columns (subtle editorial masonry rhythm)
const COL_STAGGER_FACTORS = [-0.24, -0.16, 0, -0.32, -0.09];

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
 * Even integer dimensions guarantee exact pixel alignment between the intro SVG sheet and card.
 */
function computeCardDimensions(w: number, h: number): { colW: number; cardH: number } {
  const rawColW = Math.max(356, Math.min(w * 0.21, h * 0.44));
  const colW = Math.round(rawColW / 2) * 2;
  const cardScale = colW / 362;
  const cardH = Math.round((colW + 100 * cardScale) / 2) * 2;
  return { colW, cardH };
}

/**
 * Smooth asymmetric ease: gentle takeoff, unhurried mid-glide, and a long
 * velvety deceleration tail so the yellow sheet brakes softly into the card.
 * Equivalent to cubic-bezier(0.28, 0.0, 0.12, 1.0).
 */
function easeSoftBrake(x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const x1 = 0.28;
  const x2 = 0.12;
  const sampleX = (t: number) =>
    3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t;
  const sampleY = (t: number) => 3 * (1 - t) * t * t + t * t * t;

  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) * 0.5;
    if (sampleX(mid) < x) lo = mid;
    else hi = mid;
  }
  return sampleY((lo + hi) * 0.5);
}

/**
 * Exact nrly.co vertex shader activation curve (0 = card slot, 1 = fullscreen).
 */
function nrlyLocalProgress(u: number, v: number, uProgress: number): number {
  const top = 1 - v;
  const right = u;
  const bottom = v;
  const activation = top * 0.333333 + (right * 0.333333 + right * bottom * 0.666666);
  const start = activation * 0.5;

  // GLSL smoothstep(start, 1.0, uProgress)
  const raw = (uProgress - start) / (1 - start);
  const t = raw <= 0 ? 0 : raw >= 1 ? 1 : raw;
  return t * t * (3 - 2 * t);
}

/**
 * Exact nrly.co vertex shader deformation math:
 * As uProgress animates 1.0 (fullscreen) -> 0.0 (card slot), each UV point starts moving
 * at a staggered activation time across the diagonal (top-right pulls in first, top-left trails),
 * bending all 4 edges organically like a sheet of paper settling into the card frame.
 */
function evalNrlyVertex(
  u: number,
  v: number,
  uProgress: number,
  screenW: number,
  screenH: number,
  cardW: number,
  cardH: number
): [number, number] {
  const progress = nrlyLocalProgress(u, v, uProgress);

  const scaleX = 1 + (screenW / cardW - 1) * progress;
  const scaleY = 1 + (screenH / cardH - 1) * progress;

  // Centered local coordinates (SVG +Y points down, while WebGL v=1 is top)
  const x = (u - 0.5) * cardW * scaleX;
  const y = (0.5 - v) * cardH * scaleY;
  return [x, y];
}

function buildNrlySheetPath(
  uProgress: number,
  screenW: number,
  screenH: number,
  cardW: number,
  cardH: number,
  steps = 24
): string {
  const pts: string[] = [];

  // Top edge: u = 0 -> 1, v = 1
  for (let i = 0; i <= steps; i++) {
    const [x, y] = evalNrlyVertex(i / steps, 1, uProgress, screenW, screenH, cardW, cardH);
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`);
  }
  // Right edge: u = 1, v = 1 -> 0
  for (let i = 1; i <= steps; i++) {
    const [x, y] = evalNrlyVertex(1, 1 - i / steps, uProgress, screenW, screenH, cardW, cardH);
    pts.push(`L${x.toFixed(2)},${y.toFixed(2)}`);
  }
  // Bottom edge: u = 1 -> 0, v = 0
  for (let i = 1; i <= steps; i++) {
    const [x, y] = evalNrlyVertex(1 - i / steps, 0, uProgress, screenW, screenH, cardW, cardH);
    pts.push(`L${x.toFixed(2)},${y.toFixed(2)}`);
  }
  // Left edge: u = 0, v = 0 -> 1
  for (let i = 1; i < steps; i++) {
    const [x, y] = evalNrlyVertex(0, i / steps, uProgress, screenW, screenH, cardW, cardH);
    pts.push(`L${x.toFixed(2)},${y.toFixed(2)}`);
  }

  pts.push('Z');
  return pts.join(' ');
}

/**
 * Pure 2D coprime lattice stride (1, 5) over 26 photos:
 * Minimum distance between any two identical photos is sqrt(26) ≈ 5.10 cells
 * (5 columns + 1 row, or 1 column + 5 rows), so every tile in any 5x4 viewport is unique.
 */
function getPhotoForCell(col: number, row: number): { photo: MacroPhoto; index: number } {
  const n = HOME_INFINITE_PHOTOS.length;
  const idx = mod(col + row * 5 + 13, n);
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
  const sheetSvgRef = useRef<SVGSVGElement | null>(null);
  const sheetPathRef = useRef<SVGPathElement | null>(null);
  const originContentRef = useRef<HTMLDivElement | null>(null);
  const dockRef = useRef<HTMLDivElement | null>(null);

  const [viewport, setViewport] = useState({ w: 1440, h: 900 });
  const [cellBounds, setCellBounds] = useState({
    minCol: -4,
    maxCol: 4,
    minY: -1600,
    maxY: 1600,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Silky damped camera physics (target -> current lerp + momentum throw)
  const camRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    vx: 0,
    vy: 0,
  });
  const introOffsetRef = useRef({ colY: -220 });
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

  // Synchronized nrly.co opening choreography (centered poster -> center card):
  // 1. From frame 0, fullscreen #FFD900 sheet displays the scaled-up card composition right in the center,
  //    staggering logo -> SplitText name (chars) -> SplitText bio (words) -> links one by one
  // 2. Yellow sheet + centered logo/name/bio/links ALL warp, skew, and shrink together along the nrly.co
  //    diagonal leaf curve (2.85s, soft brake) starting smoothly mid-reveal so motion never stops
  // 3. Surrounding photo columns glide smoothly into vertical alignment behind the peeling sheet
  // 4. Floating white ГАЛЕРЕЯ button enters cleanly as everything locks seamlessly into place
  useEffect(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const { colW, cardH } = computeCardDimensions(w, h);
    const heroScale = Math.min(1.52, Math.max(1.32, (h * 0.76) / cardH));

    const sheetState = { uProgress: 1 };

    if (sheetSvgRef.current) {
      sheetSvgRef.current.setAttribute('viewBox', `${-w / 2} ${-h / 2} ${w} ${h}`);
      sheetSvgRef.current.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    }

    const updateSheetAndCopy = () => {
      const p = sheetState.uProgress;

      if (sheetPathRef.current) {
        // Add 4px bleed at fullscreen so subpixel edges never peek before peel starts
        sheetPathRef.current.setAttribute(
          'd',
          buildNrlySheetPath(p, w + 4, h + 4, colW, cardH, 24)
        );
      }

      // Keep card composition centered on the bending yellow sheet and morph it smoothly into the card
      if (originContentRef.current) {
        const pCenter = nrlyLocalProgress(0.5, 0.5, p);

        // Visual centroid of the 4 moving corners of the yellow sheet
        const [tlX, tlY] = evalNrlyVertex(0, 1, p, w, h, colW, cardH);
        const [trX, trY] = evalNrlyVertex(1, 1, p, w, h, colW, cardH);
        const [brX, brY] = evalNrlyVertex(1, 0, p, w, h, colW, cardH);
        const [blX, blY] = evalNrlyVertex(0, 0, p, w, h, colW, cardH);
        const cx = ((tlX + trX + brX + blX) / 4) * 0.55;
        const cy = ((tlY + trY + brY + blY) / 4) * 0.55;

        // Local surface slope across the middle of the bending sheet
        const [lX, lY] = evalNrlyVertex(0.25, 0.5, p, w, h, colW, cardH);
        const [rX, rY] = evalNrlyVertex(0.75, 0.5, p, w, h, colW, cardH);
        const [tX, tY] = evalNrlyVertex(0.5, 0.75, p, w, h, colW, cardH);
        const [bX, bY] = evalNrlyVertex(0.5, 0.25, p, w, h, colW, cardH);

        const horizAngle = (Math.atan2(rY - lY, rX - lX) * 180) / Math.PI;
        const vertTilt = (Math.atan2(bX - tX, bY - tY) * 180) / Math.PI;
        const sc = 1 + (heroScale - 1) * pCenter;

        originContentRef.current.style.transform =
          `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0) ` +
          `perspective(1200px) skewY(${(horizAngle * 0.65).toFixed(2)}deg) skewX(${(vertTilt * 0.5).toFixed(2)}deg) ` +
          `scale(${sc.toFixed(4)})`;
      }
    };

    // Place fullscreen yellow sheet + centered scaled-up card composition immediately on frame 0.
    // Choreograph a ReactBits-style SplitText reveal sequentially:
    //   0.22s: Logo masked reveal
    //   0.46s: "Дмитрий Пономарёв" character-by-character SplitText wave
    //   0.72s: Yellow paper-sheet morph begins seamlessly while text continues revealing
    //   0.82s: Bio word-by-word SplitText wave
    //   1.18s: "Обо мне ↗" & "Оборудование ↗" masked slide-up
    updateSheetAndCopy();

    const logoEl = originContentRef.current?.querySelector<HTMLElement>('.ta-intro-logo') ?? null;
    const nameChars = Array.from(
      originContentRef.current?.querySelectorAll<HTMLElement>('.ta-split-name') ?? []
    );
    const bioWords = Array.from(
      originContentRef.current?.querySelectorAll<HTMLElement>('.ta-split-bio') ?? []
    );
    const linkItems = Array.from(
      originContentRef.current?.querySelectorAll<HTMLElement>('.ta-split-link') ?? []
    );
    const allIntroEls = [logoEl, ...nameChars, ...bioWords, ...linkItems].filter(
      Boolean
    ) as HTMLElement[];

    const revealTl = gsap.timeline();

    if (logoEl) {
      revealTl.fromTo(
        logoEl,
        { opacity: 0, y: 18, scale: 0.94, clipPath: 'inset(0% 0% 100% 0%)' },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.72,
          ease: 'power3.out',
        },
        0.22
      );
    }

    if (nameChars.length > 0) {
      revealTl.fromTo(
        nameChars,
        { opacity: 0, yPercent: 118, rotate: 4 },
        {
          opacity: 1,
          yPercent: 0,
          rotate: 0,
          duration: 0.72,
          stagger: 0.032,
          ease: 'power3.out',
        },
        0.46
      );
    }

    if (bioWords.length > 0) {
      revealTl.fromTo(
        bioWords,
        { opacity: 0, yPercent: 118 },
        {
          opacity: 1,
          yPercent: 0,
          duration: 0.68,
          stagger: 0.048,
          ease: 'power3.out',
        },
        0.82
      );
    }

    if (linkItems.length > 0) {
      revealTl.fromTo(
        linkItems,
        { opacity: 0, yPercent: 120 },
        {
          opacity: 1,
          yPercent: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: 'power3.out',
        },
        1.18
      );
    }

    let cancelled = false;
    let tl: gsap.core.Timeline | null = null;

    const startMorph = () => {
      if (cancelled) return;

      tl = gsap.timeline({
        onComplete: () => {
          introOffsetRef.current.colY = 0;
          if (stageRef.current) {
            stageRef.current.style.setProperty('--intro-col-y', '0px');
          }
          if (originContentRef.current) {
            // Keep exact GPU identity transform so Chromium never re-rasterizes text on completion
            originContentRef.current.style.transform = 'translate3d(0px, 0px, 0)';
          }
          allIntroEls.forEach((el) => {
            el.style.opacity = '1';
          });
          setIntroDone(true);
        },
      });

      // 1. Unhurried yellow paper-sheet + centered logo & copy morph (2.85s with soft braking tail)
      tl.to(
        sheetState,
        {
          uProgress: 0,
          duration: 2.85,
          ease: easeSoftBrake,
          onUpdate: updateSheetAndCopy,
        },
        0
      );

      // 2. Surrounding columns glide smoothly into position with matching soft deceleration
      tl.fromTo(
        introOffsetRef.current,
        { colY: -220 },
        {
          colY: 0,
          duration: 2.55,
          ease: 'power4.out',
          onUpdate: () => {
            if (stageRef.current) {
              stageRef.current.style.setProperty(
                '--intro-col-y',
                `${introOffsetRef.current.colY.toFixed(2)}px`
              );
            }
          },
        },
        0.32
      );

      // 3. Flat white ГАЛЕРЕЯ button floats up cleanly as the card brakes into place
      if (dockRef.current) {
        tl.fromTo(
          dockRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          1.85
        );
      }
    };

    // Start the sheet morph at 0.72s — right as logo & SplitText name are flowing and bio/links
    // continue revealing smoothly in one uninterrupted motion (capped at 1.05s for center photo decode)
    const eagerImgs = Array.from(
      worldRef.current?.querySelectorAll<HTMLImageElement>('img[data-eager="true"]') ?? []
    );
    const waitImg = (img: HTMLImageElement) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise<void>((resolve) => {
        const done = () => resolve();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      });
    };

    const minBeat = new Promise<void>((resolve) => window.setTimeout(resolve, 720));
    const imagesReady = Promise.race([
      Promise.all(eagerImgs.map(waitImg)),
      new Promise<void>((resolve) => window.setTimeout(resolve, 1050)),
    ]);

    Promise.all([minBeat, imagesReady]).then(startMorph);

    return () => {
      cancelled = true;
      revealTl.kill();
      tl?.kill();
    };
  }, []);

  // Clean up inline opacity/transform/clipPath only AFTER React has removed the opacity-0 intro classes
  useEffect(() => {
    if (introDone && originContentRef.current) {
      const els = originContentRef.current.querySelectorAll<HTMLElement>(
        '.ta-intro-logo, .ta-split-name, .ta-split-bio, .ta-split-link'
      );
      els.forEach((el) => {
        el.style.opacity = '';
        el.style.transform = '';
        el.style.clipPath = '';
      });
    }
  }, [introDone]);

  // 120 FPS silky camera loop:
  // Smooth damped target->current camera lerp + pure-2D kinetic flex/scale & inner photo shift while moving
  // (pure 2D transforms avoid Windows Chromium 3D perspective clip-plane & layer-budget artifacts on fast scroll).
  useEffect(() => {
    let rafId = 0;
    let curSkewX = 0;
    let curSkewY = 0;
    let curTileScale = 1;
    let curImgX = 0;
    let curImgY = 0;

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

      // Smooth damped lerp toward target camera position (extra-silky glide on wheel/coasting)
      const lerpFactor = dragging ? 0.15 : 0.068;
      const prevX = cam.x;
      const prevY = cam.y;
      cam.x += (cam.targetX - cam.x) * lerpFactor;
      cam.y += (cam.targetY - cam.y) * lerpFactor;

      const actualVx = cam.x - prevX;
      const actualVy = cam.y - prevY;
      const speed = Math.hypot(actualVx, actualVy);

      // Subtle pure-2D inertial flex + inner-photo shift while moving (zero Z-axis clipping)
      const targetSkewX = Math.max(-2.2, Math.min(2.2, -actualVx * 0.055));
      const targetSkewY = Math.max(-2.2, Math.min(2.2, -actualVy * 0.055));
      const targetTileScale = 1 - Math.min(speed * 0.0009, 0.028);
      const targetImgX = Math.max(-16, Math.min(16, actualVx * 0.45));
      const targetImgY = Math.max(-16, Math.min(16, actualVy * 0.45));

      curSkewX += (targetSkewX - curSkewX) * 0.11;
      curSkewY += (targetSkewY - curSkewY) * 0.11;
      curTileScale += (targetTileScale - curTileScale) * 0.11;
      curImgX += (targetImgX - curImgX) * 0.12;
      curImgY += (targetImgY - curImgY) * 0.12;

      if (stageRef.current) {
        stageRef.current.style.setProperty('--tile-sx', `${curSkewX.toFixed(3)}deg`);
        stageRef.current.style.setProperty('--tile-sy', `${curSkewY.toFixed(3)}deg`);
        stageRef.current.style.setProperty('--tile-scale', curTileScale.toFixed(4));
        stageRef.current.style.setProperty('--pan-img-x', `${curImgX.toFixed(2)}px`);
        stageRef.current.style.setProperty('--pan-img-y', `${curImgY.toFixed(2)}px`);

        const imgZoom = 1.07 + Math.min(speed * 0.001, 0.036);
        stageRef.current.style.setProperty('--pan-img-scale', imgZoom.toFixed(4));
      }

      if (worldRef.current) {
        worldRef.current.style.transform = `translate3d(${(-cam.x).toFixed(2)}px, ${(-cam.y).toFixed(2)}px, 0)`;
      }

      // Generous 2.4-cell overscan past all 4 edges in true world pixels so card columns never leave gaps
      const halfW = viewport.w / 2 + metrics.colStep * 2.4;
      const halfH = viewport.h / 2 + metrics.rowStep * 2.5;
      const minCol = Math.floor((cam.x - halfW) / metrics.colStep);
      const maxCol = Math.ceil((cam.x + halfW) / metrics.colStep);
      const minY = Math.floor((cam.y - halfH) / metrics.rowStep) * metrics.rowStep;
      const maxY = Math.ceil((cam.y + halfH) / metrics.rowStep) * metrics.rowStep;

      const prev = boundsRef.current;
      if (
        minCol !== prev.minCol ||
        maxCol !== prev.maxCol ||
        minY !== prev.minY ||
        maxY !== prev.maxY
      ) {
        const next = { minCol, maxCol, minY, maxY };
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
      if (lightboxIndex !== null || !introDone) return;
      e.preventDefault();
      const mult = e.deltaMode === 1 ? 28 : 1;
      const dx = Math.max(-160, Math.min(160, e.deltaX * mult));
      const dy = Math.max(-160, Math.min(160, e.deltaY * mult));
      camRef.current.vx = 0;
      camRef.current.vy = 0;
      camRef.current.targetX += dx * 0.62;
      camRef.current.targetY += dy * 0.62;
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
        const minBlock =
          Math.floor((cellBounds.minY - halfBlockShift + cardH / 2) / blockH) - 1;
        const maxBlock =
          Math.ceil((cellBounds.maxY - halfBlockShift + cardH / 2) / blockH) + 1;

        for (let blockIdx = minBlock; blockIdx <= maxBlock; blockIdx++) {
          const blockBase = Math.round(-cardH / 2 + blockIdx * blockH + halfBlockShift);

          items.push({
            key: `card:${col}:${blockIdx}`,
            col,
            row: blockIdx * 4,
            left,
            top: blockBase,
            width: colW,
            height: cardH,
            isBrandCard: true,
            isOriginCard: col === 0 && blockIdx === 0,
          });

          for (let slot = 1; slot <= 3; slot++) {
            const top = blockBase + cardH + gap + (slot - 1) * rowStep;
            const visualRow = Math.round((top + tileH / 2) / rowStep);
            const { photo, index } = getPhotoForCell(col, visualRow);
            items.push({
              key: `p:${col}:${blockIdx}:${slot}`,
              col,
              row: visualRow,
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
        const minRow = Math.floor((cellBounds.minY - stagger + tileH / 2) / rowStep) - 1;
        const maxRow = Math.ceil((cellBounds.maxY - stagger + tileH / 2) / rowStep) + 1;
        for (let row = minRow; row <= maxRow; row++) {
          const top = Math.round(row * rowStep - tileH / 2 + stagger);
          const visualRow = Math.round((top + tileH / 2) / rowStep);
          const { photo, index } = getPhotoForCell(col, visualRow);
          items.push({
            key: `${col}:${row}`,
            col,
            row: visualRow,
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
        className="absolute inset-0"
        style={{
          ['--intro-col-y' as string]: '-220px',
        }}
      >
        <div
          ref={worldRef}
          className="absolute left-1/2 top-1/2 will-change-transform"
          style={{
            transform: 'translate3d(0px, 0px, 0)',
          }}
        >
          {/* Exact nrly.co paper-sheet deforming yellow SVG (z-10: above photos z-1, behind origin card content z-20) */}
          {!introDone && (
            <svg
              ref={sheetSvgRef}
              aria-hidden="true"
              viewBox="-50 -50 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute overflow-visible"
              style={{
                left: '-50vw',
                top: '-50vh',
                width: '100vw',
                height: '100vh',
                zIndex: 10,
              }}
            >
              <path
                ref={sheetPathRef}
                d="M-60,-60 L60,-60 L60,60 L-60,60 Z"
                fill="#FFD900"
              />
            </svg>
          )}

          {tiles.map((tile) => {
            const isCenterRing = Math.abs(tile.col) <= 2 && Math.abs(tile.row) <= 1;
            const tileTransform =
              tile.col !== 0
                ? 'translate3d(0, var(--intro-col-y, 0px), 0) skew(var(--tile-sx, 0deg), var(--tile-sy, 0deg)) scale(var(--tile-scale, 1))'
                : 'translate3d(0, 0, 0) skew(var(--tile-sx, 0deg), var(--tile-sy, 0deg)) scale(var(--tile-scale, 1))';

            if (tile.isBrandCard) {
              const isOriginIntro = tile.isOriginCard && !introDone;
              return (
                <article
                  key={tile.key}
                  className="absolute flex flex-col justify-between text-[#0B0B0B] will-change-transform"
                  style={{
                    left: tile.left,
                    top: tile.top,
                    width: tile.width,
                    height: tile.height,
                    padding: `${cardPadding}px`,
                    borderRadius: '0px',
                    cursor: 'default',
                    // During intro, the deforming SVG sheet provides the exact #FFD900 surface of the origin card
                    backgroundColor: isOriginIntro ? 'transparent' : '#FFD900',
                    zIndex: isOriginIntro ? 20 : 2,
                    transform: tileTransform,
                  }}
                >
                  <div
                    ref={tile.isOriginCard ? originContentRef : undefined}
                    className="flex h-full w-full flex-col justify-between will-change-transform"
                    style={{ transformOrigin: '50% 50%' }}
                  >
                    <img
                      src={logoUrl}
                      alt="Terra Arthropoda"
                      className={`block flex-none ${
                        tile.isOriginCard ? 'ta-intro-logo' : ''
                      } ${isOriginIntro ? 'opacity-0' : ''}`}
                      style={{
                        width: logoW,
                        height: logoH,
                      }}
                      draggable={false}
                    />

                    <div className="flex flex-col">
                      <div
                        className="flex flex-col"
                        style={{
                          gap: `${Math.round(10 * cardScale)}px`,
                        }}
                      >
                        <h1
                          className="m-0 font-bold text-[#0B0B0B]"
                          style={{
                            fontSize: `${nameSize}px`,
                            lineHeight: 1.15,
                            letterSpacing: '-0.02em',
                          }}
                        >
                          <SplitText
                            text="Дмитрий Пономарёв"
                            splitBy="chars"
                            animated={tile.isOriginCard}
                            hiddenBeforeIntro={isOriginIntro}
                            unitClass="ta-split-name"
                          />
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
                          <SplitText
                            text={'Макрофотограф насекомых, пауков и\u00A0прочих беспозвоночных в\u00A0дикой\u00A0природе.'}
                            splitBy="words"
                            animated={tile.isOriginCard}
                            hiddenBeforeIntro={isOriginIntro}
                            unitClass="ta-split-bio"
                          />
                        </p>
                      </div>

                      <nav
                        className="flex items-center"
                        style={{
                          marginTop: `${linksMt}px`,
                          gap: `${linksGap}px`,
                        }}
                        aria-label="Навигация"
                      >
                        <span className={isOriginIntro ? 'inline-flex overflow-hidden' : 'inline-flex'}>
                          <a
                            href={aboutUrl}
                            className={`ta-link-arrow ${
                              tile.isOriginCard ? 'ta-split-link' : ''
                            } ${isOriginIntro ? 'opacity-0' : ''}`}
                            style={{ fontSize: `${linkSize}px` }}
                          >
                            <span>Обо мне</span>
                            <ArrowUpRightIcon />
                          </a>
                        </span>
                        <span className={isOriginIntro ? 'inline-flex overflow-hidden' : 'inline-flex'}>
                          <a
                            href={gearUrl}
                            className={`ta-link-arrow ${
                              tile.isOriginCard ? 'ta-split-link' : ''
                            } ${isOriginIntro ? 'opacity-0' : ''}`}
                            style={{ fontSize: `${linkSize}px` }}
                          >
                            <span>Оборудование</span>
                            <ArrowUpRightIcon />
                          </a>
                        </span>
                      </nav>
                    </div>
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
                className="group absolute overflow-hidden bg-[#F4F4F4]"
                style={{
                  left: tile.left,
                  top: tile.top,
                  width: tile.width,
                  height: tile.height,
                  borderRadius: '0px',
                  zIndex: 1,
                  contain: 'layout paint',
                  transform: tileTransform,
                }}
              >
                <img
                  src={photo.thumb ?? photo.src}
                  alt={photo.alt}
                  data-eager={isCenterRing ? 'true' : undefined}
                  loading={isCenterRing ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover"
                  style={{
                    transform:
                      'translate3d(var(--pan-img-x, 0px), var(--pan-img-y, 0px), 0) scale(var(--pan-img-scale, 1.07))',
                    ...(photo.objectPosition ? { objectPosition: photo.objectPosition } : {}),
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Floating Flat White Gallery Pill with near-black inverted hover */}
      <div ref={dockRef} className="ta-glass-dock" style={{ opacity: introDone ? 1 : 0 }}>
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