import React from 'react';

export type DiagramId =
  | 'compilation'
  | 'cpu-exec'
  | 'flowchart'
  | 'datatypes'
  | 'inc-dec'
  | 'bitwise'
  | 'decision'
  | 'loops'
  | 'array-mem'
  | 'matrix-2d'
  | 'bubble-sort'
  | 'string-null'
  | 'function-flow'
  | 'recursion'
  | 'pointer-mem'
  | 'call-ref'
  | 'struct-union'
  | 'jumps'
  | 'memory-dma'
  | 'file-io'
  | 'storage-classes'
  | 'recursion-stack'
  | 'recursion-tree'
  | 'hanoi-tree'
  | 'macros-flow'
  | 'enum-typedef'
  | 'cli-argv'
  | 'project-arch';

export const ConceptDiagram: React.FC<{ id: DiagramId; accent: string }> = React.memo(({ id, accent }) => {
  switch (id) {
    case 'compilation':
      return (
        <svg viewBox="0 0 340 62" className="rt-diagram-svg" aria-label="C Compilation Pipeline Diagram">
          {[
            { x: 4, label: 'sum.c', sub: 'Source', fill: '#ffffff', stroke: accent },
            { x: 90, label: 'Preproc #', sub: 'sum.i', fill: '#eaf0ff', stroke: accent },
            { x: 176, label: 'Compiler', sub: 'sum.obj', fill: '#ffffff', stroke: accent },
            { x: 262, label: 'Linker', sub: 'sum.exe', fill: accent, stroke: accent, dark: true },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={8} width={72} height={44} rx={8} fill={b.fill} stroke={b.stroke} strokeWidth={1.6} />
              <text x={b.x + 36} y={27} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill={b.dark ? '#fff' : '#1b1a17'}>
                {b.label}
              </text>
              <text x={b.x + 36} y={42} textAnchor="middle" fontSize="8.5" fontFamily="DM Sans, sans-serif" fill={b.dark ? '#e4ecff' : '#555'}>
                {b.sub}
              </text>
              {i < 3 && (
                <path d={`M ${b.x + 74} 30 L ${b.x + 86} 30 M ${b.x + 82} 26 L ${b.x + 87} 30 L ${b.x + 82} 34`} stroke={accent} strokeWidth={1.6} fill="none" strokeLinecap="round" />
              )}
            </g>
          ))}
        </svg>
      );

    case 'cpu-exec':
      return (
        <svg viewBox="0 0 340 64" className="rt-diagram-svg" aria-label="CPU Program Execution Diagram">
          {[
            { x: 4, w: 58, t: 'Hard Disk', s: 'Saved' },
            { x: 74, w: 52, t: 'RAM', s: 'Loaded' },
            { x: 138, w: 62, t: 'Mem Unit', s: 'IR Reg' },
            { x: 212, w: 60, t: 'Control', s: 'Decode' },
            { x: 284, w: 52, t: 'ALU', s: 'Execute' },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={10} width={b.w} height={44} rx={7} fill={i === 4 ? accent : '#fff'} stroke={accent} strokeWidth={1.5} />
              <text x={b.x + b.w / 2} y={29} textAnchor="middle" fontSize="9.2" fontWeight="700" fill={i === 4 ? '#fff' : '#1b1a17'}>{b.t}</text>
              <text x={b.x + b.w / 2} y={43} textAnchor="middle" fontSize="8" fill={i === 4 ? '#e6eeff' : '#555'}>{b.s}</text>
              {i < 4 && (
                <path d={`M ${b.x + b.w + 2} 32 L ${b.x + b.w + 10} 32`} stroke={accent} strokeWidth={1.6} markerEnd="none" />
              )}
            </g>
          ))}
        </svg>
      );

    case 'flowchart':
      return (
        <svg viewBox="0 0 340 66" className="rt-diagram-svg" aria-label="Flowchart Symbols Diagram">
          <rect x="6" y="16" width="66" height="28" rx="14" fill="#fff" stroke={accent} strokeWidth="1.6" />
          <text x="39" y="33" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1b1a17">Start/End</text>

          <polygon points="94,16 156,16 146,44 84,44" fill="#fff" stroke={accent} strokeWidth="1.6" />
          <text x="120" y="33" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1b1a17">Input/Out</text>

          <rect x="170" y="16" width="64" height="28" rx="3" fill="#fff" stroke={accent} strokeWidth="1.6" />
          <text x="202" y="33" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1b1a17">Process</text>

          <polygon points="286,8 330,30 286,52 242,30" fill="#fff" stroke="#cf4a52" strokeWidth="1.6" />
          <text x="286" y="33" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#cf4a52">Decision</text>
        </svg>
      );

    case 'datatypes':
      return (
        <svg viewBox="0 0 340 62" className="rt-diagram-svg" aria-label="Primary Data Types Memory Size Diagram">
          {[
            { x: 6, w: 46, t: 'char', b: '1 Byte', s: '%c', bg: '#e8f4fd' },
            { x: 60, w: 66, t: 'int', b: '2 Bytes', s: '%d', bg: '#eaf7ec' },
            { x: 134, w: 86, t: 'float', b: '4 Bytes', s: '%f', bg: '#fff5dc' },
            { x: 228, w: 106, t: 'double', b: '8 Bytes', s: '%lf', bg: '#f6e8fa' },
          ].map((d, i) => (
            <g key={i}>
              <rect x={d.x} y={8} width={d.w} height={46} rx={7} fill={d.bg} stroke={accent} strokeWidth={1.4} />
              <text x={d.x + d.w / 2} y={24} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#1b1a17">{d.t}</text>
              <text x={d.x + d.w / 2} y={37} textAnchor="middle" fontSize="8.5" fontWeight="600" fill={accent}>{d.b}</text>
              <text x={d.x + d.w / 2} y={49} textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill="#444">{d.s}</text>
            </g>
          ))}
        </svg>
      );

    case 'inc-dec':
      return (
        <svg viewBox="0 0 340 62" className="rt-diagram-svg" aria-label="Pre vs Post Increment Diagram">
          <rect x="6" y="6" width="156" height="50" rx="8" fill="#fff" stroke={accent} strokeWidth="1.5" />
          <text x="84" y="22" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={accent}>PRE: x = ++p (p=9)</text>
          <text x="84" y="36" textAnchor="middle" fontSize="8.5" fill="#222">1) p becomes 10 first</text>
          <text x="84" y="49" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1b1a17">2) x = 10, p = 10</text>

          <rect x="178" y="6" width="156" height="50" rx="8" fill="#fff" stroke="#33459e" strokeWidth="1.5" />
          <text x="256" y="22" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#33459e">POST: x = p++ (p=9)</text>
          <text x="256" y="36" textAnchor="middle" fontSize="8.5" fill="#222">1) x gets 9 first</text>
          <text x="256" y="49" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1b1a17">2) then p becomes 10</text>
        </svg>
      );

    case 'bitwise':
      return (
        <svg viewBox="0 0 340 68" className="rt-diagram-svg" aria-label="Bitwise Left Shift Diagram">
          <text x="8" y="16" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill={accent}>a = 4 (0000 0100)  →  a &lt;&lt; 2 = 16 (0001 0000)</text>
          {['0', '0', '0', '1', '0', '0', '0', '0'].map((bit, i) => (
            <g key={i} transform={`translate(${12 + i * 38}, 24)`}>
              <rect width="32" height="24" rx="4" fill={bit === '1' ? accent : '#fff'} stroke={accent} strokeWidth="1.2" />
              <text x="16" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill={bit === '1' ? '#fff' : '#222'}>{bit}</text>
              <text x="16" y="36" textAnchor="middle" fontSize="7.5" fill="#555">{Math.pow(2, 7 - i)}</text>
            </g>
          ))}
        </svg>
      );

    case 'decision':
      return (
        <svg viewBox="0 0 340 72" className="rt-diagram-svg" aria-label="if-else Branching Diagram">
          <polygon points="170,6 226,28 170,50 114,28" fill="#fff" stroke={accent} strokeWidth="1.6" />
          <text x="170" y="31" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1b1a17">Condition?</text>
          <path d="M 114 28 L 62 28 L 62 42" stroke="#1f7a5c" strokeWidth="1.6" fill="none" />
          <path d="M 226 28 L 278 28 L 278 42" stroke="#cf4a52" strokeWidth="1.6" fill="none" />
          <text x="84" y="23" fontSize="8" fontWeight="700" fill="#1f7a5c">TRUE</text>
          <text x="234" y="23" fontSize="8" fontWeight="700" fill="#cf4a52">FALSE</text>
          <rect x="14" y="42" width="96" height="24" rx="6" fill="#e4f7ef" stroke="#1f7a5c" strokeWidth="1.4" />
          <text x="62" y="57" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#14543e">if-block runs</text>
          <rect x="230" y="42" width="96" height="24" rx="6" fill="#fdeaea" stroke="#cf4a52" strokeWidth="1.4" />
          <text x="278" y="57" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#8f242a">else-block runs</text>
        </svg>
      );

    case 'loops':
      return (
        <svg viewBox="0 0 340 68" className="rt-diagram-svg" aria-label="Loop Cycle Diagram">
          <rect x="6" y="18" width="66" height="28" rx="6" fill="#fff" stroke={accent} strokeWidth="1.5" />
          <text x="39" y="35" textAnchor="middle" fontSize="9" fontWeight="700">1. Init</text>
          <path d="M 72 32 L 92 32" stroke={accent} strokeWidth="1.6" />
          <polygon points="134,10 176,32 134,54 92,32" fill="#fff" stroke={accent} strokeWidth="1.6" />
          <text x="134" y="35" textAnchor="middle" fontSize="8.5" fontWeight="700">2. Cond?</text>
          <path d="M 176 32 L 198 32" stroke="#1f7a5c" strokeWidth="1.6" />
          <rect x="198" y="18" width="64" height="28" rx="6" fill="#eaf7ee" stroke="#1f7a5c" strokeWidth="1.5" />
          <text x="230" y="35" textAnchor="middle" fontSize="9" fontWeight="700">3. Body</text>
          <path d="M 262 32 L 278 32" stroke={accent} strokeWidth="1.6" />
          <rect x="278" y="18" width="56" height="28" rx="6" fill="#fff" stroke={accent} strokeWidth="1.5" />
          <text x="306" y="35" textAnchor="middle" fontSize="8.5" fontWeight="700">4. i++</text>
          <path d="M 306 46 L 306 62 L 134 62 L 134 54" stroke={accent} strokeWidth="1.3" strokeDasharray="3 2" fill="none" />
        </svg>
      );

    case 'array-mem':
      return (
        <svg viewBox="0 0 340 68" className="rt-diagram-svg" aria-label="1D Array Contiguous Memory Diagram">
          {[
            { v: '70', i: 'a[0]', addr: '1000' },
            { v: '80', i: 'a[1]', addr: '1002' },
            { v: '90', i: 'a[2]', addr: '1004' },
            { v: '75', i: 'a[3]', addr: '1006' },
            { v: '85', i: 'a[4]', addr: '1008' },
          ].map((c, idx) => (
            <g key={idx} transform={`translate(${10 + idx * 64}, 10)`}>
              <rect width="60" height="30" rx="5" fill={idx === 0 ? accent : '#fff'} stroke={accent} strokeWidth="1.5" />
              <text x="30" y="19" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill={idx === 0 ? '#fff' : '#1b1a17'}>{c.v}</text>
              <text x="30" y="42" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#222">{c.i}</text>
              <text x="30" y="54" textAnchor="middle" fontSize="7.5" fill="#666">@{c.addr}</text>
            </g>
          ))}
        </svg>
      );

    case 'matrix-2d':
      return (
        <svg viewBox="0 0 340 68" className="rt-diagram-svg" aria-label="2D Matrix Row Column Diagram">
          <text x="12" y="14" fontSize="8.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill={accent}>int a[2][3] — 2 Rows × 3 Columns</text>
          {[0, 1].map((r) =>
            [0, 1, 2].map((c) => (
              <g key={`${r}-${c}`} transform={`translate(${24 + c * 98}, ${20 + r * 22})`}>
                <rect width="88" height="19" rx="4" fill={r === c ? '#eaf0ff' : '#fff'} stroke={accent} strokeWidth="1.2" />
                <text x="44" y="13" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#1b1a17">
                  a[{r}][{c}]
                </text>
              </g>
            ))
          )}
        </svg>
      );

    case 'bubble-sort':
      return (
        <svg viewBox="0 0 340 64" className="rt-diagram-svg" aria-label="Bubble Sort Adjacent Swap Diagram">
          {[
            { v: '8', x: 24, hi: true },
            { v: '3', x: 86, hi: true },
            { v: '5', x: 148, hi: false },
            { v: '1', x: 210, hi: false },
          ].map((n, i) => (
            <g key={i}>
              <rect x={n.x} y={10} width={44} height={30} rx={6} fill={n.hi ? accent : '#fff'} stroke={accent} strokeWidth={1.5} />
              <text x={n.x + 22} y={29} textAnchor="middle" fontSize="12" fontWeight="700" fill={n.hi ? '#fff' : '#1b1a17'}>{n.v}</text>
            </g>
          ))}
          <path d="M 46 42 Q 77 58 108 42" stroke="#cf4a52" strokeWidth="1.8" fill="none" />
          <text x="77" y="59" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#cf4a52">8 &gt; 3 → SWAP!</text>
          <text x="292" y="29" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1f7a5c">→ 1, 3, 5, 8</text>
        </svg>
      );

    case 'string-null':
      return (
        <svg viewBox="0 0 340 64" className="rt-diagram-svg" aria-label="C String Null Terminator Diagram">
          {['R', 'A', 'M', '\\0'].map((ch, idx) => (
            <g key={idx} transform={`translate(${26 + idx * 72}, 10)`}>
              <rect width="58" height="30" rx="6" fill={ch === '\\0' ? '#cf4a52' : '#fff'} stroke={ch === '\\0' ? '#cf4a52' : accent} strokeWidth="1.6" />
              <text x="29" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill={ch === '\\0' ? '#fff' : '#1b1a17'}>{ch}</text>
              <text x="29" y="44" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#333">
                {ch === '\\0' ? 'ASCII 0' : `ch[${idx}]`}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'function-flow':
      return (
        <svg viewBox="0 0 340 64" className="rt-diagram-svg" aria-label="Function Call and Return Flow">
          <rect x="8" y="12" width="116" height="40" rx="8" fill="#fff" stroke={accent} strokeWidth="1.5" />
          <text x="66" y="29" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1b1a17">main()</text>
          <text x="66" y="43" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill={accent}>sum = add(a, b);</text>

          <path d="M 126 24 L 210 24" stroke={accent} strokeWidth="1.6" />
          <text x="168" y="19" textAnchor="middle" fontSize="7.8" fontWeight="700" fill={accent}>Actual → Formal</text>
          <path d="M 210 42 L 126 42" stroke="#1f7a5c" strokeWidth="1.6" />
          <text x="168" y="54" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#1f7a5c">return x + y</text>

          <rect x="214" y="12" width="118" height="40" rx="8" fill={accent} stroke={accent} strokeWidth="1.5" />
          <text x="273" y="29" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">add(int x, int y)</text>
          <text x="273" y="43" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill="#e6eeff">return x + y;</text>
        </svg>
      );

    case 'recursion':
      return (
        <svg viewBox="0 0 340 62" className="rt-diagram-svg" aria-label="Recursion Call Stack Diagram">
          {['fact(4)', '4×fact(3)', '3×fact(2)', '2×fact(1)', '= 24'].map((t, i) => (
            <g key={i} transform={`translate(${4 + i * 67}, 14)`}>
              <rect width="58" height="32" rx="7" fill={i === 4 ? '#1f7a5c' : i === 3 ? accent : '#fff'} stroke={i === 4 ? '#1f7a5c' : accent} strokeWidth="1.5" />
              <text x="29" y="20" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill={i >= 3 ? '#fff' : '#1b1a17'}>{t}</text>
              {i < 4 && <text x="62" y="20" textAnchor="middle" fontSize="10" fontWeight="700" fill={accent}>→</text>}
            </g>
          ))}
        </svg>
      );

    case 'pointer-mem':
      return (
        <svg viewBox="0 0 340 68" className="rt-diagram-svg" aria-label="Pointer and Chain Pointer Memory Diagram">
          <rect x="8" y="12" width="90" height="44" rx="8" fill="#fff" stroke={accent} strokeWidth="1.6" />
          <text x="53" y="29" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">a = 5</text>
          <text x="53" y="45" textAnchor="middle" fontSize="8" fill="#555">Addr: 1000</text>

          <rect x="125" y="12" width="90" height="44" rx="8" fill="#eaf0ff" stroke={accent} strokeWidth="1.6" />
          <text x="170" y="29" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">p1 = 1000</text>
          <text x="170" y="45" textAnchor="middle" fontSize="8" fill={accent}>*p1 = 5 (@1004)</text>

          <rect x="242" y="12" width="90" height="44" rx="8" fill={accent} stroke={accent} strokeWidth="1.6" />
          <text x="287" y="29" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#fff">p3 = 1004</text>
          <text x="287" y="45" textAnchor="middle" fontSize="8" fill="#e6eeff">**p3 = 5</text>

          <path d="M 123 34 L 100 34" stroke="#cf4a52" strokeWidth="1.8" />
          <path d="M 240 34 L 217 34" stroke="#cf4a52" strokeWidth="1.8" />
        </svg>
      );

    case 'call-ref':
      return (
        <svg viewBox="0 0 340 64" className="rt-diagram-svg" aria-label="Call by Value vs Call by Reference">
          <rect x="6" y="8" width="156" height="48" rx="8" fill="#fff" stroke="#999" strokeWidth="1.4" />
          <text x="84" y="24" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#444">Call by Value</text>
          <text x="84" y="38" textAnchor="middle" fontSize="8.2" fill="#555">Copies data → Originals</text>
          <text x="84" y="50" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#cf4a52">DO NOT change!</text>

          <rect x="178" y="8" width="156" height="48" rx="8" fill="#eaf7ef" stroke="#1f7a5c" strokeWidth="1.6" />
          <text x="256" y="24" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#1f7a5c">Call by Reference</text>
          <text x="256" y="38" textAnchor="middle" fontSize="8.2" fill="#222">Passes &amp;a, &amp;b → *x, *y</text>
          <text x="256" y="50" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#1f7a5c">Modifies originals!</text>
        </svg>
      );

    case 'struct-union':
      return (
        <svg viewBox="0 0 340 66" className="rt-diagram-svg" aria-label="Struct vs Union Memory Layout">
          <text x="84" y="13" textAnchor="middle" fontSize="9" fontWeight="700" fill={accent}>STRUCT (Sum = 16 Bytes)</text>
          <rect x="10" y="18" width="36" height="36" rx="4" fill="#eaf0ff" stroke={accent} strokeWidth="1.3" />
          <text x="28" y="39" textAnchor="middle" fontSize="8" fontWeight="700">int 2B</text>
          <rect x="48" y="18" width="66" height="36" rx="4" fill="#fff5dc" stroke={accent} strokeWidth="1.3" />
          <text x="81" y="39" textAnchor="middle" fontSize="8" fontWeight="700">char[10] 10B</text>
          <rect x="116" y="18" width="46" height="36" rx="4" fill="#eaf7ef" stroke={accent} strokeWidth="1.3" />
          <text x="139" y="39" textAnchor="middle" fontSize="8" fontWeight="700">flt 4B</text>

          <text x="258" y="13" textAnchor="middle" fontSize="9" fontWeight="700" fill="#cf4a52">UNION (Max = 4 Bytes)</text>
          <rect x="196" y="18" width="124" height="36" rx="6" fill="#fdeaea" stroke="#cf4a52" strokeWidth="1.5" />
          <text x="258" y="34" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#8f242a">Shared 4B Block</text>
          <text x="258" y="47" textAnchor="middle" fontSize="7.8" fill="#555">a (2B) / b (4B) overlap</text>
        </svg>
      );

    case 'jumps':
      return (
        <svg viewBox="0 0 340 62" className="rt-diagram-svg" aria-label="Jumping Statements Flow">
          {[
            { t: 'goto', s: 'Jump to label:', c: '#3950c7' },
            { t: 'break', s: 'Exit loop NOW', c: '#cf4a52' },
            { t: 'continue', s: 'Skip to next', c: '#c98a1c' },
            { t: 'return', s: 'Exit function', c: '#1f7a5c' },
          ].map((j, i) => (
            <g key={i} transform={`translate(${6 + i * 83}, 10)`}>
              <rect width="78" height="42" rx="7" fill="#fff" stroke={j.c} strokeWidth="1.6" />
              <text x="39" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill={j.c}>{j.t};</text>
              <text x="39" y="39" textAnchor="middle" fontSize="7.6" fill="#333">{j.s}</text>
            </g>
          ))}
        </svg>
      );

    case 'memory-dma':
      return (
        <svg viewBox="0 0 340 68" className="rt-diagram-svg" aria-label="Static Stack vs Dynamic Heap Memory">
          <rect x="6" y="8" width="144" height="52" rx="8" fill="#eaf0ff" stroke={accent} strokeWidth="1.5" />
          <text x="78" y="23" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={accent}>STATIC (Stack)</text>
          <text x="78" y="37" textAnchor="middle" fontSize="8" fill="#222">Fixed at compile-time</text>
          <text x="78" y="50" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill="#444">int a[10]; (Auto free)</text>

          <rect x="164" y="8" width="170" height="52" rx="8" fill="#eaf7ef" stroke="#1f7a5c" strokeWidth="1.6" />
          <text x="249" y="23" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#1f7a5c">DYNAMIC (Heap)</text>
          <text x="249" y="37" textAnchor="middle" fontSize="8" fill="#222">Grows/shrinks at runtime!</text>
          <text x="249" y="50" textAnchor="middle" fontSize="7.8" fontFamily="IBM Plex Mono, monospace" fill="#14543e">malloc · calloc · realloc · free</text>
        </svg>
      );

    case 'file-io':
      return (
        <svg viewBox="0 0 340 64" className="rt-diagram-svg" aria-label="C File Handling Flow Diagram">
          <rect x="6" y="12" width="90" height="40" rx="8" fill="#fff" stroke={accent} strokeWidth="1.5" />
          <text x="51" y="29" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#1b1a17">C Program</text>
          <text x="51" y="42" textAnchor="middle" fontSize="7.8" fill="#555">RAM (Temporary)</text>

          <rect x="122" y="14" width="96" height="36" rx="7" fill={accent} stroke={accent} strokeWidth="1.5" />
          <text x="170" y="29" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#fff">FILE *fp</text>
          <text x="170" y="42" textAnchor="middle" fontSize="7.5" fill="#e6eeff">fopen / fclose</text>

          <rect x="244" y="12" width="90" height="40" rx="8" fill="#fff5dc" stroke="#b57b14" strokeWidth="1.5" />
          <text x="289" y="29" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#1b1a17">Disk File</text>
          <text x="289" y="42" textAnchor="middle" fontSize="7.8" fill="#85580a">notes.txt (Saved)</text>

          <path d="M 98 32 L 120 32 M 220 32 L 242 32" stroke={accent} strokeWidth="1.8" />
        </svg>
      );

    case 'storage-classes':
      return (
        <svg viewBox="0 0 340 64" className="rt-diagram-svg" aria-label="4 Storage Classes in C">
          {[
            { t: 'auto', s: 'Stack · Local', c: '#2f49b8' },
            { t: 'register', s: 'CPU · Fast', c: '#c9413e' },
            { t: 'static', s: 'Keeps Value', c: '#1f7a5c' },
            { t: 'extern', s: 'Global Share', c: '#6c3fb5' },
          ].map((k, i) => (
            <g key={i} transform={`translate(${6 + i * 83}, 10)`}>
              <rect width="78" height="44" rx="7" fill="#fff" stroke={k.c} strokeWidth="1.6" />
              <text x="39" y="26" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill={k.c}>{k.t}</text>
              <text x="39" y="40" textAnchor="middle" fontSize="7.5" fill="#333">{k.s}</text>
            </g>
          ))}
        </svg>
      );

    case 'recursion-stack':
      return (
        <svg viewBox="0 0 340 78" className="rt-diagram-svg" aria-label="Recursion Call Stack Push and Pop Diagram">
          <text x="86" y="12" textAnchor="middle" fontSize="8.2" fontWeight="700" fill={accent}>PUSH (Winding Down)</text>
          <text x="256" y="12" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#1f7a5c">POP (Returning Values)</text>
          {[
            { y: 17, l: 'fact(1) → Base = 1', r: 'returns 1', hi: true },
            { y: 37, l: 'fact(2) = 2 * fact(1)', r: '2 × 1 = 2', hi: false },
            { y: 57, l: 'fact(3) = 3 * fact(2)', r: '3 × 2 = 6', hi: false },
          ].map((f, i) => (
            <g key={i}>
              <rect x="8" y={f.y} width="154" height="17" rx="4" fill={f.hi ? accent : '#fff'} stroke={accent} strokeWidth="1.3" />
              <text x="85" y={f.y + 11.5} textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill={f.hi ? '#fff' : '#1b1a17'}>{f.l}</text>
              <path d={`M 164 ${f.y + 8.5} L 184 ${f.y + 8.5}`} stroke="#1f7a5c" strokeWidth="1.5" />
              <rect x="186" y={f.y} width="144" height="17" rx="4" fill="#eaf7ef" stroke="#1f7a5c" strokeWidth="1.3" />
              <text x="258" y={f.y + 11.5} textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#14543e">{f.r}</text>
            </g>
          ))}
        </svg>
      );

    case 'recursion-tree':
      return (
        <svg viewBox="0 0 340 80" className="rt-diagram-svg" aria-label="Fibonacci Recursion Tree Diagram">
          {/* Root fib(4) */}
          <rect x="142" y="4" width="56" height="18" rx="5" fill={accent} />
          <text x="170" y="16" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#fff">fib(4)=3</text>
          {/* Level 1 */}
          <line x1="156" y1="22" x2="96" y2="34" stroke={accent} strokeWidth="1.4" />
          <line x1="184" y1="22" x2="244" y2="34" stroke={accent} strokeWidth="1.4" />
          <rect x="64" y="34" width="60" height="17" rx="5" fill="#eaf0ff" stroke={accent} strokeWidth="1.3" />
          <text x="94" y="45.5" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="IBM Plex Mono, monospace">fib(3)=2</text>
          <rect x="216" y="34" width="60" height="17" rx="5" fill="#eaf0ff" stroke={accent} strokeWidth="1.3" />
          <text x="246" y="45.5" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="IBM Plex Mono, monospace">fib(2)=1</text>
          {/* Level 2 */}
          <line x1="80" y1="51" x2="48" y2="61" stroke={accent} strokeWidth="1.2" />
          <line x1="108" y1="51" x2="136" y2="61" stroke={accent} strokeWidth="1.2" />
          <line x1="232" y1="51" x2="208" y2="61" stroke={accent} strokeWidth="1.2" />
          <line x1="260" y1="51" x2="288" y2="61" stroke={accent} strokeWidth="1.2" />
          {[
            { x: 18, t: 'fib(2)=1' },
            { x: 108, t: 'fib(1)=1' },
            { x: 182, t: 'fib(1)=1' },
            { x: 262, t: 'fib(0)=0' },
          ].map((n, i) => (
            <g key={i}>
              <rect x={n.x} y={61} width="56" height="16" rx="4" fill="#fff" stroke="#1f7a5c" strokeWidth="1.2" />
              <text x={n.x + 28} y={72} textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#14543e">{n.t}</text>
            </g>
          ))}
        </svg>
      );

    case 'hanoi-tree':
      return (
        <svg viewBox="0 0 340 68" className="rt-diagram-svg" aria-label="Tower of Hanoi 3 Pegs Diagram">
          {[
            { x: 56, label: 'Source (A)', disks: true },
            { x: 170, label: 'Helper (B)', disks: false },
            { x: 284, label: 'Dest (C)', disks: false },
          ].map((peg, i) => (
            <g key={i}>
              <line x1={peg.x} y1={14} x2={peg.x} y2={48} stroke="#444" strokeWidth="3" strokeLinecap="round" />
              <line x1={peg.x - 36} y1={48} x2={peg.x + 36} y2={48} stroke="#222" strokeWidth="3" strokeLinecap="round" />
              {peg.disks && (
                <>
                  <rect x={peg.x - 28} y={40} width="56" height="7" rx="3" fill="#2f49b8" />
                  <rect x={peg.x - 20} y={32} width="40" height="7" rx="3" fill="#c9413e" />
                  <rect x={peg.x - 12} y={24} width="24" height="7" rx="3" fill="#1f7a5c" />
                </>
              )}
              <text x={peg.x} y={62} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1b1a17">{peg.label}</text>
            </g>
          ))}
          <path d="M 86 20 Q 170 4 254 20" stroke={accent} strokeWidth="1.6" fill="none" strokeDasharray="3 2" />
          <text x="170" y="13" textAnchor="middle" fontSize="7.8" fontWeight="700" fill={accent}>2ⁿ - 1 Moves</text>
        </svg>
      );

    case 'macros-flow':
      return (
        <svg viewBox="0 0 340 60" className="rt-diagram-svg" aria-label="Macro Text Replacement Diagram">
          <rect x="6" y="12" width="102" height="36" rx="7" fill="#fff" stroke={accent} strokeWidth="1.5" />
          <text x="57" y="28" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="IBM Plex Mono, monospace">#define PI 3.14</text>
          <text x="57" y="40" textAnchor="middle" fontSize="7.5" fill="#555">area = PI*r*r;</text>
          <path d="M 110 30 L 132 30" stroke={accent} strokeWidth="1.6" />
          <rect x="134" y="12" width="76" height="36" rx="7" fill={accent} />
          <text x="172" y="28" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">Preproc</text>
          <text x="172" y="40" textAnchor="middle" fontSize="7.4" fill="#e8eeff">Find &amp; Replace</text>
          <path d="M 212 30 L 234 30" stroke={accent} strokeWidth="1.6" />
          <rect x="236" y="12" width="98" height="36" rx="7" fill="#eaf7ef" stroke="#1f7a5c" strokeWidth="1.5" />
          <text x="285" y="28" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#14543e">3.14*r*r;</text>
          <text x="285" y="40" textAnchor="middle" fontSize="7.5" fill="#1f7a5c">Sent to Compiler</text>
        </svg>
      );

    case 'enum-typedef':
      return (
        <svg viewBox="0 0 340 60" className="rt-diagram-svg" aria-label="Enum and Typedef Diagram">
          <rect x="6" y="10" width="156" height="40" rx="7" fill="#fff" stroke={accent} strokeWidth="1.5" />
          <text x="84" y="26" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={accent}>enum Day</text>
          <text x="84" y="41" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace">MON=0 · TUE=1 · WED=2</text>
          <rect x="178" y="10" width="156" height="40" rx="7" fill="#eaf0ff" stroke={accent} strokeWidth="1.5" />
          <text x="256" y="26" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={accent}>typedef Alias</text>
          <text x="256" y="41" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace">unsigned long → ulong</text>
        </svg>
      );

    case 'cli-argv':
      return (
        <svg viewBox="0 0 340 62" className="rt-diagram-svg" aria-label="Command Line argc argv Diagram">
          <text x="10" y="14" fontSize="8.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill={accent}>Terminal: ./mygrep ERROR log.txt  (argc = 3)</text>
          {[
            { x: 10, k: 'argv[0]', v: '"./mygrep"' },
            { x: 120, k: 'argv[1]', v: '"ERROR"' },
            { x: 230, k: 'argv[2]', v: '"log.txt"' },
          ].map((a, i) => (
            <g key={i}>
              <rect x={a.x} y={22} width="100" height="32" rx="6" fill="#fff" stroke={accent} strokeWidth="1.4" />
              <text x={a.x + 50} y={35} textAnchor="middle" fontSize="8" fontWeight="700" fill={accent}>{a.k}</text>
              <text x={a.x + 50} y={48} textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#1b1a17">{a.v}</text>
            </g>
          ))}
        </svg>
      );

    case 'project-arch':
      return (
        <svg viewBox="0 0 340 60" className="rt-diagram-svg" aria-label="C Project 3-Layer Architecture">
          {[
            { x: 6, w: 96, t: '1. CLI Menu', s: 'switch / argc' },
            { x: 122, w: 96, t: '2. Core Logic', s: 'struct + DMA' },
            { x: 238, w: 96, t: '3. Disk Store', s: 'fwrite / CSV' },
          ].map((l, i) => (
            <g key={i}>
              <rect x={l.x} y={10} width={l.w} height={40} rx={7} fill={i === 1 ? accent : '#fff'} stroke={accent} strokeWidth="1.5" />
              <text x={l.x + l.w / 2} y={27} textAnchor="middle" fontSize="9" fontWeight="700" fill={i === 1 ? '#fff' : '#1b1a17'}>{l.t}</text>
              <text x={l.x + l.w / 2} y={41} textAnchor="middle" fontSize="7.8" fill={i === 1 ? '#e8eeff' : '#555'}>{l.s}</text>
              {i < 2 && <path d={`M ${l.x + l.w + 2} 30 L ${l.x + l.w + 18} 30`} stroke={accent} strokeWidth="1.6" />}
            </g>
          ))}
        </svg>
      );
  }
});
