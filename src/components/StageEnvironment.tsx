import React from 'react';

interface StageEnvironmentProps {
  spreadIndex?: number;
}

type SeasonId =
  | 'sunrise'
  | 'sunny'
  | 'sunset'
  | 'rainy'
  | 'spring'
  | 'winter'
  | 'moonrise'
  | 'moonset';

const SEASONS: Array<{ id: SeasonId; label: string; icon: string }> = [
  { id: 'sunrise', label: 'Sunrise', icon: '🌅' },
  { id: 'sunny', label: 'Sunny Day', icon: '☀' },
  { id: 'sunset', label: 'Sunset', icon: '🌇' },
  { id: 'rainy', label: 'Rainy Day', icon: '🌧' },
  { id: 'spring', label: 'Spring Day', icon: '🌸' },
  { id: 'winter', label: 'Snowy Winter', icon: '❄' },
  { id: 'moonrise', label: 'Moonrise Night', icon: '🌕' },
  { id: 'moonset', label: 'Moonset Dawn', icon: '🌘' },
];

/**
 * Photorealistic 8-Phase Celestial & Seasonal Emerald Drafting Mat Stage:
 * Cycles smoothly through Sunrise, Sunny Day, Sunset, Rainy Day, Spring Day,
 * Snowy Winter, Moonrise Night, and Moonset Dawn as you flip pages!
 * Strictly behind the 3D book (z-index: 1, pointer-events: none) so page content stays 100% visible.
 */
export const StageEnvironment: React.FC<StageEnvironmentProps> = React.memo(({ spreadIndex = 0 }) => {
  const cols = Array.from({ length: 25 }, (_, i) => i + 1);
  const rows = Array.from({ length: 13 }, (_, i) => i + 1);

  const season = SEASONS[spreadIndex % SEASONS.length];
  const sceneVariant = spreadIndex % 4;
  const driftX = ((spreadIndex * 37) % 86) - 43;
  const driftY = ((spreadIndex * 23) % 50) - 25;
  const rotDeg = ((spreadIndex * 7) % 14) - 7;

  return (
    <div className={`stage-env season-${season.id}`} aria-hidden="true">
      {/* Realistic Celestial Atmosphere Sky Wash */}
      <div className="season-tint-layer" />

      {/* Expanded 25 x 13 drafting mat grid */}
      <svg
        className="cutting-mat-svg"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <g transform="translate(36, 28)">
          <rect
            x="0"
            y="0"
            width="1528"
            height="844"
            fill="none"
            stroke="rgba(255,255,255,0.44)"
            strokeWidth="1.2"
          />

          {cols.map((col) => {
            const x = col * (1528 / 26);
            return (
              <g key={`c-${col}`}>
                <line x1={x} y1={0} x2={x} y2={844} stroke="rgba(255,255,255,0.16)" strokeWidth="0.75" />
                <text x={x} y={-10} textAnchor="middle" fill="rgba(255,255,255,0.62)" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="500">{col}</text>
                <text x={x} y={858} textAnchor="middle" fill="rgba(255,255,255,0.62)" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="500">{col}</text>
              </g>
            );
          })}

          {rows.map((row) => {
            const y = row * (844 / 14);
            return (
              <g key={`r-${row}`}>
                <line x1={0} y1={y} x2={1528} y2={y} stroke="rgba(255,255,255,0.16)" strokeWidth="0.75" />
                <text x={-11} y={y + 3.5} textAnchor="end" fill="rgba(255,255,255,0.62)" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="500">{row}</text>
                <text x={1539} y={y + 3.5} textAnchor="start" fill="rgba(255,255,255,0.62)" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="500">{row}</text>
              </g>
            );
          })}

          {Array.from({ length: 208 }, (_, idx) => {
            const x = idx * (1528 / 208);
            const isMajor = idx % 8 === 0;
            const isHalf = idx % 4 === 0;
            const tickLen = isMajor ? 6 : isHalf ? 4 : 2.5;
            return (
              <g key={`ht-${idx}`}>
                <line x1={x} y1={-tickLen} x2={x} y2={0} stroke="rgba(255,255,255,0.34)" strokeWidth={isMajor ? '0.9' : '0.55'} />
                <line x1={x} y1={844} x2={x} y2={844 + tickLen} stroke="rgba(255,255,255,0.34)" strokeWidth={isMajor ? '0.9' : '0.55'} />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Dynamic Soft Plant & Wildlife Animal Gobo Shadows */}
      <div
        className="stage-nature-shadows"
        style={{
          transform: `translate3d(${driftX}px, ${driftY}px, 0) rotate(${rotDeg * 0.35}deg)`,
        }}
      >
        <svg viewBox="0 0 1600 900" className="nature-shadow-svg" preserveAspectRatio="xMidYMid slice">
          <g fill="rgba(4, 24, 14, 0.22)">
            <g transform={`translate(${sceneVariant * 22}, ${sceneVariant * 10}) rotate(${sceneVariant * 4 - 6} 180 140)`}>
              <path d="M -30 40 C 80 60, 190 120, 310 210 C 220 190, 120 155, -20 140 Z" />
              <ellipse cx="145" cy="95" rx="72" ry="24" transform="rotate(28 145 95)" />
              <ellipse cx="220" cy="160" rx="64" ry="20" transform="rotate(42 220 160)" />
            </g>

            <g transform={`translate(${1260 - sceneVariant * 24}, ${610 + sceneVariant * 12}) rotate(${-sceneVariant * 5} 180 140)`}>
              <path d="M 380 280 C 260 220, 150 170, 40 90 C 130 110, 230 140, 370 210 Z" />
              <ellipse cx="210" cy="185" rx="76" ry="24" transform="rotate(-24 210 185)" />
            </g>

            {(sceneVariant === 0 || sceneVariant === 2) && (
              <>
                <g transform={`translate(${1260 + sceneVariant * 15}, 125) scale(1.15)`}>
                  <path d="M -60 75 Q 60 55 200 20" stroke="rgba(4,24,14,0.28)" strokeWidth="8" fill="none" />
                  <ellipse cx="72" cy="36" rx="28" ry="16" transform="rotate(-12 72 36)" />
                  <circle cx="96" cy="22" r="11" />
                  <polygon points="105,19 120,23 105,27" />
                </g>
                <g transform="translate(150, 680) scale(1.25) rotate(-14)">
                  <path d="M 0 30 Q 28 0 58 24 Q 88 0 116 30 Q 86 18 58 34 Q 30 18 0 30 Z" />
                </g>
              </>
            )}

            {sceneVariant === 1 && (
              <g transform="translate(1310, 165) scale(1.25) rotate(18)">
                <ellipse cx="24" cy="22" rx="24" ry="15" transform="rotate(-28 24 22)" />
                <ellipse cx="64" cy="22" rx="24" ry="15" transform="rotate(28 64 22)" />
                <ellipse cx="28" cy="46" rx="16" ry="11" transform="rotate(22 28 46)" />
                <ellipse cx="60" cy="46" rx="16" ry="11" transform="rotate(-22 60 46)" />
              </g>
            )}

            {sceneVariant === 3 && (
              <g transform="translate(1285, 115) scale(1.1)">
                <ellipse cx="75" cy="90" rx="22" ry="30" transform="rotate(-15 75 90)" />
                <path d="M 76 62 C 74 34, 58 18, 42 6 M 82 62 C 94 34, 112 18, 128 8" stroke="rgba(4,24,14,0.28)" strokeWidth="6" fill="none" strokeLinecap="round" />
              </g>
            )}
          </g>
        </svg>
      </div>

      {/* Photorealistic Celestial Orbs & Weather FX (Strictly BEHIND the 3D book — NEVER hides page text!) */}
      <div className="season-fx-layer">
        {/* SUNRISE: Luminous Golden-Rose Sun Rising from Lower-Left Horizon */}
        {season.id === 'sunrise' && (
          <>
            <div className="celestial-sun is-rising" />
            <div className="season-sunbeams is-warm-rise" />
          </>
        )}

        {/* SUNNY DAY: Bright High Midday Sun + Volumetric Golden Beams */}
        {season.id === 'sunny' && (
          <>
            <div className="celestial-sun is-high" />
            <div className="season-sunbeams" />
          </>
        )}

        {/* SUNSET: Glowing Fiery Amber-Crimson Sun Descending at Lower-Right Horizon */}
        {season.id === 'sunset' && (
          <>
            <div className="celestial-sun is-setting" />
            <div className="season-horizon-glow is-sunset-glow" />
          </>
        )}

        {/* RAINY DAY: Lightweight GPU Rain Streaks (Low RAM) */}
        {season.id === 'rainy' && (
          <div className="season-rain-wrap">
            {Array.from({ length: 16 }, (_, i) => (
              <span
                key={i}
                className={`rain-drop ${i % 3 === 0 ? 'is-heavy' : ''}`}
                style={{
                  left: `${(i * 6.2 + (i % 3) * 1.5) % 100}%`,
                  animationDelay: `${(i % 7) * 0.16}s`,
                  animationDuration: `${0.62 + (i % 4) * 0.14}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* SPRING DAY: Lightweight Drifting Cherry-Blossom Petals */}
        {season.id === 'spring' && (
          <div className="season-petals-wrap">
            {Array.from({ length: 10 }, (_, i) => (
              <span
                key={i}
                className="spring-petal"
                style={{
                  left: `${(i * 10.1) % 100}%`,
                  animationDelay: `${(i % 5) * 0.75}s`,
                  animationDuration: `${5.4 + (i % 4) * 1.1}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* SNOWY WINTER: Lightweight Snowflakes (Low RAM) */}
        {season.id === 'winter' && (
          <div className="season-snow-wrap">
            {Array.from({ length: 16 }, (_, i) => (
              <span
                key={i}
                className="winter-flake"
                style={{
                  left: `${(i * 6.3) % 100}%`,
                  width: `${4 + (i % 3) * 2}px`,
                  height: `${4 + (i % 3) * 2}px`,
                  animationDelay: `${(i % 8) * 0.5}s`,
                  animationDuration: `${4.6 + (i % 4) * 1.2}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* MOONRISE NIGHT: Realistic Cratered Rising Full Moon + Twinkling Stars & Fireflies */}
        {season.id === 'moonrise' && (
          <>
            <div className="celestial-moon is-rising">
              <span className="moon-crater c1" />
              <span className="moon-crater c2" />
              <span className="moon-crater c3" />
            </div>
            <div className="season-stars-wrap">
              {Array.from({ length: 28 }, (_, i) => (
                <span
                  key={i}
                  className={i % 3 === 0 ? 'night-firefly' : 'night-star'}
                  style={{
                    left: `${(i * 3.8 + 2) % 96}%`,
                    top: `${(i * 9.7 + 4) % 88}%`,
                    animationDelay: `${(i % 7) * 0.42}s`,
                  }}
                />
              ))}
            </div>
          </>
        )}

        {/* MOONSET DAWN: Luminous Descending Moon + Pre-Dawn Indigo-Silver Mist */}
        {season.id === 'moonset' && (
          <>
            <div className="celestial-moon is-setting">
              <span className="moon-crater c1" />
              <span className="moon-crater c2" />
              <span className="moon-crater c3" />
            </div>
            <div className="season-stars-wrap">
              {Array.from({ length: 18 }, (_, i) => (
                <span
                  key={i}
                  className="night-star"
                  style={{
                    left: `${(i * 5.6 + 3) % 94}%`,
                    top: `${(i * 8.9 + 6) % 72}%`,
                    animationDelay: `${(i % 6) * 0.5}s`,
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Subtle Top-Left Season Indicator Pill */}
      <div className="season-corner-pill">
        <span>{season.icon}</span>
        <span>{season.label}</span>
      </div>
    </div>
  );
});
