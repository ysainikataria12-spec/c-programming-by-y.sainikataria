import React from 'react';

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
 * Laser-perforated dot-matrix vertical "C P R O G R A M" notebook edge mark
 * running down the right edge of every right-hand interior page.
 */
export const PerforatedAiStudioEdge: React.FC<{ dark?: boolean }> = ({ dark = true }) => {
  const glyphs: Record<string, string[]> = {
    C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
    P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
    R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
    O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
    G: ['01110', '10001', '10000', '10111', '10001', '10001', '01110'],
    A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
    M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  };

  const letters = ['C', 'P', 'R', 'O', 'G', 'R', 'A', 'M'];
  const dotColor = dark ? 'rgba(28, 27, 24, 0.36)' : 'rgba(255, 255, 255, 0.42)';

  return (
    <div className="perforated-edge" aria-hidden="true">
      <svg width="15" height="236" viewBox="0 0 15 236">
        {letters.map((ch, idx) => {
          const rows = glyphs[ch];
          const yOffset = idx * 29.5;
          return (
            <g key={`${ch}-${idx}`} transform={`translate(1, ${yOffset})`}>
              {rows.map((rowStr, rIdx) =>
                rowStr.split('').map((bit, cIdx) =>
                  bit === '1' ? (
                    <circle
                      key={`${rIdx}-${cIdx}`}
                      cx={cIdx * 3}
                      cy={rIdx * 3}
                      r={0.85}
                      fill={dotColor}
                    />
                  ) : null
                )
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Center gutter saddle-stitch white thread segments & page crease depth
 */
export const GutterStitches: React.FC<{ side: 'left' | 'right'; lightThread?: boolean }> = ({
  side,
  lightThread = true,
}) => {
  return (
    <>
      <div className={`gutter-shade gutter-shade-${side}`} aria-hidden="true" />
      <div className={`gutter-stitches gutter-stitches-${side}`} aria-hidden="true">
        {[0, 1, 2, 3, 4].map((idx) => (
          <span
            key={idx}
            className={`stitch-thread ${lightThread ? 'stitch-light' : 'stitch-muted'}`}
          />
        ))}
      </div>
    </>
  );
};
