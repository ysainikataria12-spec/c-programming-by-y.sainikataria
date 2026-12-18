import React, { useEffect, useState } from 'react';
import { GutterStitches } from './PageCommon';
import { ConceptDiagram } from './ConceptDiagrams';
import {
  CHAPTERS,
  TOTAL_PDF_PAGES,
  getChapterForPage,
} from '../data/notesCatalog';
import { getRetypedPage } from '../data/retypedNotes';
import { soundEngine } from '../utils/soundEngine';

interface NotePageProps {
  pageNum: number; // 1..TOTAL_PDF_PAGES
  side: 'left' | 'right';
  isActiveSpread: boolean;
  isFlapOpen?: boolean;
  onToggleFlap?: () => void;
}

/**
 * Spacious, richly illustrated retyped C Programming page:
 * - Distinct per-page pastel stationery paper color
 * - Crisp SVG Concept Diagrams, Detailed Definitions, Real-Life Examples, Program Explanations & Key Points
 * - Bonus die-cut vinyl stickers in open bottom space when room is available
 * - Clicking any sticker or folded Key Notes NEVER turns to another page!
 */
export const NotePage: React.FC<NotePageProps> = React.memo(({
  pageNum,
  side,
  isActiveSpread,
  isFlapOpen = false,
  onToggleFlap,
}) => {
  const chapter = getChapterForPage(pageNum);
  const pageData = getRetypedPage(pageNum);
  const [stickerOpen, setStickerOpen] = useState(false);
  const [fillerPop, setFillerPop] = useState(false);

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

  const handleFlapClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (onToggleFlap) onToggleFlap();
  };

  const stickerTipText =
    pageData.realLife ||
    chapter.keyNotes[0]?.text ||
    `Quick study anchor for ${chapter.label}.`;

  return (
    <div
      className={`passport-page page-${side} note-page-shell retyped-page ${
        side === 'right' ? 'allow-overhang' : ''
      }`}
      style={{ backgroundColor: pageData.paperBg }}
    >
      <GutterStitches side={side} lightThread={false} />

      <div className="retyped-page-inner">
        {/* Top Colored Metadata Strip */}
        <div className="note-page-topbar">
          <span
            className="note-page-pill"
            style={{ backgroundColor: pageData.accent }}
          >
            P.{String(pageNum).padStart(2, '0')} / {TOTAL_PDF_PAGES}
          </span>
          <span className="note-chapter-title">{chapter.label}</span>
        </div>

        {/* Page Title & Subtitle */}
        <div className="rt-header">
          <h2 className="rt-title" style={{ color: pageData.accent }}>
            {pageData.title}
          </h2>
          {pageData.subtitle && <div className="rt-subtitle">{pageData.subtitle}</div>}
        </div>

        {/* Retyped Structured Content + Visual Diagram + Real-Life Example + Program Explanation */}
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

          {/* Plain-English Program Explanation Box */}
          {pageData.programExplain && (
            <div className="rt-explain-box">
              <div className="rt-mini-kicker" style={{ color: pageData.accent }}>
                ⚙ PROGRAM EXPLANATION
              </div>
              <p className="rt-mini-text">{pageData.programExplain}</p>
            </div>
          )}

          {/* Real-Life Example Card */}
          {pageData.realLife && (
            <div className="rt-reallife-box">
              <div className="rt-mini-kicker">💡 REAL-LIFE EXAMPLE</div>
              <p className="rt-mini-text">{pageData.realLife}</p>
            </div>
          )}

          {/* Simple-to-Learn Key Point Strip */}
          {pageData.pageKeyPoint && (
            <div className="rt-keypoint-strip" style={{ borderColor: pageData.accent }}>
              <strong style={{ color: pageData.accent }}>★ KEY POINT: </strong>
              {pageData.pageKeyPoint}
            </div>
          )}

          {/* Bonus Die-Cut Study Sticker When Page Has Open Bottom Space (Never flips page!) */}
          {pageData.fillerSticker && (
            <div className="rt-filler-sticker-row">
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
            </div>
          )}
        </div>
      </div>

      {/* Outer-Edge Die-Cut Study Sticker Tab (Opens quick-tip ONLY — NEVER flips page!) */}
      {side === 'right' && isActiveSpread && (
        <>
          <button
            type="button"
            className={`note-edge-sticker ${stickerOpen ? 'is-popped' : ''}`}
            style={{ borderColor: '#ffffff', background: chapter.accent }}
            data-interactive="true"
            onClick={handleStickerTap}
            aria-expanded={stickerOpen}
            title={`Tap study sticker: ${chapter.stickerText} (never flips page)`}
          >
            <span className="nes-main">{chapter.stickerText}</span>
            <span className="nes-sub">{chapter.stickerSub}</span>
          </button>

          {stickerOpen && (
            <div
              className="sticker-tip-popover"
              data-interactive="true"
              onClick={handleStickerTap}
              role="dialog"
              aria-label={`Study Tip: ${chapter.stickerText}`}
            >
              <div className="stp-head" style={{ color: chapter.accent }}>
                <span>★ QUICK STUDY STICKER</span>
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

/**
 * Finale Right Page: Complete Chapter Index & Author Summary with quick jump buttons!
 */
interface FinaleIndexPageProps {
  onJumpSpread: (spread: number) => void;
}

export const FinaleIndexPage: React.FC<FinaleIndexPageProps> = React.memo(({ onJumpSpread }) => {
  return (
    <div className="passport-page page-right" style={{ backgroundColor: '#f3efe3' }}>
      <GutterStitches side="right" lightThread={false} />
      <div className="page-pad c-page-stack">
        <div className="c-title-block">
          <h2 className="c-heading-xl">COMPLETE INDEX</h2>
          <p className="c-lead-text">
            All <strong>{TOTAL_PDF_PAGES} expanded pages</strong> (diagrams, real-life examples &amp; explanations) — tap any chapter to jump!
          </p>
        </div>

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
                0{idx + 1}
              </span>
              <span className="c-idx-name">{ch.shortLabel}</span>
              <span className="c-idx-pages">P.{ch.startPage}–{ch.endPage}</span>
            </button>
          ))}
        </div>

        <div className="c-signoff-box" style={{ marginTop: 'auto' }}>
          <span className="c-signoff-tag">COMPLETE ILLUSTRATED EDITION</span>
          <strong>C Programming Notes</strong>
          <span>Author: Yogendra · Colourful Logo: YS</span>
        </div>
      </div>
    </div>
  );
});
