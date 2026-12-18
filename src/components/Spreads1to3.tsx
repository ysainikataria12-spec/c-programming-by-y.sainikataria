import React, { useState } from 'react';
import { GutterStitches, PageHeader, PerforatedAiStudioEdge } from './PageCommon';
import { soundEngine } from '../utils/soundEngine';

/* ============================================================================
 * SPREAD 01 — C FUNDAMENTALS, EXECUTION FLOW & DATA TYPES (Slides 1–11)
 * ========================================================================== */

export const Spread01Left: React.FC = React.memo(() => {
  return (
    <div className="passport-page page-left paper-cream">
      <GutterStitches side="left" lightThread={false} />
      <div className="page-pad c-page-stack">
        <PageHeader num="01" title="C FUNDAMENTALS" />

        <div className="c-title-block">
          <h2 className="c-heading-xl">WHAT IS C?</h2>
          <p className="c-lead-text">
            General-purpose, high-level <strong>Procedure-Oriented Programming (POP)</strong>{' '}
            language — known as the <em>mother of all languages</em>. Developed by{' '}
            <strong>Dennis Ritchie</strong> at <strong>Bell Labs (USA), 1972</strong>.
          </p>
        </div>

        {/* Compilation Pipeline: .c -> .i -> .obj -> .exe (Slide 7) */}
        <div className="c-card-box">
          <div className="c-card-label">HOW C MAKES AN .EXE SOFTWARE</div>
          <div className="c-pipeline-row">
            <div className="c-pipe-node">
              <span className="c-pipe-ext">sum.c</span>
              <span className="c-pipe-sub">Source</span>
            </div>
            <span className="c-pipe-arrow">→</span>
            <div className="c-pipe-node is-accent">
              <span className="c-pipe-ext">Preproc #</span>
              <span className="c-pipe-sub">sum.i</span>
            </div>
            <span className="c-pipe-arrow">→</span>
            <div className="c-pipe-node">
              <span className="c-pipe-ext">Compiler</span>
              <span className="c-pipe-sub">sum.obj</span>
            </div>
            <span className="c-pipe-arrow">→</span>
            <div className="c-pipe-node is-dark">
              <span className="c-pipe-ext">Linker</span>
              <span className="c-pipe-sub">sum.exe</span>
            </div>
          </div>
          <p className="c-micro-note">
            <code>#</code> loads header files; Linker combines <code>.obj</code> + library files into executable <code>.exe</code>.
          </p>
        </div>

        {/* CPU Program Execution Cycle (Slide 6) */}
        <div className="c-card-box">
          <div className="c-card-label">EXECUTION OF A PROGRAM</div>
          <div className="c-exec-flow">
            <span>Hard Disk</span>
            <i>→</i>
            <span>RAM</span>
            <i>→</i>
            <span>Memory Unit (IR)</span>
            <i>→</i>
            <span>Control Unit</span>
            <i>→</i>
            <span>ALU</span>
          </div>
          <div className="c-two-col-mini">
            <div>
              <strong>Tokens:</strong> Smallest units in a C program (keywords, variables, operators).
            </div>
            <div>
              <strong>Syntax:</strong> <code>;</code> ends statement · <code>{'{ }'}</code> makes block · <code>main()</code> is core entry.
            </div>
          </div>
        </div>

        {/* Header Files Quick Box (Slides 5 & 9) */}
        <div className="c-code-strip">
          <span>
            <strong>stdio.h</strong> → <code>printf()</code>, <code>scanf()</code>
          </span>
          <span>
            <strong>conio.h</strong> → <code>clrscr()</code>, <code>getch()</code>
          </span>
        </div>
      </div>
    </div>
  );
});

interface Spread01RightProps {
  isActiveSpread?: boolean;
  isBehindFlipped?: boolean;
}

export const Spread01Right: React.FC<Spread01RightProps> = React.memo(({
  isActiveSpread = false,
  isBehindFlipped = false,
}) => {
  const [stickerBounce, setStickerBounce] = useState(false);

  const handleStickerClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playStickerTap();
    setStickerBounce(true);
    window.setTimeout(() => setStickerBounce(false), 320);
  };

  return (
    <div className="passport-page page-right paper-cream allow-overhang">
      <GutterStitches side="right" lightThread={false} />
      <PerforatedAiStudioEdge dark />

      <div className="page-pad c-page-stack">
        <div className="c-title-block">
          <h2 className="c-heading-xl">DATA TYPES &amp; FLOW</h2>
          <p className="c-lead-text">
            Datatypes define the <strong>type of data</strong> and{' '}
            <strong>storage memory</strong> allocated to a variable.
          </p>
        </div>

        {/* Primary Data Types Table (Slides 3 & 9) */}
        <table className="c-mini-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Size</th>
              <th>Spec</th>
              <th>Example / Range</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>char</code></td>
              <td>1 byte</td>
              <td><code>%c</code></td>
              <td>&apos;a&apos;, &apos;b&apos; (-128 to 127)</td>
            </tr>
            <tr>
              <td><code>int</code></td>
              <td>2 byte</td>
              <td><code>%d</code></td>
              <td>1, 2 (-32768 to 32767)</td>
            </tr>
            <tr>
              <td><code>float</code></td>
              <td>4 byte</td>
              <td><code>%f</code></td>
              <td>2.5, 7.8 (decimals)</td>
            </tr>
            <tr>
              <td><code>double</code></td>
              <td>8 byte</td>
              <td><code>%lf</code></td>
              <td>11.0671 (high precision)</td>
            </tr>
            <tr>
              <td><code>string</code></td>
              <td>char[]</td>
              <td><code>%s</code></td>
              <td>Group of characters</td>
            </tr>
          </tbody>
        </table>

        {/* Flowchart Symbols (Slide 3) */}
        <div className="c-card-box">
          <div className="c-card-label">FLOWCHART SYMBOLS (GRAPHICAL ALGORITHM)</div>
          <div className="c-flow-grid">
            <div className="c-flow-item">
              <svg width="36" height="16" viewBox="0 0 36 16">
                <rect x="2" y="2" width="32" height="12" rx="6" fill="none" stroke="#24305e" strokeWidth="1.6" />
              </svg>
              <span>Start / End</span>
            </div>
            <div className="c-flow-item">
              <svg width="36" height="16" viewBox="0 0 36 16">
                <polygon points="7,2 34,2 29,14 2,14" fill="none" stroke="#24305e" strokeWidth="1.6" />
              </svg>
              <span>Input / Output</span>
            </div>
            <div className="c-flow-item">
              <svg width="36" height="16" viewBox="0 0 36 16">
                <rect x="3" y="2" width="30" height="12" fill="none" stroke="#24305e" strokeWidth="1.6" />
              </svg>
              <span>Process</span>
            </div>
            <div className="c-flow-item">
              <svg width="36" height="18" viewBox="0 0 36 18">
                <polygon points="18,1 34,9 18,17 2,9" fill="none" stroke="#cf4a52" strokeWidth="1.6" />
              </svg>
              <span>Decision</span>
            </div>
          </div>
        </div>

        {/* Local vs Global Variable Note (Slide 4) */}
        <div className="c-note-banner">
          <strong>Local vs Global:</strong> Local variables live inside a block <code>{'{ }'}</code>; Global variables are declared outside all functions and usable anywhere.
        </div>
      </div>

      {/* Overhanging Die-Cut Educational Sticker: HELLO C! 1972 */}
      <button
        type="button"
        className={`diecut-sticker s01-hello-sticker ${stickerBounce ? 'is-popped' : ''} ${
          isActiveSpread ? 'is-active-spread' : ''
        } ${isBehindFlipped ? 'is-behind-flipped' : ''}`}
        onClick={handleStickerClick}
        title="Easy Memory Sticker: C Language Origin"
      >
        <div className="hello-sticker-inner">
          <div className="hello-top-band">
            <span className="hello-word">HELLO C!</span>
            <span className="hello-sub">Bell Labs · 1972</span>
          </div>
          <div className="hello-white-field">
            <span className="hello-marker-name">DENNIS R.</span>
          </div>
          <div className="hello-bottom-band">POP · MOTHER OF ALL LANGS</div>
        </div>
      </button>
    </div>
  );
});

/* ============================================================================
 * SPREAD 02 — OPERATORS & EXPRESSIONS + INTERACTIVE FOLDED KEY NOTES FLAP
 * (Slides 11–20)
 * ========================================================================== */

export const Spread02Left: React.FC = React.memo(() => {
  return (
    <div className="passport-page page-left paper-coral allow-overhang">
      {/* Reverse white vinyl back of overhanging HELLO sticker from leaf[1].front */}
      <div className="overhang-back-hello" aria-hidden="true" />

      <GutterStitches side="left" lightThread />
      <div className="page-pad c-page-stack">
        <PageHeader num="02" title="OPERATORS IN C" />

        <div className="c-coral-hero-row">
          <div className="c-coral-big-num">6</div>
          <div>
            <div className="c-coral-big-title">Types of Operators</div>
            <div className="c-coral-sub">Special symbols performing operations on operands</div>
          </div>
        </div>

        <div className="c-op-grid">
          <div className="c-op-chip">
            <strong>1. Inc / Dec</strong>
            <span><code>++</code> <code>--</code> (Pre &amp; Post)</span>
          </div>
          <div className="c-op-chip">
            <strong>2. Arithmetic</strong>
            <span><code>+</code> <code>-</code> <code>*</code> <code>/</code> <code>%</code></span>
          </div>
          <div className="c-op-chip">
            <strong>3. Relational</strong>
            <span><code>== != &lt; &gt; &lt;= &gt;=</code></span>
          </div>
          <div className="c-op-chip">
            <strong>4. Bitwise</strong>
            <span><code>&amp; | ^ ~ &lt;&lt; &gt;&gt;</code></span>
          </div>
          <div className="c-op-chip">
            <strong>5. Logical</strong>
            <span><code>&amp;&amp;</code> <code>||</code> <code>!</code></span>
          </div>
          <div className="c-op-chip">
            <strong>6. Ternary</strong>
            <span><code>(cond) ? T : F</code></span>
          </div>
        </div>

        {/* Classic Swap without 3rd Variable (Slide 11) */}
        <div className="c-code-card-dark">
          <div className="c-code-card-title">SWAP WITHOUT 3RD VARIABLE</div>
          <pre className="c-code-pre">{`a = a + b;
b = a - b;
a = a - b;  // Single line: b = a+b-(a=b);`}</pre>
        </div>

        {/* Arithmetic Example (Slide 15) */}
        <div className="c-coral-foot">
          <strong>Modulo <code>%</code>:</strong> Returns remainder → <code>7 % 3 = 1</code>, <code>7 / 3 = 2</code> (int).
        </div>
      </div>
    </div>
  );
});

interface Spread02RightProps {
  isFlapOpen: boolean;
  s02Stage?: 0 | 1 | 2;
  isActiveSpread?: boolean;
  onToggleFlap: () => void;
}

export const Spread02Right: React.FC<Spread02RightProps> = React.memo(({
  isFlapOpen,
  s02Stage = 0,
  isActiveSpread = false,
  onToggleFlap,
}) => {
  const [badgePop, setBadgePop] = useState(false);

  const handleStickerPop = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playStickerTap();
    setBadgePop(true);
    window.setTimeout(() => setBadgePop(false), 320);
  };

  const handleFlapClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFlap();
  };

  return (
    <div className="passport-page page-right paper-coral allow-overhang">
      <GutterStitches side="right" lightThread />
      <PerforatedAiStudioEdge dark />

      <div className="page-pad c-page-stack">
        <div className="c-coral-right-head">BITWISE &amp; LOGICAL</div>

        {/* Bitwise Flow (Slides 17–18) */}
        <div className="c-coral-panel">
          <div className="c-coral-panel-title">BITWISE SHIFT &amp; LOGIC (INT → BINARY)</div>
          <div className="c-bit-list">
            <div><code>a &amp; b</code> (AND): <code>3 &amp; 4 = 0</code> (both 1 → 1)</div>
            <div><code>a | b</code> (OR): <code>3 | 4 = 7</code> (any 1 → 1)</div>
            <div><code>a ^ b</code> (XOR): <code>6 ^ 12 = 10</code> (diff → 1)</div>
            <div><code>a &lt;&lt; 2</code> (Left): <code>4 &lt;&lt; 2 = 16</code> (×2²)</div>
            <div><code>a &gt;&gt; 2</code> (Right): <code>12 &gt;&gt; 2 = 3</code> (÷2²)</div>
          </div>
        </div>

        {/* Logical & Ternary (Slides 19–20) */}
        <div className="c-coral-panel">
          <div className="c-coral-panel-title">LOGICAL &amp; TERNARY</div>
          <div className="c-bit-list">
            <div><strong>Logical:</strong> Non-zero = <code>1</code> (True), Zero = <code>0</code> (False)</div>
            <div><code>&amp;&amp;</code> both true · <code>||</code> any true · <code>!a</code> inverts</div>
            <div><strong>Ternary:</strong> <code>(a &gt; b) ? a : b;</code> → <code>(7&gt;9)?7:9 = 9</code></div>
          </div>
        </div>

        {/* Diamond Die-Cut Educational Sticker: PRE vs POST ++ */}
        <button
          type="button"
          className={`diecut-sticker s02-power-sticker ${badgePop ? 'is-popped' : ''}`}
          onClick={handleStickerPop}
          title="Easy Memory Sticker: Pre vs Post Increment"
        >
          <svg width="112" height="112" viewBox="0 0 120 120">
            <polygon
              points="60,3 117,60 60,117 3,60"
              fill="#f5f2e8"
              stroke="#ffffff"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <polygon
              points="60,7 113,60 60,113 7,60"
              fill="#f3efe3"
              stroke="#22201d"
              strokeWidth="1.6"
            />
            <polygon
              points="60,11 109,60 60,109 11,60"
              fill="none"
              stroke="#22201d"
              strokeWidth="0.9"
            />
            <polygon points="60,14 70,24 50,24" fill="#ef6d6d" stroke="#22201d" strokeWidth="0.7" />
            <polygon points="60,106 70,96 50,96" fill="#ef6d6d" stroke="#22201d" strokeWidth="0.7" />
            <polygon points="14,60 24,50 24,70" fill="#ef6d6d" stroke="#22201d" strokeWidth="0.7" />
            <polygon points="106,60 96,50 96,70" fill="#ef6d6d" stroke="#22201d" strokeWidth="0.7" />

            <text x="60" y="42" textAnchor="middle" fill="#22201d" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="700">
              ++p FIRST
            </text>
            <g transform="rotate(-5 60 60)">
              <rect x="16" y="50" width="88" height="20" rx="2" fill="#1e2b5e" stroke="#22201d" strokeWidth="1.2" />
              <text x="60" y="63.5" textAnchor="middle" fill="#f7f4eb" fontSize="9.5" fontFamily="Oswald, sans-serif" fontWeight="700" letterSpacing="0.8">
                PRE vs POST
              </text>
            </g>
            <text x="60" y="84" textAnchor="middle" fill="#22201d" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="700">
              p++ LATER
            </text>
          </svg>
        </button>
      </div>

      {/* ====================================================================
       * INTERACTIVE RIGHT-EDGE FOLDED PAGE — IMPORTANT NOTES & KEY POINTS!
       * Click 1 -> Unfolds Key Notes Gatefold smoothly
       * Click 2 -> Contracts back closed on Page 2
       * Click 3 -> Flips to Page 3
       * ==================================================================== */}
      {isActiveSpread && (
        <>
          <button
            type="button"
            className={`s02-folded-cover-card ${isFlapOpen ? 'is-opened' : 'is-closed'}`}
            data-interactive="true"
            onClick={handleFlapClick}
            aria-expanded={isFlapOpen}
            aria-label="Open Important Notes & Key Points Folded Page"
            title="Click to unfold Important Notes & Key Points"
          >
            <div className="the-wall-cover">
              <div className="the-wall-headline">
                <span>KEY</span>
                <span>NOTES</span>
              </div>
              <p className="the-wall-sub">Important C rules, shortcuts &amp; exam points.</p>
              <span className="the-wall-cta">
                {s02Stage === 2 ? 'NEXT PAGE →' : 'UNFOLD NOTES →'}
              </span>
            </div>
          </button>

          <div
            className={`s02-gatefold-hinge ${isFlapOpen ? 'is-unfolded' : 'is-folded'}`}
            data-interactive="true"
            onClick={handleFlapClick}
            role="button"
            tabIndex={0}
            aria-expanded={isFlapOpen}
            aria-label="Important C Notes & Key Points Gatefold Flap"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleFlap();
              }
            }}
          >
            <div className="gatefold-face gatefold-front c-gatefold-notes" data-interactive="true">
              <div className="gatefold-crease-shadow" />
              <div className="gatefold-header-row">
                <span className="gatefold-year">KEY POINTS</span>
                <span className="gatefold-fold-hint">FOLD ↩</span>
              </div>

              <div className="c-flap-list">
                <div className="c-flap-item">
                  <div className="c-flap-tag">01 · PRE / POST RULE</div>
                  <p>Count all pre <code>++</code>/<code>--</code> first, update variable, evaluate expression, then apply post <code>++</code>/<code>--</code>.</p>
                </div>

                <div className="c-flap-item">
                  <div className="c-flap-tag">02 · BUILD PIPELINE</div>
                  <p><code>.c</code> → Preprocessor (<code>.i</code>) → Compiler (<code>.obj</code>) → Linker (<code>.exe</code>).</p>
                </div>

                <div className="c-flap-item">
                  <div className="c-flap-tag">03 · LOOP CHECKS</div>
                  <p><code>while</code> = entry check (<code>n+1</code> runs). <code>do-while</code> = exit check (runs ≥1 time).</p>
                </div>

                <div className="c-flap-item">
                  <div className="c-flap-tag">04 · ARRAYS &amp; STRINGS</div>
                  <p>Index always starts at <code>0</code>, ends at <code>size-1</code>. Strings end with <code>&apos;\0&apos;</code> (ASCII 0).</p>
                </div>

                <div className="c-flap-item">
                  <div className="c-flap-tag">05 · POINTER &amp; STRUCT</div>
                  <p><code>*</code> = value, <code>&amp;</code> = address. <code>struct</code> = sum of sizes; <code>union</code> = max member size.</p>
                </div>
              </div>

              <div className="c-flap-footer">
                <span>IMPORTANT NOTES</span>
                <span>C · YS</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
});

/* ============================================================================
 * SPREAD 03 — DECISION CONTROL, SWITCH & LOOPS (Slides 20–43)
 * ========================================================================== */

export const Spread03Left: React.FC = React.memo(() => {
  return (
    <div className="passport-page page-left paper-cream">
      <GutterStitches side="left" lightThread={false} />
      <div className="page-pad c-page-stack">
        <PageHeader num="03" title="CONTROL FLOW" />

        <div className="c-title-block">
          <h2 className="c-heading-xl">DECISION STATEMENTS</h2>
          <p className="c-lead-text">
            5 ways to branch logic: <strong>Simple if</strong>, <strong>if-else</strong>,{' '}
            <strong>else-if ladder</strong>, <strong>nested if</strong>, and <strong>switch-case</strong>.
          </p>
        </div>

        {/* Switch-Case Syntax (Slides 30–31) */}
        <div className="c-code-card-light">
          <div className="c-code-card-title dark">SWITCH-CASE (VOWEL / CALCULATOR)</div>
          <pre className="c-code-pre dark">{`switch (ch) {
  case 'a': case 'e': case 'i':
  case 'o': case 'u':
    printf("Vowel"); break;
  default:
    printf("Consonant");
}`}</pre>
        </div>

        {/* Classic Branching Formulas (Slides 22, 24, 29) */}
        <div className="c-card-box">
          <div className="c-card-label">MUST-KNOW IF-ELSE CHECKS</div>
          <ul className="c-bullet-list">
            <li><strong>Even / Odd:</strong> <code>if (a % 2 == 0)</code> → Even else Odd.</li>
            <li><strong>Uppercase:</strong> <code>if (ch &gt;= 65 &amp;&amp; ch &lt;= 90)</code> (ASCII A–Z).</li>
            <li><strong>Leap Year:</strong> Divisible by <code>4</code>; if divisible by <code>100</code>, must also be divisible by <code>400</code>.</li>
            <li><strong>Greatest of 3:</strong> <code>if (a&gt;b &amp;&amp; a&gt;c)</code> else if <code>(b&gt;a &amp;&amp; b&gt;c)</code>.</li>
          </ul>
        </div>
      </div>
    </div>
  );
});

export const Spread03Right: React.FC = React.memo(() => {
  const [loopPop, setLoopPop] = useState(false);

  const handleLoopSticker = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playStickerTap();
    setLoopPop(true);
    window.setTimeout(() => setLoopPop(false), 320);
  };

  return (
    <div className="passport-page page-right paper-cream">
      <GutterStitches side="right" lightThread={false} />
      <PerforatedAiStudioEdge dark />

      <div className="page-pad c-page-stack">
        <div className="c-title-block">
          <h2 className="c-heading-xl">LOOPS &amp; PATTERNS</h2>
          <p className="c-lead-text">
            Every loop needs 3 parts: <strong>Initialization</strong>, <strong>Condition</strong>, and{' '}
            <strong>Update (++/--)</strong>.
          </p>
        </div>

        {/* 3 Loops Comparison (Slides 32–34) */}
        <div className="c-loop-trio">
          <div className="c-loop-box">
            <strong>while</strong>
            <span>Entry check</span>
            <code>while(cond)</code>
          </div>
          <div className="c-loop-box">
            <strong>do-while</strong>
            <span>Exit check ≥1</span>
            <code>do &#123;..&#125; while();</code>
          </div>
          <div className="c-loop-box">
            <strong>for</strong>
            <span>Compact 3-in-1</span>
            <code>for(i;c;u)</code>
          </div>
        </div>

        {/* Number Logic Formulas (Slides 36, 39–41) */}
        <div className="c-card-box">
          <div className="c-card-label">CLASSIC LOOP PROGRAMS</div>
          <ul className="c-bullet-list">
            <li><strong>Reverse:</strong> <code>rem = n%10; rev = rev*10 + rem; n /= 10;</code></li>
            <li><strong>Palindrome:</strong> Original <code>n == rev</code> (e.g., 121).</li>
            <li><strong>Armstrong:</strong> Sum of cubes = number (<code>153 = 1³+5³+3³</code>).</li>
            <li><strong>Perfect No:</strong> Sum of factors = number (<code>6 = 1+2+3</code>).</li>
            <li><strong>Factorial &amp; Prime:</strong> <code>f = f * i</code> · Prime has no divisor in <code>2..n-1</code>.</li>
          </ul>
        </div>

        {/* Nested For Star Pattern + Sticker */}
        <div className="c-bottom-split">
          <div className="c-pattern-box">
            <div className="c-card-label">NESTED FOR</div>
            <pre className="c-star-art">{`*
* *
* * *
* * * *`}</pre>
            <span className="c-micro-note"><code>if (j &lt;= i)</code></span>
          </div>

          <button
            type="button"
            className={`diecut-sticker c-inline-sticker ${loopPop ? 'is-popped' : ''}`}
            onClick={handleLoopSticker}
            title="Easy Memory Sticker: Loop Guard"
          >
            <div className="c-sticker-pill is-mint">
              <span className="c-sticker-kicker">LOOP GUARD</span>
              <span className="c-sticker-main">while: n+1</span>
              <span className="c-sticker-sub">do-while: ≥1 run</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
});
