import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Share2,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BackCover, FrontCover } from './Covers';
import { FinaleIndexPage, NotePage } from './NotePages';
import {
  CHAPTERS,
  TOTAL_PDF_PAGES,
  TOTAL_SPREADS,
  getChapterForPage,
} from '../data/notesCatalog';
import { soundEngine } from '../utils/soundEngine';

const TOTAL_LEAVES = TOTAL_SPREADS; // 44 physical leaves (0..43)
const PAGE_W = 408;
const PAGE_H = 544;
const FLAP_W = 196;
const BOOK_THICKNESS_PX = 18;
const DRAG_THRESHOLD_PX = 8;

// Restricted front-only 3D tilt cone when book is OPEN (prevents flipping around to back view!)
const OPEN_MAX_YAW = 40;
const OPEN_MAX_PITCH = 34;

interface ResponsiveFitResult {
  scale: number;
  offsetY: number;
}

function computeResponsiveFit(
  vw: number,
  vh: number,
  spread: number,
  flapOpen: boolean
): ResponsiveFitResult {
  const isClosed = spread === 0 || spread === TOTAL_LEAVES;

  if (vw < 768) {
    const neededW = isClosed ? 460 : flapOpen ? 1090 : 870;
    const neededH = 620;
    const padX = vw < 480 ? 12 : 20;
    const padY = vh < 600 ? 44 : 68;
    const raw = Math.min((vw - padX * 2) / neededW, (vh - padY * 2) / neededH);
    return {
      scale: Math.max(0.32, Math.min(2.0, raw)),
      offsetY: vh < 600 ? -16 : -22,
    };
  }

  const availW = vw - 130;
  const availH = vh - 118;
  const neededW = isClosed ? 490 : flapOpen ? 1090 : 876;
  const neededH = 590;
  const scale = Math.min(availW / neededW, availH / neededH);

  return {
    scale: Math.max(0.45, Math.min(3.4, scale)),
    offsetY: -18,
  };
}

function clampPan(panX: number, panY: number, zoom: number): { x: number; y: number } {
  if (zoom <= 1.02) return { x: 0, y: 0 };
  const maxX = Math.max(0, (zoom - 1) * 440);
  const maxY = Math.max(0, (zoom - 1) * 320);
  return {
    x: Math.max(-maxX, Math.min(maxX, panX)),
    y: Math.max(-maxY, Math.min(maxY, panY)),
  };
}

export const PassportBook3D: React.FC = () => {
  const [currentSpread, setCurrentSpread] = useState<number>(0);
  const [isFlapOpen, setIsFlapOpen] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);
  const [isViewModified, setIsViewModified] = useState<boolean>(false);
  const [isZoomedIn, setIsZoomedIn] = useState<boolean>(false);
  const [zoomShortcutTip, setZoomShortcutTip] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const zoomTipTimerRef = useRef<number | null>(null);

  const showZoomShortcutTemp = useCallback(() => {
    setZoomShortcutTip('Shortcut: Ctrl + Plus (+) Zoom In  ·  Ctrl + Minus (-) Zoom Out  ·  Ctrl + 0 Reset');
    if (zoomTipTimerRef.current !== null) window.clearTimeout(zoomTipTimerRef.current);
    zoomTipTimerRef.current = window.setTimeout(() => setZoomShortcutTip(null), 5000);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2200);
  }, []);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const bookRigRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const leafRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  const initialFit =
    typeof window !== 'undefined'
      ? computeResponsiveFit(window.innerWidth, window.innerHeight, 0, false)
      : { scale: 0.96, offsetY: -18 };

  const physicsRef = useRef({
    rotX: 0,
    rotY: 0,
    targetRotX: 0,
    targetRotY: 0,
    velX: 0,
    velY: 0,
    zoom: 1,
    targetZoom: 1,
    // Smooth 2D pan offset so mouse & touch can inspect ANY specific area/part of a page!
    panX: 0,
    panY: 0,
    targetPanX: 0,
    targetPanY: 0,
    vpScale: initialFit.scale,
    targetVpScale: initialFit.scale,
    vpOffsetY: initialFit.offsetY,
    targetVpOffsetY: initialFit.offsetY,
    shiftX: -PAGE_W / 2,
    targetShiftX: -PAGE_W / 2,
    leafAngles: Array.from({ length: TOTAL_LEAVES }, () => 0),
    leafVels: Array.from({ length: TOTAL_LEAVES }, () => 0),
    targetSpread: 0,
  });

  const pointerStateRef = useRef<{
    activePointers: Map<number, { x: number; y: number }>;
    primaryId: number | null;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    lastTime: number;
    isDragging: boolean;
    mode: 'orbit' | 'pan';
    initialPinchDist: number | null;
    initialZoom: number;
  }>({
    activePointers: new Map(),
    primaryId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    isDragging: false,
    mode: 'orbit',
    initialPinchDist: null,
    initialZoom: 1,
  });

  const suppressClickRef = useRef<boolean>(false);
  const foldTimerRef = useRef<number | null>(null);
  const currentSpreadRef = useRef<number>(0);
  const isFlapOpenRef = useRef<boolean>(false);
  const lastModifiedRef = useRef<boolean>(false);
  const lastZoomedRef = useRef<boolean>(false);

  useEffect(() => {
    isFlapOpenRef.current = isFlapOpen;
  }, [isFlapOpen]);

  // Responsive stage fit calculation
  useEffect(() => {
    const computeScale = () => {
      const next = computeResponsiveFit(
        window.innerWidth,
        window.innerHeight,
        currentSpread,
        isFlapOpen
      );
      physicsRef.current.targetVpScale = next.scale;
      physicsRef.current.targetVpOffsetY = next.offsetY;
    };
    computeScale();
    window.addEventListener('resize', computeScale);
    return () => window.removeEventListener('resize', computeScale);
  }, [currentSpread, isFlapOpen]);

  // Update spine centering X & strictly enforce front-only 3D cone when book is OPEN!
  useEffect(() => {
    const p = physicsRef.current;
    p.targetSpread = currentSpread;
    currentSpreadRef.current = currentSpread;

    const isOpenNow = currentSpread > 0 && currentSpread < TOTAL_LEAVES;

    if (currentSpread === 0) {
      p.targetShiftX = -PAGE_W / 2;
    } else if (currentSpread === TOTAL_LEAVES) {
      p.targetShiftX = PAGE_W / 2;
    } else if (isFlapOpen) {
      p.targetShiftX = -104;
    } else {
      p.targetShiftX = 0;
    }

    // When opening the book, clamp rotation strictly to the front-facing cone (NO 3D back view when open!)
    if (isOpenNow) {
      p.rotY = ((p.rotY + 180) % 360 + 360) % 360 - 180;
      p.targetRotY = Math.max(-OPEN_MAX_YAW, Math.min(OPEN_MAX_YAW, p.rotY));
      p.targetRotX = Math.max(-OPEN_MAX_PITCH, Math.min(OPEN_MAX_PITCH, p.targetRotX));
      p.velX = 0;
      p.velY = 0;
    }
  }, [currentSpread, isFlapOpen]);

  const goToSpread = useCallback((rawNext: number) => {
    const next = Math.max(0, Math.min(TOTAL_LEAVES, rawNext));
    if (foldTimerRef.current !== null) {
      window.clearTimeout(foldTimerRef.current);
      foldTimerRef.current = null;
    }

    const prev = currentSpreadRef.current;
    if (next === prev) return;

    const commitTurn = () => {
      const from = currentSpreadRef.current;
      if (next === from) return;

      const p = physicsRef.current;
      // Reset pan smoothly to center on page turn
      p.targetPanX = 0;
      p.targetPanY = 0;

      if (Math.abs(next - from) > 3) {
        for (let i = 0; i < TOTAL_LEAVES; i++) {
          if (next > from) {
            if (i < next - 1) {
              p.leafAngles[i] = -180;
              p.leafVels[i] = 0;
            }
          } else {
            if (i > next) {
              p.leafAngles[i] = 0;
              p.leafVels[i] = 0;
            }
          }
        }
      }

      if (from === 0 && next > 0) {
        soundEngine.playCoverThud(true);
      } else if (next === 0 || next === TOTAL_LEAVES) {
        soundEngine.playCoverThud(false);
      } else {
        soundEngine.playPageFlip(next > from ? 'forward' : 'backward');
      }

      currentSpreadRef.current = next;
      setCurrentSpread(next);
    };

    if (isFlapOpenRef.current) {
      isFlapOpenRef.current = false;
      setIsFlapOpen(false);
      soundEngine.playPaperCrease(false);
      foldTimerRef.current = window.setTimeout(commitTurn, 95);
      return;
    }

    commitTurn();
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      soundEngine.unlock();
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSpread(currentSpreadRef.current + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSpread(currentSpreadRef.current - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSpread(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSpread(TOTAL_LEAVES);
      } else if (e.key === 'r' || e.key === 'R') {
        const p = physicsRef.current;
        p.rotY = ((p.rotY + 180) % 360 + 360) % 360 - 180;
        p.targetRotX = 0;
        p.targetRotY = 0;
        p.velX = 0;
        p.velY = 0;
        p.targetZoom = 1;
        p.targetPanX = 0;
        p.targetPanY = 0;
      } else if ((e.ctrlKey || e.metaKey) && (e.key === '=' || e.key === '+' || e.code === 'NumpadAdd')) {
        e.preventDefault();
        physicsRef.current.targetZoom = Math.min(3.2, physicsRef.current.targetZoom + 0.3);
      } else if ((e.ctrlKey || e.metaKey) && (e.key === '-' || e.key === '_' || e.code === 'NumpadSubtract')) {
        e.preventDefault();
        const nextZ = Math.max(0.65, physicsRef.current.targetZoom - 0.3);
        physicsRef.current.targetZoom = nextZ;
        const clamped = clampPan(physicsRef.current.targetPanX, physicsRef.current.targetPanY, nextZ);
        physicsRef.current.targetPanX = clamped.x;
        physicsRef.current.targetPanY = clamped.y;
      } else if ((e.ctrlKey || e.metaKey) && e.key === '0') {
        e.preventDefault();
        const p = physicsRef.current;
        p.targetZoom = 1;
        p.targetPanX = 0;
        p.targetPanY = 0;
      } else if (e.key === '=' || e.key === '+') {
        physicsRef.current.targetZoom = Math.min(3.2, physicsRef.current.targetZoom + 0.25);
      } else if (e.key === '-' || e.key === '_') {
        const nextZ = Math.max(0.65, physicsRef.current.targetZoom - 0.25);
        physicsRef.current.targetZoom = nextZ;
        const clamped = clampPan(physicsRef.current.targetPanX, physicsRef.current.targetPanY, nextZ);
        physicsRef.current.targetPanX = clamped.x;
        physicsRef.current.targetPanY = clamped.y;
      } else if (e.key === 'm' || e.key === 'M') {
        setMuted((prev) => {
          const next = !prev;
          soundEngine.setMuted(next);
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goToSpread]);

  // 60/120fps requestAnimationFrame 3D Spring, Pan & Windowed Leaf Physics Loop
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    let prevRigTransform = '';
    let prevFoilKey = '';
    let prevShadowTransform = '';

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - lastTs) / 1000));
      lastTs = now;

      const p = physicsRef.current;
      const ptr = pointerStateRef.current;
      const isOpenBook = p.targetSpread > 0 && p.targetSpread < TOTAL_LEAVES;

      // 1. Momentum inertia (strictly clamped to front-only cone when book is OPEN!)
      if (!ptr.isDragging) {
        if (Math.abs(p.velX) > 0.01 || Math.abs(p.velY) > 0.01) {
          p.targetRotY += p.velX * dt * 60;
          p.targetRotX += p.velY * dt * 60;
          p.velX *= Math.pow(0.88, dt * 60);
          p.velY *= Math.pow(0.88, dt * 60);

          if (isOpenBook) {
            p.targetRotY = Math.max(-OPEN_MAX_YAW, Math.min(OPEN_MAX_YAW, p.targetRotY));
            p.targetRotX = Math.max(-OPEN_MAX_PITCH, Math.min(OPEN_MAX_PITCH, p.targetRotX));
          } else {
            p.targetRotX = Math.max(-75, Math.min(75, p.targetRotX));
          }
        }
      }

      // 2. Smooth exponential springs for 3D orbit, zoom, pan, and spine shift
      const orbitEase = 1 - Math.exp(-18 * dt);
      p.rotX += (p.targetRotX - p.rotX) * orbitEase;
      p.rotY += (p.targetRotY - p.rotY) * orbitEase;
      p.zoom += (p.targetZoom - p.zoom) * orbitEase;
      p.panX += (p.targetPanX - p.panX) * orbitEase;
      p.panY += (p.targetPanY - p.panY) * orbitEase;

      if (Math.abs(p.targetRotX - p.rotX) < 0.01) p.rotX = p.targetRotX;
      if (Math.abs(p.targetRotY - p.rotY) < 0.01) p.rotY = p.targetRotY;
      if (Math.abs(p.targetZoom - p.zoom) < 0.001) p.zoom = p.targetZoom;
      if (Math.abs(p.targetPanX - p.panX) < 0.08) p.panX = p.targetPanX;
      if (Math.abs(p.targetPanY - p.panY) < 0.08) p.panY = p.targetPanY;

      const posEase = 1 - Math.exp(-26 * dt);
      p.shiftX += (p.targetShiftX - p.shiftX) * posEase;
      p.vpScale += (p.targetVpScale - p.vpScale) * posEase;
      p.vpOffsetY += (p.targetVpOffsetY - p.vpOffsetY) * posEase;
      if (Math.abs(p.targetShiftX - p.shiftX) < 0.08) p.shiftX = p.targetShiftX;
      if (Math.abs(p.targetVpScale - p.vpScale) < 0.001) p.vpScale = p.targetVpScale;
      if (Math.abs(p.targetVpOffsetY - p.vpOffsetY) < 0.08) p.vpOffsetY = p.targetVpOffsetY;

      const modifiedNow =
        Math.abs(p.targetRotX) > 1.5 ||
        Math.abs(p.targetRotY) > 1.5 ||
        Math.abs(p.targetZoom - 1) > 0.03 ||
        Math.abs(p.targetPanX) > 3 ||
        Math.abs(p.targetPanY) > 3;
      if (modifiedNow !== lastModifiedRef.current) {
        lastModifiedRef.current = modifiedNow;
        setIsViewModified(modifiedNow);
      }

      const zoomedNow = p.targetZoom > 1.04;
      if (zoomedNow !== lastZoomedRef.current) {
        lastZoomedRef.current = zoomedNow;
        setIsZoomedIn(zoomedNow);
      }

      // 3. Fast, snappy critically-damped page turn (~165ms)
      const stiffness = 560;
      const damping = 46;

      for (let i = 0; i < TOTAL_LEAVES; i++) {
        const goal = i < p.targetSpread ? -180 : 0;
        const disp = p.leafAngles[i] - goal;
        if (disp === 0 && p.leafVels[i] === 0) continue;

        const accel = -stiffness * disp - damping * p.leafVels[i];
        p.leafVels[i] += accel * dt;
        p.leafAngles[i] += p.leafVels[i] * dt;

        if (Math.abs(goal - p.leafAngles[i]) < 0.25 && Math.abs(p.leafVels[i]) < 1.5) {
          p.leafAngles[i] = goal;
          p.leafVels[i] = 0;
        }
        p.leafAngles[i] = Math.max(-180, Math.min(0, p.leafAngles[i]));
      }

      for (let i = 0; i < TOTAL_LEAVES - 1; i++) {
        const inAir = p.leafAngles[i] < -0.5 && p.leafAngles[i] > -179.5;
        if (!inAir) continue;
        if (p.leafAngles[i + 1] < p.leafAngles[i] + 8) {
          p.leafAngles[i + 1] = Math.min(0, p.leafAngles[i] + 8);
        }
      }
      for (let i = TOTAL_LEAVES - 1; i > 0; i--) {
        const inAir = p.leafAngles[i] < -0.5 && p.leafAngles[i] > -179.5;
        if (!inAir) continue;
        if (p.leafAngles[i - 1] > p.leafAngles[i] - 8) {
          p.leafAngles[i - 1] = Math.max(-180, p.leafAngles[i] - 8);
        }
      }

      // 4. Dirty-checked DOM writes on rig (including panX, panY) & shadow
      const totalScale = p.vpScale * p.zoom;
      if (bookRigRef.current) {
        const isFlat = Math.abs(p.rotX) < 0.02 && Math.abs(p.rotY) < 0.02;
        const scalePart = Math.abs(totalScale - 1) < 0.002 ? '' : ` scale(${totalScale.toFixed(4)})`;
        const rotPart = isFlat
          ? ''
          : ` rotateX(${p.rotX.toFixed(2)}deg) rotateY(${p.rotY.toFixed(2)}deg)`;
        const rigX = p.shiftX * totalScale + p.panX;
        const rigY = p.vpOffsetY + p.panY;
        const nextRigTransform = `translate3d(${rigX.toFixed(2)}px, ${rigY.toFixed(
          2
        )}px, 0px)${scalePart}${rotPart}`;
        if (nextRigTransform !== prevRigTransform) {
          prevRigTransform = nextRigTransform;
          bookRigRef.current.style.transform = nextRigTransform;
        }

        const sheenX = (50 + Math.sin((p.rotY * Math.PI) / 180) * 45).toFixed(1);
        const sheenY = (50 - Math.sin((p.rotX * Math.PI) / 180) * 45).toFixed(1);
        const foilKey = `${sheenX}|${sheenY}`;
        if (foilKey !== prevFoilKey) {
          prevFoilKey = foilKey;
          bookRigRef.current.style.setProperty('--foil-x', `${sheenX}%`);
          bookRigRef.current.style.setProperty('--foil-y', `${sheenY}%`);
        }
      }

      if (shadowRef.current) {
        const isClosedFront = p.targetSpread === 0;
        const isClosedBack = p.targetSpread === TOTAL_LEAVES;
        const flapOffset = !isClosedFront && !isClosedBack && isFlapOpenRef.current ? FLAP_W * 0.45 : 0;
        const visualCenterX = isClosedFront
          ? p.shiftX + PAGE_W / 2
          : isClosedBack
          ? p.shiftX - PAGE_W / 2
          : p.shiftX + flapOffset;

        const sx = (visualCenterX - Math.sin((p.rotY * Math.PI) / 180) * 26) * totalScale + p.panX;
        const sy = p.vpOffsetY + (18 + Math.sin((p.rotX * Math.PI) / 180) * 24) * totalScale + p.panY;
        const isClosed = isClosedFront || isClosedBack;
        const shadowScaleX = isClosed ? 0.51 : isFlapOpenRef.current ? 1.22 : 1;
        const nextShadowTransform = `translate3d(calc(-50% + ${sx.toFixed(
          1
        )}px), calc(-50% + ${sy.toFixed(1)}px), -24px) scale(${(
          totalScale * shadowScaleX
        ).toFixed(3)}, ${totalScale.toFixed(3)})`;
        if (nextShadowTransform !== prevShadowTransform) {
          prevShadowTransform = nextShadowTransform;
          shadowRef.current.style.transform = nextShadowTransform;
        }
      }

      let topLeftFlatIdx = -1;
      let topRightFlatIdx = TOTAL_LEAVES;
      for (let i = 0; i < TOTAL_LEAVES; i++) {
        const a = p.leafAngles[i];
        if (a <= -179.85 && i > topLeftFlatIdx) topLeftFlatIdx = i;
        if (a >= -0.15 && i < topRightFlatIdx) topRightFlatIdx = i;
      }

      const isClosedBook = p.targetSpread === 0 || p.targetSpread === TOTAL_LEAVES;
      leafRefs.current.forEach((el, i) => {
        const angle = p.leafAngles[i];
        const t = -angle / 180;
        const isFlatLeft = angle <= -179.85;
        const isFlatRight = angle >= -0.15;

        const isOuterCoverWhenClosed = isClosedBook && (i === 0 || i === TOTAL_LEAVES - 1);
        const isVisible =
          isOuterCoverWhenClosed ||
          (!isFlatLeft && !isFlatRight) ||
          (isFlatLeft && i === topLeftFlatIdx) ||
          (isFlatRight && i === topRightFlatIdx);

        const nextVis = isVisible ? 'visible' : 'hidden';
        if (nextVis !== el.dataset.vis) {
          el.dataset.vis = nextVis;
          el.style.visibility = nextVis;
        }

        const zRight = ((TOTAL_LEAVES - 1 - i) / (TOTAL_LEAVES - 1)) * BOOK_THICKNESS_PX;
        const zLeft = (i / (TOTAL_LEAVES - 1)) * BOOK_THICKNESS_PX;
        const worldZ = (1 - t) * zRight + t * zLeft;

        const isAnimating = !isFlatLeft && !isFlatRight;
        let zIdx: number;
        if (isAnimating) {
          const apexScore = Math.round((1 - Math.abs(0.5 - t) * 2) * 20);
          zIdx = TOTAL_LEAVES + 20 + apexScore;
        } else if (isFlatLeft) {
          zIdx = i + 1;
        } else {
          zIdx = TOTAL_LEAVES - i;
        }

        const nextZ = String(zIdx);
        if (nextZ !== el.dataset.z) {
          el.dataset.z = nextZ;
          el.style.zIndex = nextZ;
        }

        const nextT = `translate3d(0px, 0px, ${worldZ.toFixed(2)}px) rotateY(${angle.toFixed(2)}deg)`;
        if (nextT !== el.dataset.t) {
          el.dataset.t = nextT;
          el.style.transform = nextT;
        }
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  /* ==========================================================================
   * 3D ORBIT (RESTRICTED WHEN OPEN) + ZOOM-TO-POINTER + MOUSE/TOUCH AREA PAN
   * ========================================================================== */

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    soundEngine.unlock();
    suppressClickRef.current = false;

    if (
      (e.target as HTMLElement).closest('.corner-utilities') ||
      (e.target as HTMLElement).closest('.stage-nav-arrow') ||
      (e.target as HTMLElement).closest('.stage-top-back') ||
      (e.target as HTMLElement).closest('.book-bottom-dock')
    ) {
      return;
    }

    const ptr = pointerStateRef.current;
    ptr.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (ptr.activePointers.size === 1) {
      ptr.primaryId = e.pointerId;
      ptr.startX = e.clientX;
      ptr.startY = e.clientY;
      ptr.lastX = e.clientX;
      ptr.lastY = e.clientY;
      ptr.lastTime = performance.now();
      ptr.isDragging = false;
      // When zoomed in (> 1.04x), dragging glides directly to any specific part/area of the page!
      ptr.mode = physicsRef.current.targetZoom > 1.04 && !e.shiftKey ? 'pan' : 'orbit';
      physicsRef.current.velX = 0;
      physicsRef.current.velY = 0;
    } else if (ptr.activePointers.size === 2) {
      const pts = Array.from(ptr.activePointers.values());
      ptr.initialPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      ptr.initialZoom = physicsRef.current.targetZoom;
      ptr.isDragging = true;
      suppressClickRef.current = true;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const ptr = pointerStateRef.current;
    if (!ptr.activePointers.has(e.pointerId)) return;
    ptr.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // 2-finger pinch-to-zoom on mobile/tablet
    if (ptr.activePointers.size === 2 && ptr.initialPinchDist) {
      const pts = Array.from(ptr.activePointers.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const ratio = dist / Math.max(20, ptr.initialPinchDist);
      const nextZ = Math.max(0.65, Math.min(3.2, ptr.initialZoom * ratio));
      physicsRef.current.targetZoom = nextZ;
      const clamped = clampPan(physicsRef.current.targetPanX, physicsRef.current.targetPanY, nextZ);
      physicsRef.current.targetPanX = clamped.x;
      physicsRef.current.targetPanY = clamped.y;
      return;
    }

    if (e.pointerId !== ptr.primaryId) return;

    const totalDist = Math.hypot(e.clientX - ptr.startX, e.clientY - ptr.startY);
    if (!ptr.isDragging && totalDist > DRAG_THRESHOLD_PX) {
      ptr.isDragging = true;
      suppressClickRef.current = true;
      ptr.lastX = e.clientX;
      ptr.lastY = e.clientY;
      ptr.lastTime = performance.now();
      try {
        stageRef.current?.setPointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }

    if (ptr.isDragging) {
      const now = performance.now();
      const dtMs = Math.max(4, now - ptr.lastTime);
      const dx = e.clientX - ptr.lastX;
      const dy = e.clientY - ptr.lastY;
      const p = physicsRef.current;

      if (ptr.mode === 'pan') {
        // Direct mouse & touch panning to any specific area/section of the page!
        const nextPan = clampPan(p.targetPanX + dx, p.targetPanY + dy, p.targetZoom);
        p.targetPanX = nextPan.x;
        p.targetPanY = nextPan.y;
      } else {
        const isOpenBook = p.targetSpread > 0 && p.targetSpread < TOTAL_LEAVES;
        const yawDelta = dx * (isOpenBook ? 0.34 : 0.52);
        const pitchDelta = -dy * (isOpenBook ? 0.3 : 0.45);

        if (isOpenBook) {
          // STRICTLY restrict 3D back view when book is open!
          p.targetRotY = Math.max(-OPEN_MAX_YAW, Math.min(OPEN_MAX_YAW, p.targetRotY + yawDelta));
          p.targetRotX = Math.max(-OPEN_MAX_PITCH, Math.min(OPEN_MAX_PITCH, p.targetRotX + pitchDelta));
        } else {
          // Full 360° any-corner inspection when book is closed!
          p.targetRotY += yawDelta;
          p.targetRotX = Math.max(-75, Math.min(75, p.targetRotX + pitchDelta));
        }

        p.velX = (yawDelta / dtMs) * 14;
        p.velY = (pitchDelta / dtMs) * 14;
      }

      ptr.lastX = e.clientX;
      ptr.lastY = e.clientY;
      ptr.lastTime = now;
    }
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    const ptr = pointerStateRef.current;
    ptr.activePointers.delete(e.pointerId);

    if (ptr.isDragging && stageRef.current?.hasPointerCapture(e.pointerId)) {
      try {
        stageRef.current.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }

    if (ptr.activePointers.size < 2) {
      ptr.initialPinchDist = null;
    }

    if (ptr.activePointers.size === 0) {
      const wasDragging = ptr.isDragging;
      ptr.isDragging = false;
      ptr.primaryId = null;
      if (wasDragging) {
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 60);
      }
    }
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      e.stopPropagation();
      e.preventDefault();
      suppressClickRef.current = false;
    }
  };

  // Regular scroll wheel ONLY scrolls page content (.rt-body) — NEVER moves or zooms the full book!
  // Uses explicit screen-space hit-testing so wheel scrolling works 100% reliably inside 3D-transformed faces.
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!(e.ctrlKey || e.metaKey)) {
      const target = e.target as HTMLElement;
      let scrollEl = target.closest('.rt-body') as HTMLElement | null;
      if (!scrollEl && stageRef.current) {
        const bodies = stageRef.current.querySelectorAll('.leaf-face.is-active-face .rt-body');
        for (let i = 0; i < bodies.length; i++) {
          const r = bodies[i].getBoundingClientRect();
          if (
            e.clientX >= r.left &&
            e.clientX <= r.right &&
            e.clientY >= r.top &&
            e.clientY <= r.bottom
          ) {
            scrollEl = bodies[i] as HTMLElement;
            break;
          }
        }
      }
      if (scrollEl && scrollEl.scrollHeight > scrollEl.clientHeight) {
        scrollEl.scrollTop += e.deltaY;
      }
      return;
    }
    e.preventDefault();
    const p = physicsRef.current;
    const oldZoom = p.targetZoom;
    const delta = -e.deltaY * 0.0014;
    const nextZoom = Math.max(0.65, Math.min(3.2, oldZoom + delta));
    p.targetZoom = nextZoom;

    if (nextZoom > 1.02 && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const offsetX = e.clientX - cx;
      const offsetY = e.clientY - cy;
      const zoomRatio = nextZoom / oldZoom;
      const rawPanX = p.targetPanX * zoomRatio - offsetX * (zoomRatio - 1) * 0.65;
      const rawPanY = p.targetPanY * zoomRatio - offsetY * (zoomRatio - 1) * 0.65;
      const clamped = clampPan(rawPanX, rawPanY, nextZoom);
      p.targetPanX = clamped.x;
      p.targetPanY = clamped.y;
    } else {
      p.targetPanX = 0;
      p.targetPanY = 0;
    }
  };

  const adjustZoom = (delta: number) => {
    soundEngine.unlock();
    soundEngine.playStickerTap();
    showZoomShortcutTemp();
    const p = physicsRef.current;
    const nextZoom = Math.max(0.65, Math.min(3.2, p.targetZoom + delta));
    p.targetZoom = nextZoom;
    const clamped = clampPan(p.targetPanX, p.targetPanY, nextZoom);
    p.targetPanX = clamped.x;
    p.targetPanY = clamped.y;
  };

  const reset3DView = () => {
    soundEngine.playStickerTap();
    const p = physicsRef.current;
    p.rotY = ((p.rotY + 180) % 360 + 360) % 360 - 180;
    p.targetRotX = 0;
    p.targetRotY = 0;
    p.velX = 0;
    p.velY = 0;
    p.targetZoom = 1;
    p.targetPanX = 0;
    p.targetPanY = 0;
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    soundEngine.setMuted(nextMuted);
    if (!nextMuted) soundEngine.playStickerTap();
  };

  // Toggles ONLY the Key Notes flap — NEVER flips to another page!
  const handleToggleFlap = useCallback(() => {
    soundEngine.unlock();
    setIsFlapOpen((prev) => {
      const next = !prev;
      isFlapOpenRef.current = next;
      soundEngine.playPaperCrease(next);
      return next;
    });
  }, []);

  const handleShare = async () => {
    soundEngine.unlock();
    soundEngine.playStickerTap();
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'C Programming | 85 Retyped Notes · Yogendra · YS',
          text: 'Interactive 3D C Programming 85-Page Retyped Notebook by Yogendra (YS)',
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Notebook link copied to clipboard');
    } catch {
      showToast('C Programming 85-Page Notebook by Yogendra');
    }
  };

  const mountedLeafIndices = useMemo(() => {
    const set = new Set<number>();
    const isClosed = currentSpread === 0 || currentSpread === TOTAL_LEAVES;
    if (isClosed) {
      set.add(0);
      set.add(TOTAL_LEAVES - 1);
    }
    for (let i = currentSpread - 3; i <= currentSpread + 2; i++) {
      if (i >= 0 && i < TOTAL_LEAVES) set.add(i);
    }
    return Array.from(set).sort((a, b) => a - b);
  }, [currentSpread]);

  const isClosedFront = currentSpread === 0;
  const isClosedBack = currentSpread === TOTAL_LEAVES;
  const isOpen = !isClosedFront && !isClosedBack;
  const leftStackThick = isOpen
    ? Math.max(3, Math.round((currentSpread / TOTAL_LEAVES) * BOOK_THICKNESS_PX))
    : 0;
  const rightStackThick = isOpen
    ? Math.max(3, Math.round(((TOTAL_LEAVES - currentSpread) / TOTAL_LEAVES) * BOOK_THICKNESS_PX))
    : 0;

  const currentLeftPage = isOpen ? currentSpread * 2 - 1 : 0;
  const currentRightPage = isOpen && currentSpread * 2 <= TOTAL_PDF_PAGES ? currentSpread * 2 : 0;
  const activeChapter = isOpen ? getChapterForPage(currentLeftPage) : null;

  const renderLeafFaces = (idx: number) => {
    if (idx === 0) {
      return {
        isFrontCover: true,
        isBackCover: false,
        front: <FrontCover showClosedStickers={currentSpread === 0} />,
        back: (
          <NotePage
            pageNum={1}
            side="left"
            isActiveSpread={currentSpread === 1}
          />
        ),
      };
    }

    if (idx === TOTAL_LEAVES - 1) {
      return {
        isFrontCover: false,
        isBackCover: true,
        front: <FinaleIndexPage onJumpSpread={goToSpread} />,
        back: <BackCover />,
      };
    }

    const frontPageNum = idx * 2;
    const backPageNum = idx * 2 + 1;

    return {
      isFrontCover: false,
      isBackCover: false,
      front:
        frontPageNum <= TOTAL_PDF_PAGES ? (
          <NotePage
            pageNum={frontPageNum}
            side="right"
            isActiveSpread={currentSpread === idx}
            isFlapOpen={isFlapOpen && currentSpread === idx}
            onToggleFlap={handleToggleFlap}
          />
        ) : (
          <FinaleIndexPage onJumpSpread={goToSpread} />
        ),
      back:
        backPageNum <= TOTAL_PDF_PAGES ? (
          <NotePage
            pageNum={backPageNum}
            side="left"
            isActiveSpread={currentSpread === idx + 1}
          />
        ) : (
          <FinaleIndexPage onJumpSpread={goToSpread} />
        ),
    };
  };

  const handleStageDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      e.target === stageRef.current ||
      (e.target as HTMLElement).classList.contains('viewport-scaler')
    ) {
      reset3DView();
    }
  };

  return (
    <div
      ref={stageRef}
      className={`passport-stage-interactive ${isZoomedIn ? 'is-pan-mode' : ''}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUpOrCancel}
      onPointerCancel={handlePointerUpOrCancel}
      onClickCapture={handleClickCapture}
      onDoubleClick={handleStageDoubleClick}
      onWheel={handleWheel}
    >
      <div className="viewport-scaler">
        <div ref={shadowRef} className="book-ground-shadow" aria-hidden="true" />

        <div className="book-perspective-scene">
          <div ref={bookRigRef} className="book-3d-rig">
            {isOpen && <div className="open-hardcover-backing" aria-hidden="true" />}

            <div
              className="book-leather-spine is-thick-spine"
              style={{
                width: `${BOOK_THICKNESS_PX + 8}px`,
                left: `${-(BOOK_THICKNESS_PX + 8) / 2}px`,
                transform: `translate3d(0px, 0px, ${(BOOK_THICKNESS_PX / 2).toFixed(
                  1
                )}px) rotateY(-90deg)`,
              }}
              aria-hidden="true"
            >
              <div className="spine-foil-mark">C PROGRAMMING · {TOTAL_PDF_PAGES} PAGES · YS</div>
            </div>

            {isClosedFront && (
              <>
                <div
                  className="paper-stack-thickness closed-fore-edge"
                  style={{
                    height: `${PAGE_H - 12}px`,
                    width: `${BOOK_THICKNESS_PX}px`,
                    transform: `translate3d(${PAGE_W - 2}px, ${-PAGE_H / 2 + 6}px, ${BOOK_THICKNESS_PX}px) rotateY(90deg)`,
                  }}
                  aria-hidden="true"
                />
                <div
                  className="paper-stack-thickness closed-top-edge"
                  style={{
                    width: `${PAGE_W - 8}px`,
                    height: `${BOOK_THICKNESS_PX}px`,
                    transform: `translate3d(2px, ${-PAGE_H / 2 + 2}px, ${BOOK_THICKNESS_PX}px) rotateX(-90deg)`,
                  }}
                  aria-hidden="true"
                />
                <div
                  className="paper-stack-thickness closed-bottom-edge"
                  style={{
                    width: `${PAGE_W - 8}px`,
                    height: `${BOOK_THICKNESS_PX}px`,
                    transform: `translate3d(2px, ${PAGE_H / 2 - 2}px, 0px) rotateX(90deg)`,
                  }}
                  aria-hidden="true"
                />
              </>
            )}

            {isOpen && leftStackThick > 0 && (
              <div
                className="paper-stack-thickness stack-left"
                style={{
                  height: `${PAGE_H - 14}px`,
                  width: `${leftStackThick}px`,
                  transform: `translate3d(${-PAGE_W + 2}px, ${-PAGE_H / 2 + 7}px, ${leftStackThick}px) rotateY(90deg)`,
                }}
                aria-hidden="true"
              />
            )}
            {isOpen && rightStackThick > 0 && (
              <div
                className="paper-stack-thickness stack-right"
                style={{
                  height: `${PAGE_H - 14}px`,
                  width: `${rightStackThick}px`,
                  transform: `translate3d(${PAGE_W - 2}px, ${-PAGE_H / 2 + 7}px, ${rightStackThick}px) rotateY(90deg)`,
                }}
                aria-hidden="true"
              />
            )}

            <div
              className="book-spine-origin"
              style={{ width: `${PAGE_W}px`, height: `${PAGE_H}px` }}
            >
              {mountedLeafIndices.map((idx) => {
                const leaf = renderLeafFaces(idx);
                const isTopRightLeaf = idx === currentSpread;
                const isTopLeftLeaf = idx === currentSpread - 1;
                const initAngle = physicsRef.current.leafAngles[idx];
                const initT = -initAngle / 180;
                const initZ =
                  (1 - initT) * (((TOTAL_LEAVES - 1 - idx) / (TOTAL_LEAVES - 1)) * BOOK_THICKNESS_PX) +
                  initT * ((idx / (TOTAL_LEAVES - 1)) * BOOK_THICKNESS_PX);
                const initZIdx = initAngle <= -179.85 ? idx + 1 : TOTAL_LEAVES - idx;
                return (
                  <div
                    key={idx}
                    ref={(el) => {
                      if (el) {
                        leafRefs.current.set(idx, el);
                      } else {
                        leafRefs.current.delete(idx);
                      }
                    }}
                    style={{
                      transform: `translate3d(0px, 0px, ${initZ.toFixed(2)}px) rotateY(${initAngle.toFixed(2)}deg)`,
                      zIndex: initZIdx,
                    }}
                    className={`book-leaf ${leaf.isFrontCover ? 'leaf-front-cover' : ''} ${
                      leaf.isBackCover ? 'leaf-back-cover' : ''
                    }`}
                  >
                    {/* Front Face (Right side; tapping turns forward UNLESS clicking sticker/flap/interactive) */}
                    <div
                      className={`leaf-face leaf-face-front ${
                        isTopRightLeaf ? 'is-active-face' : 'is-inactive-face'
                      }`}
                      onClick={(e) => {
                        const target = e.target as HTMLElement;
                        if (target.closest('[data-interactive="true"]')) {
                          return;
                        }
                        // Screen-space safeguard so clicks on overhanging stickers/flaps NEVER turn pages
                        const interactives = (e.currentTarget as HTMLElement).querySelectorAll(
                          '[data-interactive="true"]'
                        );
                        for (let k = 0; k < interactives.length; k++) {
                          const r = interactives[k].getBoundingClientRect();
                          if (
                            r.width > 0 &&
                            r.height > 0 &&
                            e.clientX >= r.left &&
                            e.clientX <= r.right &&
                            e.clientY >= r.top &&
                            e.clientY <= r.bottom
                          ) {
                            (interactives[k] as HTMLElement).click();
                            return;
                          }
                        }
                        goToSpread(idx + 1);
                      }}
                    >
                      {leaf.front}
                    </div>

                    {/* Back Face (Left side; tapping turns backward UNLESS clicking interactive) */}
                    <div
                      className={`leaf-face leaf-face-back ${
                        isTopLeftLeaf ? 'is-active-face' : 'is-inactive-face'
                      }`}
                      onClick={(e) => {
                        if ((e.target as HTMLElement).closest('[data-interactive="true"]')) {
                          return;
                        }
                        goToSpread(idx);
                      }}
                    >
                      {leaf.back}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Top-Left Back-to-Cover / Reset Button */}
      <button
        type="button"
        className="stage-top-back"
        onClick={() => {
          soundEngine.unlock();
          if (currentSpread === 0) {
            reset3DView();
          } else {
            goToSpread(0);
          }
        }}
        aria-label={currentSpread === 0 ? 'Reset View' : 'Back to Front Cover'}
        title={currentSpread === 0 ? 'Reset View' : 'Back to Front Cover'}
      >
        <ArrowLeft size={16} strokeWidth={2.2} />
      </button>

      {/* Far-Left & Far-Right Page Turn Arrows */}
      {currentSpread > 0 && (
        <button
          type="button"
          className="stage-nav-arrow is-prev"
          onClick={() => {
            soundEngine.unlock();
            goToSpread(currentSpread - 1);
          }}
          aria-label="Previous page"
          title="Previous page (←)"
        >
          <ChevronLeft size={18} strokeWidth={2.2} />
        </button>
      )}

      {currentSpread < TOTAL_LEAVES && (
        <button
          type="button"
          className="stage-nav-arrow is-next"
          onClick={() => {
            soundEngine.unlock();
            goToSpread(currentSpread + 1);
          }}
          aria-label="Next page"
          title="Next page (→)"
        >
          <ChevronRight size={18} strokeWidth={2.2} />
        </button>
      )}

      {/* Top-Right Controls: Zoom Out / Zoom In / Reset View / Mute / Share */}
      <div className="corner-utilities" aria-label="Zoom, View, and Audio Controls">
        <button
          type="button"
          className="corner-util-btn"
          onClick={() => adjustZoom(-0.3)}
          aria-label="Zoom out"
          title="Zoom Out (-)"
        >
          <ZoomOut size={15} />
        </button>

        <button
          type="button"
          className="corner-util-btn"
          onClick={() => adjustZoom(0.35)}
          aria-label="Zoom in"
          title="Zoom In (+ / Scroll Wheel — drag to pan anywhere!)"
        >
          <ZoomIn size={15} />
        </button>

        {isViewModified && (
          <button
            type="button"
            className="corner-util-btn is-reset"
            onClick={reset3DView}
            aria-label="Reset 3D & Zoom View"
            title="Reset View (R)"
          >
            <RotateCcw size={15} />
          </button>
        )}

        <button
          type="button"
          className="corner-util-btn"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
          title={muted ? 'Unmute Audio (M)' : 'Mute Audio (M)'}
        >
          {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>

        <button
          type="button"
          className="stage-share-pill"
          onClick={handleShare}
          aria-label="Share C Programming Notebook"
          title="Share C Programming Notebook"
        >
          <Share2 size={14} strokeWidth={2.1} />
          <span>Share</span>
        </button>
      </div>

      {/* Temporary 5-second Zoom Shortcut Key Hint (Shown ONLY when clicking Zoom buttons!) */}
      {zoomShortcutTip && (
        <div className="zoom-shortcut-toast" role="status" aria-live="polite">
          {zoomShortcutTip}
        </div>
      )}

      {/* Subtle Pan Mode Hint When Zoomed In */}
      {isZoomedIn && !zoomShortcutTip && (
        <div className="zoom-pan-hint" aria-live="polite">
          Drag to move to any area of the page · Ctrl + 0 or R to reset
        </div>
      )}

      {/* Bottom Compact Page Counter, Key Notes Toggle & Chapter Quick-Jump Dock */}
      <nav className="book-bottom-dock" aria-label="Page and Chapter Navigation">
        <button
          type="button"
          className={`dock-chip ${currentSpread === 0 ? 'is-active' : ''}`}
          onClick={() => goToSpread(0)}
        >
          Cover
        </button>

        <span className="dock-page-readout">
          {isClosedFront
            ? `${TOTAL_PDF_PAGES} Pages`
            : isClosedBack
            ? 'Back Cover'
            : currentRightPage > 0
            ? `P. ${currentLeftPage}–${currentRightPage} / ${TOTAL_PDF_PAGES}`
            : `P. ${currentLeftPage} / ${TOTAL_PDF_PAGES}`}
        </span>

        {isOpen && currentRightPage > 0 && (
          <button
            type="button"
            className={`dock-chip is-notes-chip ${isFlapOpen ? 'is-active' : ''}`}
            onClick={handleToggleFlap}
            aria-expanded={isFlapOpen}
            title="Unfold Important Key Notes for this Chapter (never flips page)"
          >
            {isFlapOpen ? 'Fold Notes' : 'Key Notes'}
          </button>
        )}

        <div className="dock-chapters">
          {CHAPTERS.map((ch) => {
            const isCurrent = activeChapter?.id === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                className={`dock-chip ${isCurrent ? 'is-active' : ''}`}
                onClick={() => goToSpread(ch.spread)}
                title={`${ch.label} (Pages ${ch.startPage}–${ch.endPage})`}
              >
                {ch.shortLabel}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className={`dock-chip ${currentSpread === TOTAL_LEAVES ? 'is-active' : ''}`}
          onClick={() => goToSpread(TOTAL_LEAVES)}
        >
          Back
        </button>
      </nav>

      {toastMsg && (
        <div className="stage-toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </div>
  );
};
