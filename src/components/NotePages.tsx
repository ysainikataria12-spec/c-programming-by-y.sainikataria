import React, { useEffect, useState } from 'react';
import { GutterStitches, YsMeditationButton } from './PageCommon';
import { ConceptDiagram } from './ConceptDiagrams';
import {
  CHAPTERS,
  TOTAL_PDF_PAGES,
  getChapterForPage,
} from '../data/notesCatalog';
import { getRetypedPage } from '../data/retypedNotes';
import { soundEngine, type MeditationMode } from '../utils/soundEngine';

interface NotePageProps {
  pageNum: number;
  side: 'left' | 'right';
  isActiveSpread: boolean;
  isFlapOpen?: boolean;
  onToggleFlap?: () => void;
  meditationMode: MeditationMode;
  isAudioPlaying?: boolean;
  onToggleMeditation: () => void;
}

const STICKY_COLORS = ['#fff5a8', '#d7f9e9', '#ffdce8', '#dff0ff'];

export const NotePage: React.FC<NotePageProps> = React.memo(({
  pageNum,
  side,
  isActiveSpread,
  isFlapOpen = false,
  onToggleFlap,
  meditationMode,
  isAudioPlaying = false,
  onToggleMeditation,
}) => {
  const chapter = getChapterForPage(pageNum);
  const pageData = getRetypedPage(pageNum);
  const [stickerOpen, setStickerOpen] = useState(false);
  const [fillerPop, setFillerPop] = useState(false);
  const [stickyPop, setStickyPop] = useState(false);

  useEffect(() => {
    if (!isActiveSpread && stickerOpen) {
      setStickerOpen(false);
    }
  }, [isActiveSpread, stickerOpen]);

  const handleStickerTap = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    soundEngine.unlock();
    soundEngine.playStickerTap();
    setStickerOpen((prev) => !prev);
  };

  const handleFillerTap = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    soundEngine.unlock();
    soundEngine.playStickerTap();
    setFillerPop(true);
    window.setTimeout(() => setFillerPop(false), 320);
  };

  const handleStickyTap = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    soundEngine.unlock();
    soundEngine.playPaperCrease(true);
    setStickyPop((prev) => !prev);
  };

  const handleFlapClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (onToggleFlap) onToggleFlap();
  };

  const leftStickerLabels = [
    { main: 'KEY RULE', sub: 'QUICK TIP' },
    { main: 'EXAM GOLD', sub: 'MUST KNOW' },
    { main: 'DRY RUN', sub: 'TRACE IT' },
    { main: 'C LOGIC', sub: 'CONCEPT' },
  ];
  const leftSticker = leftStickerLabels[pageNum % leftStickerLabels.length];
  const stickerBadgeMain = side === 'right' ? chapter.stickerText : leftSticker.main;
  const stickerBadgeSub = side === 'right' ? chapter.stickerSub : leftSticker.sub;
  const stickerTipText =
    side === 'left'
      ? pageData.pageKeyPoint ||
        pageData.realLife ||
        chapter.keyNotes[pageNum % chapter.keyNotes.length]?.text ||
        `Quick study anchor for ${pageData.title}.`
      : pageData.realLife ||
        chapter.keyNotes[0]?.text ||
        `Quick study anchor for ${chapter.label}.`;

  // Show a tactile responsive Sticky Note + extra stickers on open/light pages so no page feels blank!
  const isSparsePage = pageData.sections.length <= 2 && !pageData.diagram;
  const stickyBg = STICKY_COLORS[pageNum % STICKY_COLORS.length];
  const stickyText =
    pageData.pageKeyPoint ||
    chapter.keyNotes[pageNum % chapter.keyNotes.length]?.text ||
    'Dry-run every loop & pointer on paper before coding!';

  return (
    <div
      className={`passport-page page-${side} note-page-shell retyped-page allow-overhang`}
      style={{ backgroundColor: pageData.paperBg }}
    >
      <GutterStitches side={side} />

      <div className="retyped-page-inner">
        {/* Top Colored Metadata Strip + Interactive Colourful YS Meditation Button on EVERY page */}
        <div className="note-page-topbar">
          <span
            className="note-page-pill"
            style={{ backgroundColor: pageData.accent }}
          >
            P.{String(pageNum).padStart(2, '0')} / {TOTAL_PDF_PAGES}
          </span>
          <span className="note-chapter-title">{chapter.shortLabel}</span>
          <YsMeditationButton
            meditationMode={meditationMode}
            isAudioPlaying={isAudioPlaying}
            onToggleMeditation={onToggleMeditation}
          />
        </div>

        {/* Page Title & Subtitle */}
        <div className="rt-header">
          <h2 className="rt-title" style={{ color: pageData.accent }}>
            {pageData.title}
          </h2>
          {pageData.subtitle && <div className="rt-subtitle">{pageData.subtitle}</div>}
        </div>

        {/* Scrollable Retyped Content (1-finger touch scroll & mouse wheel!) */}
        <div className="rt-body">
          {pageData.diagram && (
            <div className="rt-diagram-box" style={{ borderColor: `${pageData.accent}33` }}>
              <ConceptDiagram id={pageData.diagram} accent={pageData.accent} />
            </div>
          )}

          {pageData.sections.map((sec, idx) => (
            <div key={idx} className="rt-section">
              {sec.heading && (
                <div className="rt-sec-head" style={{ color: pageData.accent }}>
                  {sec.heading}
                </div>
              )}

              {sec.text && <p className="rt-para">{sec.text}</p>}

              {sec.bullets && (
                <ul className="rt-bullets">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}

              {sec.code && (
                <pre className="rt-code">
                  <code>{sec.code}</code>
                </pre>
              )}

              {sec.table && (
                <table className="rt-table">
                  <thead>
                    <tr>
                      {sec.table.headers.map((h, hIdx) => (
                        <th key={hIdx} style={{ backgroundColor: pageData.accent }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {sec.tip && (
                <div className="rt-tip" style={{ borderLeftColor: pageData.accent }}>
                  {sec.tip}
                </div>
              )}
            </div>
          ))}

          {pageData.programExplain && (
            <div className="rt-explain-box">
              <div className="rt-mini-kicker" style={{ color: pageData.accent }}>
                ⚙ PROGRAM EXPLANATION
              </div>
              <p className="rt-mini-text">{pageData.programExplain}</p>
            </div>
          )}

          {pageData.realLife && (
            <div className="rt-reallife-box">
              <div className="rt-mini-kicker">💡 REAL-LIFE EXAMPLE</div>
              <p className="rt-mini-text">{pageData.realLife}</p>
            </div>
          )}

          {pageData.pageKeyPoint && !isSparsePage && (
            <div className="rt-keypoint-strip" style={{ borderColor: pageData.accent }}>
              <strong style={{ color: pageData.accent }}>★ KEY POINT: </strong>
              {pageData.pageKeyPoint}
            </div>
          )}

          {/* Tactile Responsive Sticky Note + Extra Die-Cut Stickers in Open Bottom Space */}
          {(isSparsePage || pageData.fillerSticker) && (
            <div className="rt-open-space-tray">
              {isSparsePage && (
                <button
                  type="button"
                  className={`rt-sticky-note ${stickyPop ? 'is-lifted' : ''}`}
                  style={{ backgroundColor: stickyBg }}
                  data-interactive="true"
                  onClick={handleStickyTap}
                  title="Sticky Note — tap to lift (never flips page)"
                >
                  <span className="rsn-pin" style={{ background: pageData.accent }} />
                  <span className="rsn-label">STICKY NOTE</span>
                  <span className="rsn-text">{stickyText}</span>
                </button>
              )}

              {pageData.fillerSticker && (
                <button
                  type="button"
                  className={`rt-filler-sticker ${fillerPop ? 'is-popped' : ''}`}
                  style={{ backgroundColor: pageData.fillerSticker.bg }}
                  data-interactive="true"
                  onClick={handleFillerTap}
                  title="Study Sticker — click to pop (never flips page)"
                >
                  <span className="rfs-kicker">{pageData.fillerSticker.kicker}</span>
                  <span className="rfs-main">{pageData.fillerSticker.main}</span>
                  <span className="rfs-sub">{pageData.fillerSticker.sub}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Outer-Edge Die-Cut Quick Study Sticker on EVERY Page (Left & Right — strictly outside page margin, ZERO overlap, NEVER flips page!) */}
      {isActiveSpread && (
        <>
          <button
            type="button"
            className={`note-edge-sticker is-side-${side} ${stickerOpen ? 'is-popped' : ''}`}
            style={{ borderColor: '#ffffff', background: side === 'right' ? chapter.accent : pageData.accent }}
            data-interactive="true"
            onClick={handleStickerTap}
            aria-expanded={stickerOpen}
            title={`Quick Study Sticker: ${stickerBadgeMain} (never flips page)`}
          >
            <span className="nes-main">{stickerBadgeMain}</span>
            <span className="nes-sub">{stickerBadgeSub}</span>
          </button>

          {stickerOpen && (
            <div
              className={`sticker-tip-popover is-side-${side}`}
              data-interactive="true"
              onClick={handleStickerTap}
              role="dialog"
              aria-label={`Quick Study Tip: ${stickerBadgeMain}`}
            >
              <div className="stp-head" style={{ color: chapter.accent }}>
                <span>★ QUICK STUDY STICKER (P.{pageNum})</span>
                <span>✕</span>
              </div>
              <p className="stp-body">{stickerTipText}</p>
            </div>
          )}
        </>
      )}

      {/* Interactive Folded Key Notes Pull-Tab & Gatefold Flap (Opens Key Notes ONLY — NEVER flips page!) */}
      {side === 'right' && isActiveSpread && onToggleFlap && (
        <>
          <button
            type="button"
            className={`note-flap-pulltab ${isFlapOpen ? 'is-open' : ''}`}
            data-interactive="true"
            onClick={handleFlapClick}
            aria-expanded={isFlapOpen}
            title={isFlapOpen ? 'Fold Important Notes' : 'Unfold Important Key Notes for this Chapter'}
          >
            <span>{isFlapOpen ? 'FOLD ↩' : 'KEY NOTES'}</span>
          </button>

          <div
            className={`s02-gatefold-hinge note-gatefold-panel ${
              isFlapOpen ? 'is-unfolded' : 'is-folded'
            }`}
            data-interactive="true"
            onClick={handleFlapClick}
            role="button"
            tabIndex={0}
            aria-expanded={isFlapOpen}
            aria-label={`Important Notes & Key Points for ${chapter.label}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                onToggleFlap();
              }
            }}
          >
            <div className="gatefold-face gatefold-front c-gatefold-notes" data-interactive="true">
              <div className="gatefold-crease-shadow" />
              <div className="gatefold-header-row">
                <span className="gatefold-year">KEY NOTES</span>
                <span className="gatefold-fold-hint">FOLD ↩</span>
              </div>
              <div className="c-flap-chapter-sub" style={{ color: chapter.accent }}>
                {chapter.label} (P.{chapter.startPage}–{chapter.endPage})
              </div>

              <div className="c-flap-list">
                {chapter.keyNotes.map((item, idx) => (
                  <div
                    key={idx}
                    className="c-flap-item"
                    style={{ borderLeftColor: chapter.accent }}
                  >
                    <div className="c-flap-tag" style={{ color: chapter.accent }}>
                      0{idx + 1} · {item.tag}
                    </div>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="c-flap-footer">
                <span>AUTHOR: YOGENDRA</span>
                <span>C · YS</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
});

interface FinaleIndexPageProps {
  onJumpSpread: (spread: number) => void;
  meditationMode: MeditationMode;
  isAudioPlaying?: boolean;
  onToggleMeditation: () => void;
}

export const FinaleIndexPage: React.FC<FinaleIndexPageProps> = React.memo(({
  onJumpSpread,
  meditationMode,
  isAudioPlaying = false,
  onToggleMeditation,
}) => {
  return (
    <div className="passport-page page-right" style={{ backgroundColor: '#f3efe3' }}>
      <GutterStitches side="right" />
      <div className="retyped-page-inner">
        <div className="note-page-topbar">
          <span className="note-page-pill" style={{ backgroundColor: '#2f49b8' }}>
            INDEX
          </span>
          <span className="note-chapter-title">ALL {TOTAL_PDF_PAGES} PAGES</span>
          <YsMeditationButton
            meditationMode={meditationMode}
            isAudioPlaying={isAudioPlaying}
            onToggleMeditation={onToggleMeditation}
          />
        </div>

        <div className="rt-header">
          <h2 className="rt-title" style={{ color: '#1b2654' }}>COMPLETE INDEX</h2>
          <div className="rt-subtitle">Tap any chapter to jump directly there</div>
        </div>

        <div className="rt-body">
          <div className="c-index-grid">
            {CHAPTERS.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                className="c-index-btn"
                data-interactive="true"
                onClick={(e) => {
                  e.stopPropagation();
                  onJumpSpread(ch.spread);
                }}
              >
                <span className="c-idx-num" style={{ background: ch.accent }}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="c-idx-name">{ch.shortLabel}</span>
                <span className="c-idx-pages">P.{ch.startPage}–{ch.endPage}</span>
              </button>
            ))}
          </div>

          <div className="rt-open-space-tray">
            <div className="rt-sticky-note" style={{ backgroundColor: '#fff5a8' }}>
              <span className="rsn-pin" style={{ background: '#c9413e' }} />
              <span className="rsn-label">AUTHOR NOTE</span>
              <span className="rsn-text">Tap the colourful YS logo on any page for relaxing birds, rain &amp; nature meditation sounds!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
