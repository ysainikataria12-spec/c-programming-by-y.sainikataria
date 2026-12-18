import React, { useState } from 'react';
import { GutterStitches, PageHeader, PerforatedAiStudioEdge } from './PageCommon';
import { soundEngine } from '../utils/soundEngine';

/* ============================================================================
 * SPREAD 04 — ARRAYS, MATRICES, SORTING & STRINGS (Slides 44–66)
 * ========================================================================== */

export const Spread04Left: React.FC = React.memo(() => {
  return (
    <div className="passport-page page-left paper-mustard">
      <GutterStitches side="left" lightThread={false} />
      <div className="page-pad c-page-stack">
        <PageHeader num="04" title="ARRAYS &amp; MATRICES" />

        <div className="c-title-block">
          <h2 className="c-heading-xl">ARRAYS IN C</h2>
          <p className="c-lead-text">
            Collection of <strong>similar data types</strong> stored in{' '}
            <strong>contiguous memory locations</strong>. Address of index <code>0</code> is the{' '}
            <strong>Base Address</strong>.
          </p>
        </div>

        {/* Visual Memory Strip for marks[4] (Slides 45–46) */}
        <div className="c-mem-strip">
          {[
            { idx: '0', val: '70' },
            { idx: '1', val: '80' },
            { idx: '2', val: '90' },
            { idx: '3', val: '75' },
          ].map((cell) => (
            <div key={cell.idx} className="c-mem-cell">
              <span className="c-mem-val">{cell.val}</span>
              <span className="c-mem-idx">a[{cell.idx}]</span>
            </div>
          ))}
        </div>

        {/* 5 Golden Rules of Arrays (Slide 44) */}
        <div className="c-card-box is-warm">
          <div className="c-card-label">5 GOLDEN ARRAY RULES</div>
          <ul className="c-bullet-list">
            <li>Index always starts at <code>0</code>; last index = <code>size - 1</code>.</li>
            <li>Syntax: <code>datatype name[size];</code> (1D) · <code>name[row][col];</code> (2D).</li>
            <li>Compile-time init: <code>int a[3] = &#123;30, 60, 90&#125;;</code></li>
            <li>2D Matrix Multiply requires <code>col1 == row2</code> (<code>n == p</code>).</li>
          </ul>
        </div>

        {/* Bubble Sort Snippet (Slide 56) */}
        <div className="c-code-card-dark">
          <div className="c-code-card-title">BUBBLE SORT (ASCENDING)</div>
          <pre className="c-code-pre">{`for (i = 0; i < n-1; i++)
  for (j = 0; j < n-1-i; j++)
    if (a[j] > a[j+1]) swap(a[j], a[j+1]);`}</pre>
        </div>
      </div>
    </div>
  );
});

interface Spread04RightProps {
  isActiveSpread?: boolean;
  isBehindFlipped?: boolean;
}

export const Spread04Right: React.FC<Spread04RightProps> = React.memo(({
  isActiveSpread = false,
  isBehindFlipped = false,
}) => {
  const [stickerPop, setStickerPop] = useState(false);

  const handleStickerClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playStickerTap();
    setStickerPop(true);
    window.setTimeout(() => setStickerPop(false), 320);
  };

  return (
    <div className="passport-page page-right paper-cream allow-overhang">
      <GutterStitches side="right" lightThread={false} />
      <PerforatedAiStudioEdge dark />

      <div className="page-pad c-page-stack">
        <div className="c-title-block">
          <h2 className="c-heading-xl">STRINGS &lt;string.h&gt;</h2>
          <p className="c-lead-text">
            A string is a sequence of characters terminated automatically by null character{' '}
            <code>&apos;\0&apos;</code> (ASCII <code>0</code>).
          </p>
        </div>

        {/* Visual String Memory Strip: R A M \0 (Slide 60) */}
        <div className="c-mem-strip is-compact">
          {['R', 'A', 'M', '\\0'].map((ch, i) => (
            <div key={i} className={`c-mem-cell ${ch === '\\0' ? 'is-null' : ''}`}>
              <span className="c-mem-val">{ch}</span>
              <span className="c-mem-idx">[{i}]</span>
            </div>
          ))}
        </div>

        {/* String Handling Functions Table (Slide 59) */}
        <table className="c-mini-table">
          <thead>
            <tr>
              <th>Function</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>strlen(s)</code></td><td>Find string length</td></tr>
            <tr><td><code>strcpy(d, s)</code></td><td>Copy string <code>s</code> into <code>d</code></td></tr>
            <tr><td><code>strcat(s1, s2)</code></td><td>Concatenate two strings</td></tr>
            <tr><td><code>strcmp(s1, s2)</code></td><td>Compare (returns <code>0</code> if same)</td></tr>
            <tr><td><code>strrev / strdup</code></td><td>Reverse / Duplicate string</td></tr>
            <tr><td><code>strupr / strlwr</code></td><td>UPPER (<code>-32</code>) / lower (<code>+32</code>)</td></tr>
          </tbody>
        </table>

        {/* Input / Output Functions (Slides 57–58) */}
        <div className="c-note-banner">
          <strong>I/O Tip:</strong> <code>scanf(&quot;%s&quot;)</code> stops at space ·{' '}
          <code>getchar()</code> reads 1 char · <code>gets()</code> reads full line until Enter.
        </div>
      </div>

      {/* Overhanging Die-Cut Educational Sticker: '\0' NULL END */}
      <button
        type="button"
        className={`diecut-sticker s04-teacup-sticker ${stickerPop ? 'is-popped' : ''} ${
          isActiveSpread ? 'is-active-spread' : ''
        } ${isBehindFlipped ? 'is-behind-flipped' : ''}`}
        onClick={handleStickerClick}
        title="Easy Memory Sticker: Null Terminator '\0'"
      >
        <div className="c-null-badge-sticker">
          <span className="c-null-top">STRING END</span>
          <span className="c-null-glyph">&apos;\0&apos;</span>
          <span className="c-null-bot">ASCII = 0 · 0..n-1</span>
        </div>
      </button>
    </div>
  );
});

/* ============================================================================
 * SPREAD 05 — FUNCTIONS, RECURSION & POINTERS + INTERACTIVE KEY POINTS FLIP CARD
 * (Slides 67–78)
 * ========================================================================== */

export const Spread05Left: React.FC = React.memo(() => {
  return (
    <div className="passport-page page-left paper-cobalt allow-overhang">
      {/* Reverse white die-cut backing edge of overhanging sticker from leaf[4].front */}
      <div className="overhang-back-teacup" aria-hidden="true" />

      <GutterStitches side="left" lightThread />
      <div className="page-pad c-page-stack is-light-ink">
        <PageHeader num="05" title="FUNCTIONS &amp; RECURSION" inverted />

        <div className="c-title-block">
          <h2 className="c-heading-xl is-light">FUNCTIONS IN C</h2>
          <p className="c-lead-text is-light">
            Modularizes a big task into smaller reusable blocks — easy to read, debug &amp; modify.
          </p>
        </div>

        {/* 3 Core Parts of a Function (Slides 67–69) */}
        <div className="c-cobalt-box">
          <div className="c-cobalt-label">3 PARTS OF USER-DEFINED FUNCTION</div>
          <ul className="c-bullet-list is-light">
            <li><strong>1. Declaration</strong> (above <code>main</code>): <code>int add(int, int);</code></li>
            <li><strong>2. Call</strong> (inside <code>main</code>): <code>s = add(a, b);</code> <em>(Actual params)</em></li>
            <li><strong>3. Definition</strong> (outside <code>main</code>): <code>int add(int x, int y)</code> <em>(Formal)</em></li>
          </ul>
        </div>

        {/* 4 Ways to Define (Slides 70–71) */}
        <div className="c-cobalt-grid">
          <span>No Return / No Arg</span>
          <span>No Return / With Arg</span>
          <span>With Return / No Arg</span>
          <span>With Return / With Arg</span>
        </div>

        {/* Recursion (Slides 72–73) */}
        <div className="c-cobalt-code">
          <div className="c-cobalt-label">RECURSION (FUNCTION CALLS ITSELF)</div>
          <pre className="c-code-pre">{`int fact(int f) {
  if (f == 1) return 1;
  return f * fact(f - 1);
}
// Fibonacci: fib(n-1) + fib(n-2)`}</pre>
        </div>
      </div>
    </div>
  );
});

interface Spread05RightProps {
  isPostcardPeek: boolean;
  isPostcardBehind?: boolean;
  isPostcardFlipped: boolean;
  onTogglePostcard: () => void;
}

export const Spread05Right: React.FC<Spread05RightProps> = React.memo(({
  isPostcardPeek,
  isPostcardBehind = false,
  isPostcardFlipped,
  onTogglePostcard,
}) => {
  const handleCardClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onTogglePostcard();
  };

  return (
    <div className="passport-page page-right paper-cream allow-overhang">
      <GutterStitches side="right" lightThread={false} />
      <PerforatedAiStudioEdge dark />

      <div className="page-pad c-page-stack">
        <div className="c-title-block" style={{ maxWidth: '215px' }}>
          <h2 className="c-heading-xl">POINTERS</h2>
          <p className="c-lead-text">
            Variable storing the <strong>memory address</strong> of another variable.
          </p>
        </div>

        {/* Pointer Symbols & Memory Diagram (Slides 74–76) */}
        <div className="c-ptr-diagram">
          <div className="c-ptr-box">
            <span className="c-ptr-name">a = 5</span>
            <span className="c-ptr-addr">&amp;a = 1000</span>
          </div>
          <span className="c-ptr-arrow">←</span>
          <div className="c-ptr-box is-hi">
            <span className="c-ptr-name">p = 1000</span>
            <span className="c-ptr-addr">*p = 5</span>
          </div>
        </div>

        {/* Dotted Placement Outline Printed Behind Flip Card */}
        <div className="s05-postcard-mount-outline" aria-hidden="true">
          <span>FOLDED KEY CARD</span>
          <span>POINTERS &amp; SWAP</span>
          <span>TAP CARD TO FLIP</span>
        </div>

        {/* Call by Value vs Call by Reference (Slides 77–78) */}
        <div className="c-card-box" style={{ marginTop: 'auto' }}>
          <div className="c-card-label">PARAMETER PASSING</div>
          <ul className="c-bullet-list">
            <li><strong>Call by Value:</strong> Copies values to formal params — originals stay unchanged.</li>
            <li><strong>Call by Reference:</strong> Passes addresses <code>swap(&amp;a, &amp;b)</code> — modifies originals via <code>*x, *y</code>!</li>
            <li><strong>Chain Pointer:</strong> <code>int **p3 = &amp;p1;</code> stores address of pointer.</li>
          </ul>
        </div>
      </div>

      {/* Interactive Folded Flip-Up Key Points Card (Pointers & Memory) */}
      {!isPostcardBehind && (
        <div
          className={`s05-postcard-flap ${isPostcardPeek ? 'is-peeking-top' : 'is-settled'} ${
            isPostcardFlipped ? 'is-unfolded' : ''
          }`}
          data-interactive="true"
          onClick={handleCardClick}
          role="button"
          tabIndex={0}
          aria-expanded={isPostcardFlipped}
          title="Folded Key Points Card: Pointers & Memory — click to flip"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onTogglePostcard();
            }
          }}
        >
          {/* Front Face */}
          <div
            className="postcard-face postcard-front c-ptr-card-front"
            data-interactive="true"
            onClick={handleCardClick}
            style={{ pointerEvents: isPostcardFlipped ? 'none' : 'auto' }}
          >
            <div className="c-ptr-card-top">KEY POINTS</div>
            <div className="c-ptr-card-hero">
              <span>* = VAL</span>
              <span>&amp; = ADDR</span>
            </div>
            <div className="c-ptr-card-rule">
              <code>p++</code> → +2B (int)
            </div>
            <div className="c-ptr-card-cta">TAP TO FLIP ↻</div>
          </div>

          {/* Back Face (Important Pointer & Memory Notes) */}
          <div
            className="postcard-face postcard-back c-ptr-card-back"
            data-interactive="true"
            onClick={handleCardClick}
            style={{ pointerEvents: isPostcardFlipped ? 'auto' : 'none' }}
          >
            <div className="c-ptr-back-head">IMPORTANT NOTES</div>
            <ul className="c-ptr-back-list">
              <li><code>*p1 / *p2</code> fails because <code>/*</code> starts a comment! Write <code>(*p1)/(*p2)</code>.</li>
              <li>Valid: <code>p++</code>, <code>p--</code>, <code>p1 - p2</code>. Invalid: <code>p1 + p2</code>, <code>p1 * p2</code>.</li>
              <li>Pointer always allocates <strong>2 bytes</strong> (16-bit C).</li>
            </ul>
            <div className="c-ptr-back-foot">TAP TO FOLD ↩</div>
          </div>
        </div>
      )}
    </div>
  );
});

/* ============================================================================
 * SPREAD 06 — STRUCTURES, UNIONS & JUMPING STATEMENTS (Slides 79–85)
 * ========================================================================== */

export const Spread06Left: React.FC = React.memo(() => {
  return (
    <div className="passport-page page-left paper-cream">
      <GutterStitches side="left" lightThread={false} />
      <div className="page-pad c-page-stack">
        <PageHeader num="06" title="STRUCT &amp; UNION" />

        <div className="c-title-block">
          <h2 className="c-heading-xl">STRUCT vs UNION</h2>
          <p className="c-lead-text">
            User-defined <strong>heterogeneous</strong> datatypes grouping different variable types under one name.
          </p>
        </div>

        {/* Comparison Table (Slide 80) */}
        <table className="c-mini-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Structure (<code>struct</code>)</th>
              <th>Union (<code>union</code>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Keyword</td>
              <td><code>struct</code></td>
              <td><code>union</code></td>
            </tr>
            <tr>
              <td>Memory Size</td>
              <td><strong>Sum</strong> of all members</td>
              <td><strong>Max</strong> member size</td>
            </tr>
            <tr>
              <td>Data Access</td>
              <td>Change any time</td>
              <td>One member at a time</td>
            </tr>
            <tr>
              <td>Operator</td>
              <td>Dot <code>s.roll</code></td>
              <td>Dot <code>var.a</code></td>
            </tr>
          </tbody>
        </table>

        {/* Struct Example (Slides 79–81) */}
        <div className="c-code-card-light">
          <div className="c-code-card-title dark">STRUCTURE + ARRAY OF STRUCTS</div>
          <pre className="c-code-pre dark">{`struct Student {
  int roll;        // 2B
  char name[10];   // 10B
  float fee;       // 4B -> Total = 16B
};
struct Student s[5]; // Access: s[i].roll`}</pre>
        </div>
      </div>
    </div>
  );
});

export const Spread06Right: React.FC = React.memo(() => {
  const [jumpPop, setJumpPop] = useState(false);

  const handleJumpSticker = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playStickerTap();
    setJumpPop(true);
    window.setTimeout(() => setJumpPop(false), 320);
  };

  return (
    <div className="passport-page page-right paper-cream">
      <GutterStitches side="right" lightThread={false} />
      <PerforatedAiStudioEdge dark />

      <div className="page-pad c-page-stack">
        <div className="c-title-block">
          <h2 className="c-heading-xl">JUMPING STATEMENTS</h2>
          <p className="c-lead-text">
            Transfer execution control immediately to another part of a loop, switch, or function.
          </p>
        </div>

        {/* 4 Jumping Statements (Slides 83–85) */}
        <div className="c-jump-grid">
          <div className="c-jump-card">
            <div className="c-jump-kw">goto label;</div>
            <p>Unconditionally transfers control to a named <code>label:</code> anywhere in the function.</p>
          </div>

          <div className="c-jump-card">
            <div className="c-jump-kw">break;</div>
            <p>Immediately terminates a loop (<code>for/while/do-while</code>) or <code>switch</code> block.</p>
          </div>

          <div className="c-jump-card">
            <div className="c-jump-kw">continue;</div>
            <p>Skips remaining statements in the current iteration and jumps to the next iteration.</p>
          </div>

          <div className="c-jump-card">
            <div className="c-jump-kw">return val;</div>
            <p>Exits a function and returns a value/expression back to the calling function.</p>
          </div>
        </div>

        {/* Die-Cut Summary Sticker + Author Sign-off */}
        <div className="c-bottom-split">
          <div className="c-signoff-box">
            <span className="c-signoff-tag">COMPLETE 85-SLIDE EDITION</span>
            <strong>C Programming</strong>
            <span>Author: Yogendra · YS</span>
          </div>

          <button
            type="button"
            className={`diecut-sticker c-inline-sticker ${jumpPop ? 'is-popped' : ''}`}
            onClick={handleJumpSticker}
            title="Easy Memory Sticker: Struct vs Union & Jumps"
          >
            <div className="c-sticker-pill is-gold">
              <span className="c-sticker-kicker">EXAM CHEAT</span>
              <span className="c-sticker-main">break = EXIT</span>
              <span className="c-sticker-sub">continue = SKIP</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
});
