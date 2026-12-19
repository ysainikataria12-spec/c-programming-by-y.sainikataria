import React from 'react';
import type { MeditationMode } from '../utils/soundEngine';

interface PageHeaderProps {
  num: string;
  title: string;
  inverted?: boolean;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ num, title, inverted = false }) => {
  return (
    <div className="page-header-row">
      <span className={`page-num-pill ${inverted ? 'inverted' : ''}`}>
        <span className="numero-glyph">
          N<sup>o</sup>
        </span>{' '}
        {num}
      </span>
      <span className={`page-section-label ${inverted ? 'inverted' : ''}`}>{title}</span>
    </div>
  );
};

/**
 * Reusable Colourful YS Logo Meditation Audio Button placed on EVERY page!
 * Clicking/tapping plays/cycles relaxing birds, rain, wildlife, and zen sounds (never turns page).
 */
export const YsMeditationButton: React.FC<{
  meditationMode: MeditationMode;
  isAudioPlaying?: boolean;
  onToggleMeditation: () => void;
  compact?: boolean;
}> = React.memo(({ meditationMode, isAudioPlaying = false, onToggleMeditation, compact = true }) => {
  const isPlaying = isAudioPlaying || meditationMode !== 'off';
  return (
    <button
      type="button"
      className={`ys-page-btn ${isPlaying ? 'is-playing' : ''} ${compact ? 'is-compact' : ''}`}
      data-interactive="true"
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        onToggleMeditation();
      }}
      title={
        isPlaying
          ? 'Audio Playing — Click YS Logo to open Audio Player'
          : 'Click YS Logo to open Audio Library (Drive Songs, Local MP3s & Nature)'
      }
      aria-label="Open YS Audio Player"
    >
      <svg viewBox="0 0 92 48" className="ys-page-svg" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="ysMiniY" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1ed6b8" />
            <stop offset="50%" stopColor="#3c7eff" />
            <stop offset="100%" stopColor="#8950f5" />
          </linearGradient>
          <linearGradient id="ysMiniST" x1="46" y1="4" x2="88" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4f83ff" />
            <stop offset="55%" stopColor="#a34fff" />
            <stop offset="100%" stopColor="#f556ad" />
          </linearGradient>
          <linearGradient id="ysMiniSB" x1="46" y1="22" x2="88" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2fd199" />
            <stop offset="52%" stopColor="#f2c43d" />
            <stop offset="100%" stopColor="#f55f4e" />
          </linearGradient>
        </defs>
        <path
          d="M9 5 H17.5 C20.2 5 22.2 6.8 23.8 9.6 L28 17.5 L32.2 9.6 C33.8 6.8 35.8 5 38.5 5 H43 C45.2 5 46.5 7.4 45.3 9.4 L33.2 28.4 V39.5 C33.2 41.4 31.6 43 29.7 43 H26.3 C24.4 43 22.8 41.4 22.8 39.5 V28.4 L10.7 9.4 C9.5 7.4 10.8 5 13 5 Z"
          fill="url(#ysMiniY)"
        />
        <path
          d="M54 5 H81.5 C85.4 5 87.2 9.9 83.8 12.1 L58.8 25 C53.6 27.6 49 24.3 49 18.8 V10 C49 7.2 51.2 5 54 5 Z"
          fill="url(#ysMiniST)"
        />
        <path
          d="M80 43 H52.5 C48.6 43 46.8 38.1 50.2 35.9 L75.2 23 C80.4 20.4 85 23.7 85 29.2 V38 C85 40.8 82.8 43 80 43 Z"
          fill="url(#ysMiniSB)"
        />
      </svg>
      {isPlaying && (
        <span className="ys-eq-bars" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      )}
    </button>
  );
});

/**
 * Luxury realistic deep curved center book-fold spine crease (replaces cheap white dashes!)
 */
export const GutterStitches: React.FC<{ side: 'left' | 'right'; lightThread?: boolean }> = ({
  side,
}) => {
  return (
    <div className={`luxury-gutter-fold gutter-fold-${side}`} aria-hidden="true">
      <div className="gutter-crease-line" />
    </div>
  );
};
