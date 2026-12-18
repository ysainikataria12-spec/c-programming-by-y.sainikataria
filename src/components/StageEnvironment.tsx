import React from 'react';

/**
 * Expanded full-bleed emerald cutting / drafting mat stage with a bigger numbered grid
 * that generously frames the entire 3D C Programming hardcover notebook & gatefold flap.
 */
export const StageEnvironment: React.FC = React.memo(() => {
  const cols = Array.from({ length: 25 }, (_, i) => i + 1);
  const rows = Array.from({ length: 13 }, (_, i) => i + 1);

  return (
    <div className="stage-env" aria-hidden="true">
      {/* Expanded 25 x 13 drafting mat grid filling virtually the entire viewport */}
      <svg
        className="cutting-mat-svg"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <g transform="translate(36, 28)">
          {/* Expanded outer graph frame: 1528 x 844 */}
          <rect
            x="0"
            y="0"
            width="1528"
            height="844"
            fill="none"
            stroke="rgba(255,255,255,0.52)"
            strokeWidth="1.25"
          />

          {/* Vertical grid lines & Top/Bottom numbers 1..25 */}
          {cols.map((col) => {
            const x = col * (1528 / 26);
            return (
              <g key={`c-${col}`}>
                <line
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={844}
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="0.8"
                />
                <text
                  x={x}
                  y={-10}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.68)"
                  fontSize="10"
                  fontFamily="DM Sans, sans-serif"
                  fontWeight="500"
                >
                  {col}
                </text>
                <text
                  x={x}
                  y={858}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.68)"
                  fontSize="10"
                  fontFamily="DM Sans, sans-serif"
                  fontWeight="500"
                >
                  {col}
                </text>
              </g>
            );
          })}

          {/* Horizontal grid lines & Left/Right numbers 1..13 */}
          {rows.map((row) => {
            const y = row * (844 / 14);
            return (
              <g key={`r-${row}`}>
                <line
                  x1={0}
                  y1={y}
                  x2={1528}
                  y2={y}
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="0.8"
                />
                <text
                  x={-11}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="rgba(255,255,255,0.68)"
                  fontSize="10"
                  fontFamily="DM Sans, sans-serif"
                  fontWeight="500"
                >
                  {row}
                </text>
                <text
                  x={1539}
                  y={y + 3.5}
                  textAnchor="start"
                  fill="rgba(255,255,255,0.68)"
                  fontSize="10"
                  fontFamily="DM Sans, sans-serif"
                  fontWeight="500"
                >
                  {row}
                </text>
              </g>
            );
          })}

          {/* Fine 1/8th inch ruler ticks along top and bottom borders */}
          {Array.from({ length: 208 }, (_, idx) => {
            const x = idx * (1528 / 208);
            const isMajor = idx % 8 === 0;
            const isHalf = idx % 4 === 0;
            const tickLen = isMajor ? 6 : isHalf ? 4 : 2.5;
            return (
              <g key={`ht-${idx}`}>
                <line
                  x1={x}
                  y1={-tickLen}
                  x2={x}
                  y2={0}
                  stroke="rgba(255,255,255,0.4)"
                  strokeWidth={isMajor ? '0.9' : '0.55'}
                />
                <line
                  x1={x}
                  y1={844}
                  x2={x}
                  y2={844 + tickLen}
                  stroke="rgba(255,255,255,0.4)"
                  strokeWidth={isMajor ? '0.9' : '0.55'}
                />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Dappled Sunlight & Botanical Foliage Gobo Shadow Layer */}
      <div className="gobo-leaf-shadows" />
    </div>
  );
});
