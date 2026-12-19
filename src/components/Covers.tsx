import React, { useMemo, useState } from 'react';
import { soundEngine } from '../utils/soundEngine';
import { TOTAL_PDF_PAGES } from '../data/notesCatalog';

/**
 * Geometric bold 'C' silhouette in normalized [-1, 1] space
 */
function isInsideCMonogram(nx: number, ny: number): boolean {
  const r = Math.hypot(nx, ny);
  if (r < 0.44 || r > 0.88) return false;
  const angleDeg = (Math.atan2(ny, nx) * 180) / Math.PI;
  if (angleDeg > -36 && angleDeg < 36) return false;
  return true;
}

/**
 * Geometric bold 'Y' silhouette in normalized [-1, 1] space
 */
function isInsideYMonogram(nx: number, ny: number): boolean {
  // Lower vertical stem: y in [0.02, 0.88], |x| <= 0.17
  if (ny >= 0.02 && ny <= 0.88 && Math.abs(nx) <= 0.17) return true;
  // Upper-left diagonal arm: from (-0.72, -0.84) to (0, 0.06)
  if (ny >= -0.86 && ny <= 0.12 && nx <= 0.12) {
    const t = (ny - -0.84) / (0.06 - -0.84);
    const cx = -0.72 * (1 - t);
    if (Math.abs(nx - cx) <= 0.17) return true;
  }
  // Upper-right diagonal arm: from (0.72, -0.84) to (0, 0.06)
  if (ny >= -0.86 && ny <= 0.12 && nx >= -0.12) {
    const t = (ny - -0.84) / (0.06 - -0.84);
    const cx = 0.72 * (1 - t);
    if (Math.abs(nx - cx) <= 0.17) return true;
  }
  return false;
}

interface MorphDot {
  id: number;
  cx: number;
  cy: number;
  yx: number;
  yy: number;
  shade: number;
  delayMs: number;
}

interface FrontCoverProps {
  showClosedStickers?: boolean;
  isAudioPlaying?: boolean;
  onToggleMeditation?: () => void;
}

export const FrontCover: React.FC<FrontCoverProps> = React.memo(({
  showClosedStickers = true,
  isAudioPlaying = false,
  onToggleMeditation,
}) => {
  const [isMorphY, setIsMorphY] = useState(false);

  const dots = useMemo<MorphDot[]>(() => {
    const cols = 21;
    const rows = 21;
    const cPts: Array<{ x: number; y: number; shade: number }> = [];
    const yPts: Array<{ x: number; y: number }> = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const nx = (c / (cols - 1)) * 2 - 1;
        const ny = (r / (rows - 1)) * 2 - 1;
        const px = 14 + c * 10.1;
        const py = 14 + r * 10.1;
        if (isInsideCMonogram(nx, ny)) {
          const shade = 0.8 + 0.2 * Math.cos(nx * 1.4 - ny * 1.1);
          cPts.push({ x: px, y: py, shade });
        }
        if (isInsideYMonogram(nx, ny)) {
          yPts.push({ x: px, y: py });
        }
      }
    }

    // Sort both point sets top-to-bottom then left-to-right for fluid non-crossing morph paths
    cPts.sort((a, b) => a.y - b.y || a.x - b.x);
    yPts.sort((a, b) => a.y - b.y || a.x - b.x);

    const count = cPts.length;
    return cPts.map((pt, i) => {
      const targetIdx = Math.min(yPts.length - 1, Math.floor((i / Math.max(1, count - 1)) * (yPts.length - 1)));
      const yTarget = yPts[targetIdx];
      return {
        id: i,
        cx: pt.x,
        cy: pt.y,
        yx: yTarget.x,
        yy: yTarget.y,
        shade: pt.shade,
        delayMs: (i % 14) * 9,
      };
    });
  }, []);

  const handleMonogramEnter = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') {
      setIsMorphY(true);
    }
  };

  const handleMonogramLeave = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') {
      setIsMorphY(false);
    }
  };

  const handleMonogramTap = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.unlock();
    soundEngine.playStickerTap();
    setIsMorphY((prev) => !prev);
  };

  return (
    <div className="leather-cover leather-cover-front">
      {/* Peeking Die-Cut Sticker Corners Visible Outside When Book Is Closed */}
      {showClosedStickers && (
        <div className="closed-book-stickers" aria-hidden="true">
          <div className="peek-sticker-tab tab-top-1">KEY NOTES</div>
          <div className="peek-sticker-tab tab-right-1">HELLO C!</div>
          <div className="peek-sticker-tab tab-right-2">&apos;\0&apos;</div>
          <div className="peek-sticker-tab tab-right-3">*VAL</div>
        </div>
      )}

      {/* Thick Rigid 3D Hardcover Board Thickness Edges (Right, Top, Bottom) */}
      <div className="cover-board-edge edge-outer-right" aria-hidden="true" />
      <div className="cover-board-edge edge-top" aria-hidden="true" />
      <div className="cover-board-edge edge-bottom" aria-hidden="true" />

      {/* Premium Reinforced Leather Corner Guards (Top-Right & Bottom-Right) */}
      <div className="leather-corner-guard corner-tr" aria-hidden="true" />
      <div className="leather-corner-guard corner-br" aria-hidden="true" />

      {/* Pebbled full-grain leather lighting & grain overlay */}
      <div className="leather-grain-layer" />
      <div className="leather-foil-sheen" />
      {/* Perimeter saddle stitching */}
      <div className="leather-stitch-perimeter stitch-front" />
      {/* Left spine hinge debossed groove */}
      <div className="leather-spine-groove groove-left" />

      <div className="cover-inner-content">
        {/* Top Silver Foil Book Title */}
        <div className="cover-top-row">
          <span className="cover-foil-micro">{TOTAL_PDF_PAGES} PAGES · ILLUSTRATED</span>
          <div className="cover-foil-title">
            <span>C</span>
            <span>PROGRAMMING</span>
          </div>
          <span className="cover-foil-year">NOTES</span>
        </div>

        {/* Interactive Responsive Dot-Matrix Monogram: Morphs smoothly C ↔ Y on Hover / Touch! */}
        <div
          className={`cover-monogram-wrap is-interactive-dots ${isMorphY ? 'is-morph-y' : ''}`}
          data-interactive="true"
          onPointerEnter={handleMonogramEnter}
          onPointerLeave={handleMonogramLeave}
          onClick={handleMonogramTap}
          role="button"
          tabIndex={0}
          aria-label="Interactive C to Y Dot-Matrix Monogram — hover or tap to transform"
          title="Hover or tap to morph C → Y"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsMorphY((prev) => !prev);
            }
          }}
        >
          <svg
            viewBox="0 0 230 230"
            className="cover-dot-monogram"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="silverFoilDot" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f2f7ff" />
                <stop offset="48%" stopColor="#bdd0f7" />
                <stop offset="100%" stopColor="#8098d4" />
              </linearGradient>
              <linearGradient id="yMorphDot" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#66ffe6" />
                <stop offset="50%" stopColor="#7db2ff" />
                <stop offset="100%" stopColor="#d996ff" />
              </linearGradient>
            </defs>
            {dots.map((d) => {
              const tx = isMorphY ? d.yx - d.cx : 0;
              const ty = isMorphY ? d.yy - d.cy : 0;
              return (
                <g
                  key={d.id}
                  className="morph-dot-node"
                  style={{
                    transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px)`,
                    transitionDelay: `${d.delayMs}ms`,
                  }}
                >
                  <circle
                    cx={d.cx + 0.6}
                    cy={d.cy + 0.9}
                    r={3.7}
                    fill="rgba(11, 18, 46, 0.65)"
                  />
                  <circle
                    cx={d.cx}
                    cy={d.cy}
                    r={3.55}
                    fill={isMorphY ? 'url(#yMorphDot)' : 'url(#silverFoilDot)'}
                    opacity={d.shade}
                  />
                </g>
              );
            })}
          </svg>
          <span className="cover-morph-hint">{isMorphY ? 'Y · YOGENDRA' : 'HOVER / TAP C → Y'}</span>
        </div>

        {/* Bottom Row: Author Name (YOGENDRA) + Colourful YS Logo */}
        <div className="cover-bottom-row cover-author-block">
          <div className="cover-author-line">
            <span className="cover-author-label">AUTHOR</span>
            <span className="cover-author-name">YOGENDRA</span>
          </div>

          <button
            type="button"
            className={`cover-ys-badge is-ys-clickable ${isAudioPlaying ? 'is-ys-playing' : ''}`}
            data-interactive="true"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              if (onToggleMeditation) onToggleMeditation();
            }}
            aria-label="YS Colourful Logo — Click for Audio Library"
            title="Click YS Logo to open Audio Library"
          >
            <svg
              className="cover-ys-svg"
              viewBox="0 0 92 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="ysGradY" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#2df0d0" />
                  <stop offset="50%" stopColor="#4c8eff" />
                  <stop offset="100%" stopColor="#945eff" />
                </linearGradient>
                <linearGradient id="ysGradSTop" x1="46" y1="4" x2="88" y2="26" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#5a8cff" />
                  <stop offset="55%" stopColor="#b05eff" />
                  <stop offset="100%" stopColor="#ff65b8" />
                </linearGradient>
                <linearGradient id="ysGradSBot" x1="46" y1="22" x2="88" y2="44" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3ce4a8" />
                  <stop offset="52%" stopColor="#ffd754" />
                  <stop offset="100%" stopColor="#ff6e5c" />
                </linearGradient>
              </defs>
              <path
                d="M9 5 H17.5 C20.2 5 22.2 6.8 23.8 9.6 L28 17.5 L32.2 9.6 C33.8 6.8 35.8 5 38.5 5 H43 C45.2 5 46.5 7.4 45.3 9.4 L33.2 28.4 V39.5 C33.2 41.4 31.6 43 29.7 43 H26.3 C24.4 43 22.8 41.4 22.8 39.5 V28.4 L10.7 9.4 C9.5 7.4 10.8 5 13 5 Z"
                fill="url(#ysGradY)"
              />
              <path
                d="M54 5 H81.5 C85.4 5 87.2 9.9 83.8 12.1 L58.8 25 C53.6 27.6 49 24.3 49 18.8 V10 C49 7.2 51.2 5 54 5 Z"
                fill="url(#ysGradSTop)"
              />
              <path
                d="M80 43 H52.5 C48.6 43 46.8 38.1 50.2 35.9 L75.2 23 C80.4 20.4 85 23.7 85 29.2 V38 C85 40.8 82.8 43 80 43 Z"
                fill="url(#ysGradSBot)"
              />
            </svg>
            {isAudioPlaying && (
              <span className="ys-eq-bars is-cover-eq" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
});

export const BackCover: React.FC = React.memo(() => {
  return (
    <div className="leather-cover leather-cover-back">
      {/* Thick Rigid 3D Hardcover Board Thickness Edges (Left, Top, Bottom) */}
      <div className="cover-board-edge edge-outer-left" aria-hidden="true" />
      <div className="cover-board-edge edge-top" aria-hidden="true" />
      <div className="cover-board-edge edge-bottom" aria-hidden="true" />

      {/* Premium Reinforced Leather Corner Guards (Top-Left & Bottom-Left) */}
      <div className="leather-corner-guard corner-tl" aria-hidden="true" />
      <div className="leather-corner-guard corner-bl" aria-hidden="true" />

      <div className="leather-grain-layer" />
      <div className="leather-foil-sheen" />
      <div className="leather-stitch-perimeter stitch-back" />
      <div className="leather-spine-groove groove-right" />

      <div className="cover-inner-content back-cover-layout">
        <div />

        {/* Center Blind-Debossed Bold 'C' Stamp */}
        <div className="back-deboss-wrap">
          <svg width="72" height="72" viewBox="0 0 100 100" fill="none">
            <g transform="translate(0, 1.4)" opacity="0.35">
              <path
                d="M 76 28 A 34 34 0 1 0 76 72"
                stroke="#7d93d6"
                strokeWidth="16"
                strokeLinecap="round"
              />
            </g>
            <path
              d="M 76 28 A 34 34 0 1 0 76 72"
              stroke="#172249"
              strokeWidth="16"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Bottom Silver Foil Monospace Title */}
        <div className="cover-bottom-row">
          <span className="back-cover-caption">C PROGRAMMING · {TOTAL_PDF_PAGES} PAGES · YOGENDRA · YS</span>
        </div>
      </div>
    </div>
  );
});
