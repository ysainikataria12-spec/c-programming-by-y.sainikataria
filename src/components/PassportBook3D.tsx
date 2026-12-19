import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Box,
  ChevronLeft,
  ChevronRight,
  Moon,
  Music,
  RotateCcw,
  Share2,
  SlidersHorizontal,
  Sun,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BackCover, FrontCover } from './Covers';
import { FinaleIndexPage, NotePage } from './NotePages';
import { AudioPlayerDrawer } from './AudioPlayerDrawer';
import {
  CHAPTERS,
  TOTAL_PDF_PAGES,
  TOTAL_SPREADS,
  getChapterForPage,
} from '../data/notesCatalog';
import {
  soundEngine,
  type MeditationMode,
} from '../utils/soundEngine';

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

  // Supports 1080p, 1440p, 4K (3840x2160) and 8K (7680x4320) pixel-to-pixel scaling!
  return {
    scale: Math.max(0.45, Math.min(6.5, scale)),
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

interface PassportBook3DProps {
  onSpreadChange?: (spread: number) => void;
}

const READER_STORAGE_KEY = 'ys_c_book_reader_state_v1';

interface PersistedReaderState {
  spread: number;
  fontScale: number;
  brightness: number;
  darkTheme: boolean;
  bookmarks: number[];
}

function loadReaderState(): PersistedReaderState {
  try {
    const raw = JSON.parse(localStorage.getItem(READER_STORAGE_KEY) || '{}') as Partial<PersistedReaderState>;
    return {
      spread: typeof raw.spread === 'number' ? Math.max(0, Math.min(TOTAL_LEAVES, raw.spread)) : 0,
      fontScale: typeof raw.fontScale === 'number' ? Math.max(0.85, Math.min(1.35, raw.fontScale)) : 1,
      brightness: typeof raw.brightness === 'number' ? Math.max(0.7, Math.min(1.12, raw.brightness)) : 1,
      darkTheme: Boolean(raw.darkTheme),
      bookmarks: Array.isArray(raw.bookmarks) ? raw.bookmarks.filter((n) => typeof n === 'number') : [],
    };
  } catch {
    return { spread: 0, fontScale: 1, brightness: 1, darkTheme: false, bookmarks: [] };
  }
}

export const PassportBook3D: React.FC<PassportBook3DProps> = ({ onSpreadChange }) => {
  const initialReader = useMemo(() => loadReaderState(), []);
  const [currentSpread, setCurrentSpread] = useState<number>(initialReader.spread);
  const [isFlapOpen, setIsFlapOpen] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);
  const [meditationMode, setMeditationMode] = useState<MeditationMode>('off');
  const [audioDrawerOpen, setAudioDrawerOpen] = useState<boolean>(false);
  const [nowPlayingLabel, setNowPlayingLabel] = useState<string | null>(null);
  const [readerMenuOpen, setReaderMenuOpen] = useState<boolean>(false);
  const [fontScale, setFontScale] = useState<number>(initialReader.fontScale);
  const [brightness, setBrightness] = useState<number>(initialReader.brightness);
  const [darkTheme, setDarkTheme] = useState<boolean>(initialReader.darkTheme);
  const [bookmarks, setBookmarks] = useState<number[]>(initialReader.bookmarks);
  const [isViewModified, setIsViewModified] = useState<boolean>(false);
  const [isZoomedIn, setIsZoomedIn] = useState<boolean>(false);
  const [force3DOrbit, setForce3DOrbit] = useState<boolean>(false);
  const force3DOrbitRef = useRef<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2200);
  }, []);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const perspectiveRef = useRef<HTMLDivElement | null>(null);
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
    shiftX: initialReader.spread === 0 ? -PAGE_W / 2 : initialReader.spread === TOTAL_LEAVES ? PAGE_W / 2 : 0,
    targetShiftX: initialReader.spread === 0 ? -PAGE_W / 2 : initialReader.spread === TOTAL_LEAVES ? PAGE_W / 2 : 0,
    leafAngles: Array.from({ length: TOTAL_LEAVES }, (_, i): number => (i < initialReader.spread ? -180 : 0)),
    leafVels: Array.from({ length: TOTAL_LEAVES }, () => 0),
    targetSpread: initialReader.spread,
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
    mode: 'orbit' | 'pan' | 'scroll';
    scrollTarget: HTMLElement | null;
    initialPinchDist: number | null;
    initialZoom: number;
    lastMidX: number | null;
    lastMidY: number | null;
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
    scrollTarget: null,
    initialPinchDist: null,
    initialZoom: 1,
    lastMidX: null,
    lastMidY: null,
  });

  const suppressClickRef = useRef<boolean>(false);
  const foldTimerRef = useRef<number | null>(null);
  const currentSpreadRef = useRef<number>(initialReader.spread);
  const isFlapOpenRef = useRef<boolean>(false);
  const lastModifiedRef = useRef<boolean>(false);
  const lastZoomedRef = useRef<boolean>(false);

  useEffect(() => {
    isFlapOpenRef.current = isFlapOpen;
  }, [isFlapOpen]);

  useEffect(() => {
    force3DOrbitRef.current = force3DOrbit;
  }, [force3DOrbit]);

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

  // Persist reading position, font size, brightness, theme & bookmarks across page refresh!
  useEffect(() => {
    try {
      const payload: PersistedReaderState = {
        spread: currentSpread,
        fontScale,
        brightness,
        darkTheme,
        bookmarks,
      };
      localStorage.setItem(READER_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }
  }, [currentSpread, fontScale, brightness, darkTheme, bookmarks]);

  // Notify parent stage when spread changes so plant & wildlife shadows shift organically!
  useEffect(() => {
    if (onSpreadChange) onSpreadChange(currentSpread);
  }, [currentSpread, onSpreadChange]);

  // Clicking ANY colourful YS logo opens the Google Drive & Local Audio Player Drawer!
  const handleToggleMeditation = useCallback(() => {
    soundEngine.unlock();
    setAudioDrawerOpen((prev) => !prev);
  }, []);

  const handlePlayingStateChange = useCallback((label: string | null) => {
    setNowPlayingLabel(label);
  }, []);

  const toggleBookmarkCurrent = () => {
    if (currentSpread === 0 || currentSpread === TOTAL_LEAVES) return;
    soundEngine.unlock();
    soundEngine.playStickerTap();
    setBookmarks((prev) => {
      if (prev.includes(currentSpread)) {
        showToast(`Bookmark removed (Spread ${currentSpread})`);
        return prev.filter((s) => s !== currentSpread);
      }
      showToast(`Bookmarked P. ${currentSpread * 2 - 1}–${Math.min(TOTAL_PDF_PAGES, currentSpread * 2)}`);
      return [...prev, currentSpread].sort((a, b) => a - b);
    });
  };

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
      foldTimerRef.current = window.setTimeout(commitTurn, 110);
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
        physicsRef.current.targetZoom = Math.min(3.2, Math.round((physicsRef.current.targetZoom + 0.05) * 100) / 100);
      } else if ((e.ctrlKey || e.metaKey) && (e.key === '-' || e.key === '_' || e.code === 'NumpadSubtract')) {
        e.preventDefault();
        const nextZ = Math.max(0.65, Math.round((physicsRef.current.targetZoom - 0.05) * 100) / 100);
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
        physicsRef.current.targetZoom = Math.min(3.2, Math.round((physicsRef.current.targetZoom + 0.05) * 100) / 100);
      } else if (e.key === '-' || e.key === '_') {
        const nextZ = Math.max(0.65, Math.round((physicsRef.current.targetZoom - 0.05) * 100) / 100);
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
    let prevPerspMode = '';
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

      // 3. Previous silky critically-damped page turn (~195ms smooth natural glide!)
      const stiffness = 460;
      const damping = 41;

      for (let i = 0; i < TOTAL_LEAVES; i++) {
        const goal = i < p.targetSpread ? -180 : 0;
        const disp = p.leafAngles[i] - goal;
        if (disp === 0 && p.leafVels[i] === 0) continue;

        const accel = -stiffness * disp - damping * p.leafVels[i];
        p.leafVels[i] += accel * dt;
        p.leafAngles[i] += p.leafVels[i] * dt;

        if (Math.abs(goal - p.leafAngles[i]) < 0.2 && Math.abs(p.leafVels[i]) < 1.2) {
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

      // Detect if ANY leaf is currently mid-flip so we know when the book is 100% flat & at rest
      let anyLeafAnimating = false;
      for (let i = 0; i < TOTAL_LEAVES; i++) {
        const a = p.leafAngles[i];
        if (a < -0.15 && a > -179.85) {
          anyLeafAnimating = true;
          break;
        }
      }

      // 4. ZERO-LAYOUT-THRASH GPU ENGINE (Eliminates zoom<->scale re-layout lag during flips!):
      // Keeps pure GPU transform at all times; disables perspective when flat & at rest for crisp text!
      const totalScale = p.vpScale * p.zoom;
      const isFlat = Math.abs(p.rotX) < 0.02 && Math.abs(p.rotY) < 0.02;
      const useCrispFlatMode = isFlat && !anyLeafAnimating;

      if (perspectiveRef.current) {
        const nextPersp = useCrispFlatMode ? 'none' : '';
        if (nextPersp !== prevPerspMode) {
          prevPerspMode = nextPersp;
          perspectiveRef.current.style.perspective = nextPersp;
        }
      }

      if (bookRigRef.current) {
        const scalePart = Math.abs(totalScale - 1) < 0.002 ? '' : ` scale(${totalScale.toFixed(4)})`;
        const rotPart = isFlat
          ? ''
          : ` rotateX(${p.rotX.toFixed(2)}deg) rotateY(${p.rotY.toFixed(2)}deg)`;
        const rawX = p.shiftX * totalScale + p.panX;
        const rawY = p.vpOffsetY + p.panY;
        const rigX = isFlat ? Math.round(rawX) : +rawX.toFixed(2);
        const rigY = isFlat ? Math.round(rawY) : +rawY.toFixed(2);
        const nextRigTransform = `translate3d(${rigX}px, ${rigY}px, 0px)${scalePart}${rotPart}`;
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

        // STRICT ANTI-FLICKER GUARD:
        // When CLOSED (Front or Back cover), keep BOTH covers visible so 360° 3D rotation
        // always reveals the Back Cover from Front and the Front Cover from Back!
        // When OPEN (interior spreads), strictly hide buried outer covers so they NEVER flicker!
        const isBuriedFrontCover = !isClosedBook && i === 0 && p.targetSpread >= 2 && isFlatLeft;
        const isBuriedBackCover =
          !isClosedBook && i === TOTAL_LEAVES - 1 && p.targetSpread <= TOTAL_LEAVES - 2 && isFlatRight;

        const isOuterCoverWhenClosed = isClosedBook && (i === 0 || i === TOTAL_LEAVES - 1);
        // Always keep BOTH the target spread's left & right leaves AND the current flat top leaves visible
        // so the underlying page is ALREADY painted before frame 1 of any flip (ZERO blue flash!)
        const isTargetNeighbor =
          !isClosedBook && (i === p.targetSpread || i === p.targetSpread - 1);
        const isVisible =
          !isBuriedFrontCover &&
          !isBuriedBackCover &&
          (isOuterCoverWhenClosed ||
            isTargetNeighbor ||
            (!isFlatLeft && !isFlatRight) ||
            (isFlatLeft && i === topLeftFlatIdx) ||
            (isFlatRight && i === topRightFlatIdx));

        const nextVis = isVisible ? 'visible' : 'hidden';
        if (nextVis !== el.dataset.vis) {
          el.dataset.vis = nextVis;
          el.style.visibility = nextVis;
        }

        const zRight = ((TOTAL_LEAVES - 1 - i) / (TOTAL_LEAVES - 1)) * BOOK_THICKNESS_PX;
        const zLeft = (i / (TOTAL_LEAVES - 1)) * BOOK_THICKNESS_PX;
        const isAnimating = !isFlatLeft && !isFlatRight;
        const worldZ = (1 - t) * zRight + t * zLeft;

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

        const nextT = useCrispFlatMode
          ? isFlatLeft
            ? 'rotateY(-180deg)'
            : 'none'
          : `translate3d(0px, 0px, ${worldZ.toFixed(2)}px) rotateY(${angle.toFixed(2)}deg)`;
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
      (e.target as HTMLElement).closest('.book-bottom-dock') ||
      (e.target as HTMLElement).closest('.audio-drawer-panel') ||
      (e.target as HTMLElement).closest('.reader-settings-panel')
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
      ptr.scrollTarget = null;

      // Mobile / Touch 1-finger rule: inside a scrollable page (.rt-body), 1 finger scrolls the page!
      if (e.pointerType === 'touch') {
        const target = e.target as HTMLElement;
        let scrollEl = target.closest('.rt-body') as HTMLElement | null;
        if (!scrollEl && stageRef.current) {
          const bodies = stageRef.current.querySelectorAll('.leaf-face.is-active-face .rt-body');
          for (let i = 0; i < bodies.length; i++) {
            const r = bodies[i].getBoundingClientRect();
            if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
              scrollEl = bodies[i] as HTMLElement;
              break;
            }
          }
        }
        if (force3DOrbitRef.current) {
          ptr.mode = 'orbit';
        } else if (physicsRef.current.targetZoom > 1.04) {
          ptr.mode = 'pan';
        } else if (scrollEl && scrollEl.scrollHeight > scrollEl.clientHeight + 4) {
          ptr.mode = 'scroll';
          ptr.scrollTarget = scrollEl;
        } else {
          ptr.mode = 'orbit';
        }
      } else {
        // Desktop mouse: 3D orbit ALWAYS works when 3D toggle is on, when zoomed out/normal, or Shift/Right-drag!
        const wantsOrbit = force3DOrbitRef.current || e.shiftKey || e.button === 2 || physicsRef.current.targetZoom <= 1.04;
        ptr.mode = wantsOrbit ? 'orbit' : 'pan';
      }

      physicsRef.current.velX = 0;
      physicsRef.current.velY = 0;
    } else if (ptr.activePointers.size === 2) {
      const pts = Array.from(ptr.activePointers.values());
      ptr.initialPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      ptr.initialZoom = physicsRef.current.targetZoom;
      ptr.lastMidX = (pts[0].x + pts[1].x) / 2;
      ptr.lastMidY = (pts[0].y + pts[1].y) / 2;
      ptr.isDragging = true;
      suppressClickRef.current = true;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const ptr = pointerStateRef.current;
    if (!ptr.activePointers.has(e.pointerId)) return;
    ptr.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // 2-finger gesture on Mobile/Tablet: Pinch-to-Zoom AND 2-Finger 3D View Orbit!
    if (ptr.activePointers.size === 2 && ptr.initialPinchDist) {
      const pts = Array.from(ptr.activePointers.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const ratio = dist / Math.max(20, ptr.initialPinchDist);
      const nextZ = Math.max(0.65, Math.min(3.2, ptr.initialZoom * ratio));
      const p = physicsRef.current;
      p.targetZoom = nextZ;
      const clamped = clampPan(p.targetPanX, p.targetPanY, nextZ);
      p.targetPanX = clamped.x;
      p.targetPanY = clamped.y;

      // 2-finger midpoint drag rotates the 3D view smoothly!
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      if (ptr.lastMidX !== null && ptr.lastMidY !== null) {
        const mdx = midX - ptr.lastMidX;
        const mdy = midY - ptr.lastMidY;
        const isOpenBook = p.targetSpread > 0 && p.targetSpread < TOTAL_LEAVES;
        if (isOpenBook) {
          p.targetRotY = Math.max(-OPEN_MAX_YAW, Math.min(OPEN_MAX_YAW, p.targetRotY + mdx * 0.42));
          p.targetRotX = Math.max(-OPEN_MAX_PITCH, Math.min(OPEN_MAX_PITCH, p.targetRotX - mdy * 0.38));
        } else {
          p.targetRotY += mdx * 0.58;
          p.targetRotX = Math.max(-75, Math.min(75, p.targetRotX - mdy * 0.5));
        }
      }
      ptr.lastMidX = midX;
      ptr.lastMidY = midY;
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

      if (ptr.mode === 'scroll' && ptr.scrollTarget) {
        // 1-finger smooth vertical page scroll on touchscreens!
        ptr.scrollTarget.scrollTop -= dy * 1.15;
      } else if (ptr.mode === 'pan') {
        const nextPan = clampPan(p.targetPanX + dx, p.targetPanY + dy, p.targetZoom);
        p.targetPanX = nextPan.x;
        p.targetPanY = nextPan.y;
      } else {
        const isOpenBook = p.targetSpread > 0 && p.targetSpread < TOTAL_LEAVES;
        const yawDelta = dx * (isOpenBook ? 0.34 : 0.52);
        const pitchDelta = -dy * (isOpenBook ? 0.3 : 0.45);

        if (isOpenBook) {
          p.targetRotY = Math.max(-OPEN_MAX_YAW, Math.min(OPEN_MAX_YAW, p.targetRotY + yawDelta));
          p.targetRotX = Math.max(-OPEN_MAX_PITCH, Math.min(OPEN_MAX_PITCH, p.targetRotX + pitchDelta));
        } else {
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
      ptr.lastMidX = null;
      ptr.lastMidY = null;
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
    const p = physicsRef.current;
    const nextZoom = Math.max(0.65, Math.min(3.2, Math.round((p.targetZoom + delta) * 100) / 100));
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

  // Low-RAM 4-leaf window: keeps both uncovered left & right neighbor pages pre-mounted (ZERO blue flash!)
  const mountedLeafIndices = useMemo(() => {
    const set = new Set<number>();
    const isClosed = currentSpread === 0 || currentSpread === TOTAL_LEAVES;
    if (isClosed) {
      set.add(0);
      set.add(TOTAL_LEAVES - 1);
    }
    for (let i = currentSpread - 2; i <= currentSpread + 1; i++) {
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

  const isAudioPlaying = Boolean(nowPlayingLabel) || meditationMode !== 'off';

  const renderLeafFaces = (idx: number) => {
    if (idx === 0) {
      return {
        isFrontCover: true,
        isBackCover: false,
        front: (
          <FrontCover
            showClosedStickers={currentSpread === 0}
            isAudioPlaying={isAudioPlaying}
            onToggleMeditation={handleToggleMeditation}
          />
        ),
        back: (
          <NotePage
            pageNum={1}
            side="left"
            isActiveSpread={currentSpread === 1}
            meditationMode={meditationMode}
            isAudioPlaying={isAudioPlaying}
            onToggleMeditation={handleToggleMeditation}
          />
        ),
      };
    }

    if (idx === TOTAL_LEAVES - 1) {
      return {
        isFrontCover: false,
        isBackCover: true,
        front: (
          <FinaleIndexPage
            onJumpSpread={goToSpread}
            meditationMode={meditationMode}
            isAudioPlaying={isAudioPlaying}
            onToggleMeditation={handleToggleMeditation}
          />
        ),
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
            meditationMode={meditationMode}
            isAudioPlaying={isAudioPlaying}
            onToggleMeditation={handleToggleMeditation}
          />
        ) : (
          <FinaleIndexPage
            onJumpSpread={goToSpread}
            meditationMode={meditationMode}
            isAudioPlaying={isAudioPlaying}
            onToggleMeditation={handleToggleMeditation}
          />
        ),
      back:
        backPageNum <= TOTAL_PDF_PAGES ? (
          <NotePage
            pageNum={backPageNum}
            side="left"
            isActiveSpread={currentSpread === idx + 1}
            meditationMode={meditationMode}
            isAudioPlaying={isAudioPlaying}
            onToggleMeditation={handleToggleMeditation}
          />
        ) : (
          <FinaleIndexPage
            onJumpSpread={goToSpread}
            meditationMode={meditationMode}
            isAudioPlaying={isAudioPlaying}
            onToggleMeditation={handleToggleMeditation}
          />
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
      className={`passport-stage-interactive ${isZoomedIn ? 'is-pan-mode' : ''} ${
        darkTheme ? 'is-dark-reader' : ''
      }`}
      style={
        {
          '--reader-font-scale': String(fontScale),
          filter: Math.abs(brightness - 1) > 0.01 ? `brightness(${brightness.toFixed(2)})` : undefined,
        } as React.CSSProperties
      }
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

        <div ref={perspectiveRef} className="book-perspective-scene">
          <div ref={bookRigRef} className="book-3d-rig">
            {isOpen && <div className="open-hardcover-backing" aria-hidden="true" />}

            {/* Flush-Merged Full-Grain Leather Spine Strip (Exact 0px joint — ZERO white space between covers!) */}
            <div
              className={`book-leather-spine is-thick-spine ${isOpen ? 'is-open-spine' : 'is-closed-spine'}`}
              style={{
                width: `${BOOK_THICKNESS_PX + 2}px`,
                left: `${-(BOOK_THICKNESS_PX + 2) / 2}px`,
                transform: isClosedFront
                  ? `translate3d(0px, 0px, ${(BOOK_THICKNESS_PX / 2).toFixed(1)}px) rotateY(-90deg)`
                  : isClosedBack
                  ? `translate3d(0px, 0px, ${(BOOK_THICKNESS_PX / 2).toFixed(1)}px) rotateY(90deg)`
                  : `translate3d(0px, 0px, -2.5px)`,
              }}
              aria-hidden="true"
            >
              <div className="spine-leather-ribs" />
              <div className="spine-content-stack">
                {/* Colourful YS Vector Logo on the Leather Spine Strip */}
                <svg className="spine-ys-logo" viewBox="0 0 92 48" fill="none">
                  <defs>
                    <linearGradient id="spYsY" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#2df0d0" />
                      <stop offset="50%" stopColor="#4c8eff" />
                      <stop offset="100%" stopColor="#945eff" />
                    </linearGradient>
                    <linearGradient id="spYsST" x1="46" y1="4" x2="88" y2="26" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#5a8cff" />
                      <stop offset="55%" stopColor="#b05eff" />
                      <stop offset="100%" stopColor="#ff65b8" />
                    </linearGradient>
                    <linearGradient id="spYsSB" x1="46" y1="22" x2="88" y2="44" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#3ce4a8" />
                      <stop offset="52%" stopColor="#ffd754" />
                      <stop offset="100%" stopColor="#ff6e5c" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M9 5 H17.5 C20.2 5 22.2 6.8 23.8 9.6 L28 17.5 L32.2 9.6 C33.8 6.8 35.8 5 38.5 5 H43 C45.2 5 46.5 7.4 45.3 9.4 L33.2 28.4 V39.5 C33.2 41.4 31.6 43 29.7 43 H26.3 C24.4 43 22.8 41.4 22.8 39.5 V28.4 L10.7 9.4 C9.5 7.4 10.8 5 13 5 Z"
                    fill="url(#spYsY)"
                  />
                  <path
                    d="M54 5 H81.5 C85.4 5 87.2 9.9 83.8 12.1 L58.8 25 C53.6 27.6 49 24.3 49 18.8 V10 C49 7.2 51.2 5 54 5 Z"
                    fill="url(#spYsST)"
                  />
                  <path
                    d="M80 43 H52.5 C48.6 43 46.8 38.1 50.2 35.9 L75.2 23 C80.4 20.4 85 23.7 85 29.2 V38 C85 40.8 82.8 43 80 43 Z"
                    fill="url(#spYsSB)"
                  />
                </svg>
                <div className="spine-foil-mark">C PROGRAMMING</div>
                <div className="spine-author-mark">AUTHOR · YOGENDRA</div>
              </div>
            </div>

            {/* Closed-Book Thick Multi-Layer Paper Block (Cleanly inset inside leather covers — ZERO bleed!) */}
            {isClosedFront && (
              <>
                <div
                  className="paper-stack-thickness closed-fore-edge"
                  style={{
                    height: `${PAGE_H - 12}px`,
                    width: `${BOOK_THICKNESS_PX - 2}px`,
                    transform: `translate3d(${PAGE_W - 4}px, ${-PAGE_H / 2 + 6}px, ${BOOK_THICKNESS_PX - 1}px) rotateY(90deg)`,
                  }}
                  aria-hidden="true"
                />
                <div
                  className="paper-stack-thickness closed-top-edge"
                  style={{
                    width: `${PAGE_W - 8}px`,
                    height: `${BOOK_THICKNESS_PX - 2}px`,
                    transform: `translate3d(2px, ${-PAGE_H / 2 + 3}px, ${BOOK_THICKNESS_PX - 1}px) rotateX(-90deg)`,
                  }}
                  aria-hidden="true"
                />
                <div
                  className="paper-stack-thickness closed-bottom-edge"
                  style={{
                    width: `${PAGE_W - 8}px`,
                    height: `${BOOK_THICKNESS_PX - 2}px`,
                    transform: `translate3d(2px, ${PAGE_H / 2 - 3}px, 1px) rotateX(90deg)`,
                  }}
                  aria-hidden="true"
                />
              </>
            )}

            {isClosedBack && (
              <>
                <div
                  className="paper-stack-thickness closed-fore-edge"
                  style={{
                    height: `${PAGE_H - 12}px`,
                    width: `${BOOK_THICKNESS_PX - 2}px`,
                    transform: `translate3d(${-PAGE_W + 4}px, ${-PAGE_H / 2 + 6}px, ${BOOK_THICKNESS_PX - 1}px) rotateY(90deg)`,
                  }}
                  aria-hidden="true"
                />
                <div
                  className="paper-stack-thickness closed-top-edge"
                  style={{
                    width: `${PAGE_W - 8}px`,
                    height: `${BOOK_THICKNESS_PX - 2}px`,
                    transform: `translate3d(${-PAGE_W + 6}px, ${-PAGE_H / 2 + 3}px, ${BOOK_THICKNESS_PX - 1}px) rotateX(-90deg)`,
                  }}
                  aria-hidden="true"
                />
                <div
                  className="paper-stack-thickness closed-bottom-edge"
                  style={{
                    width: `${PAGE_W - 8}px`,
                    height: `${BOOK_THICKNESS_PX - 2}px`,
                    transform: `translate3d(${-PAGE_W + 6}px, ${PAGE_H / 2 - 3}px, 1px) rotateX(90deg)`,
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

                    {/* Back Face (Left side; tapping turns backward UNLESS clicking sticker/interactive) */}
                    <div
                      className={`leaf-face leaf-face-back ${
                        isTopLeftLeaf ? 'is-active-face' : 'is-inactive-face'
                      }`}
                      onClick={(e) => {
                        const target = e.target as HTMLElement;
                        if (target.closest('[data-interactive="true"]')) {
                          return;
                        }
                        // Screen-space safeguard so clicks on overhanging left-edge stickers NEVER turn pages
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

      {/* Top-Right Controls: Music Library / Reader Settings / Bookmark / Zoom / Reset / Mute / Share */}
      <div className="corner-utilities" aria-label="Audio, Reader Settings, Zoom, and Share Controls">
        <button
          type="button"
          className={`corner-util-btn ${audioDrawerOpen || nowPlayingLabel ? 'is-active-util' : ''}`}
          onClick={() => {
            soundEngine.unlock();
            setAudioDrawerOpen((prev) => !prev);
            setReaderMenuOpen(false);
          }}
          aria-label="Open Google Drive & Local Music Player"
          title="Google Drive & Local Music Library"
        >
          <Music size={15} />
        </button>

        <button
          type="button"
          className={`corner-util-btn ${readerMenuOpen ? 'is-active-util' : ''}`}
          onClick={() => {
            soundEngine.unlock();
            setReaderMenuOpen((prev) => !prev);
            setAudioDrawerOpen(false);
          }}
          aria-label="Open Reader Display Settings"
          title="Reader Settings (Font Size, Dark Mode, Brightness, Bookmarks)"
        >
          <SlidersHorizontal size={15} />
        </button>

        {isOpen && (
          <button
            type="button"
            className={`corner-util-btn ${bookmarks.includes(currentSpread) ? 'is-active-util' : ''}`}
            onClick={toggleBookmarkCurrent}
            aria-label="Bookmark current page"
            title={bookmarks.includes(currentSpread) ? 'Remove Bookmark' : 'Bookmark This Page'}
          >
            <Bookmark size={15} fill={bookmarks.includes(currentSpread) ? 'currentColor' : 'none'} />
          </button>
        )}

        <button
          type="button"
          className={`corner-util-btn ${force3DOrbit ? 'is-active-util' : ''}`}
          onClick={() => {
            soundEngine.unlock();
            soundEngine.playStickerTap();
            setForce3DOrbit((prev) => {
              const next = !prev;
              showToast(next ? '3D Orbit Mode ON (works at any zoom!)' : 'Auto Pan / 3D Mode');
              return next;
            });
          }}
          aria-label="Toggle 3D Orbit View at Any Zoom"
          title="Toggle 3D View at Any Zoom (Zoomed In or Out)"
        >
          <Box size={15} />
        </button>

        <button
          type="button"
          className="corner-util-btn"
          onClick={() => adjustZoom(-0.05)}
          aria-label="Zoom out 5%"
          title="Zoom Out -5% (Ctrl + -)"
        >
          <ZoomOut size={15} />
        </button>

        <button
          type="button"
          className="corner-util-btn"
          onClick={() => adjustZoom(0.05)}
          aria-label="Zoom in 5%"
          title="Zoom In +5% (Ctrl + +)"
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

      {/* Persistent Zero-Spotify Google Drive & Local Audio Library Drawer */}
      <AudioPlayerDrawer
        open={audioDrawerOpen}
        onClose={() => setAudioDrawerOpen(false)}
        meditationMode={meditationMode}
        onSelectMeditation={setMeditationMode}
        onPlayingStateChange={handlePlayingStateChange}
      />

      {/* Reader Settings Popover: Font Size, Light/Dark Theme, Brightness, Progress & Bookmarks */}
      {readerMenuOpen && (
        <aside
          className="reader-settings-panel"
          data-interactive="true"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-label="Reader Settings"
        >
          <div className="rsp-head">
            <span>Reader Settings</span>
            <span className="rsp-progress">
              {Math.round((currentSpread / TOTAL_LEAVES) * 100)}% Read
            </span>
          </div>

          <div className="rsp-row">
            <span>Font Size</span>
            <div className="rsp-btn-group">
              <button type="button" onClick={() => setFontScale((s) => Math.max(0.85, +(s - 0.1).toFixed(2)))}>A-</button>
              <span>{Math.round(fontScale * 100)}%</span>
              <button type="button" onClick={() => setFontScale((s) => Math.min(1.35, +(s + 0.1).toFixed(2)))}>A+</button>
            </div>
          </div>

          <div className="rsp-row">
            <span>Theme</span>
            <button
              type="button"
              className="rsp-theme-btn"
              onClick={() => setDarkTheme((d) => !d)}
            >
              {darkTheme ? <Moon size={13} /> : <Sun size={13} />}
              <span>{darkTheme ? 'Dark Mode' : 'Light Paper'}</span>
            </button>
          </div>

          <div className="rsp-row">
            <span>Brightness</span>
            <input
              type="range"
              min={0.72}
              max={1.12}
              step={0.02}
              value={brightness}
              onChange={(e) => setBrightness(Number(e.target.value))}
              aria-label="Reading Brightness"
            />
          </div>

          {bookmarks.length > 0 && (
            <div className="rsp-bookmarks">
              <div className="rsp-bm-title">Saved Bookmarks ({bookmarks.length})</div>
              <div className="rsp-bm-list">
                {bookmarks.map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => {
                      goToSpread(sp);
                      setReaderMenuOpen(false);
                    }}
                  >
                    P.{sp * 2 - 1}–{Math.min(TOTAL_PDF_PAGES, sp * 2)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>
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
