import type { DiagramId } from '../components/ConceptDiagrams';
import { RETYPED_PAGES_1_TO_43, type RetypedPageData, type RetypedSection } from './retypedPages1to43';
import { RETYPED_PAGES_44_TO_85 } from './retypedPages44to85';
import { ADVANCED_AND_PROJECT_PAGES } from './retypedPagesAdvanced';

export type { RetypedPageData, RetypedSection } from './retypedPages1to43';

export interface FillerStickerData {
  kicker: string;
  main: string;
  sub: string;
  bg: string;
}

export interface BookNotePage {
  page: number; // 1..N (auto-numbered across expanded book, NO artificial page limit!)
  sourcePdfPage: number; // Original PDF slide 1..85
  chapterId: string;
  title: string;
  subtitle?: string;
  paperBg: string;
  accent: string;
  diagram?: DiagramId;
  realLife?: string;
  programExplain?: string;
  pageKeyPoint?: string;
  fillerSticker?: FillerStickerData;
  sections: RetypedSection[];
}

interface TopicEnrichment {
  diagram?: DiagramId;
  realLife: string;
  programExplain?: string;
  pageKeyPoint: string;
}

function getChapterIdForSourcePage(pdfPage: number): string {
  if (pdfPage <= 11) return 'basics';
  if (pdfPage <= 20) return 'operators';
  if (pdfPage <= 31) return 'control';
  if (pdfPage <= 43) return 'loops';
  if (pdfPage <= 56) return 'arrays';
  if (pdfPage <= 66) return 'strings';
  if (pdfPage <= 73) return 'functions';
  if (pdfPage <= 78) return 'pointers';
  return 'struct';
}

const DIAGRAM_BY_PDF_PAGE: Record<number, DiagramId> = {
  1: 'compilation',
  3: 'flowchart',
  6: 'cpu-exec',
  7: 'compilation',
  9: 'datatypes',
  12: 'inc-dec',
  13: 'inc-dec',
  17: 'bitwise',
  18: 'bitwise',
  21: 'decision',
  23: 'decision',
  26: 'decision',
  30: 'decision',
  32: 'loops',
  33: 'loops',
  34: 'loops',
  44: 'array-mem',
  45: 'array-mem',
  47: 'matrix-2d',
  52: 'matrix-2d',
  56: 'bubble-sort',
  57: 'string-null',
  60: 'string-null',
  67: 'function-flow',
  69: 'function-flow',
  72: 'recursion',
  73: 'recursion',
  74: 'pointer-mem',
  76: 'pointer-mem',
  77: 'call-ref',
  78: 'call-ref',
  79: 'struct-union',
  80: 'struct-union',
  83: 'jumps',
  84: 'jumps',
  85: 'jumps',
};

const ENRICHMENT_BY_CHAPTER: Record<string, TopicEnrichment> = {
  basics: {
    realLife:
      'Think of a C Compiler like a human translator converting your English recipe (.c) into machine instructions (.exe) so the computer kitchen (CPU) can cook it instantly.',
    pageKeyPoint: 'Every C program starts at main(), ends statements with ;, and compiles .c → .i → .obj → .exe.',
  },
  operators: {
    realLife:
      'Think of Pre-increment (++p) like filling your fuel tank BEFORE starting a road trip, and Post-increment (p++) like driving first and refilling AFTER you arrive.',
    pageKeyPoint: 'Always count all pre ++/-- first, evaluate the expression, then apply post ++/--.',
  },
  control: {
    realLife:
      'An if-else works like a traffic light (Green → Go, Red → Stop), while switch-case works like a vending machine where pressing button 1, 2, or 3 picks an exact snack.',
    pageKeyPoint: 'Use if-else for ranges/conditions and switch-case with break; for exact menu choices.',
  },
  loops: {
    realLife:
      'A while loop is like an ATM checking your PIN BEFORE giving cash; a do-while loop is like a restaurant waiter showing you the menu at least once before asking if you want more.',
    pageKeyPoint: 'Every loop needs 3 parts: Initialization, Condition, and Update (++/--).',
  },
  arrays: {
    realLife:
      'A 1D Array is like numbered lockers in a school hallway (Locker 0, 1, 2…); a 2D Matrix is like cinema seats organized by Row and Column.',
    pageKeyPoint: 'Arrays store identical data types in contiguous memory starting at index 0 up to size - 1.',
  },
  strings: {
    realLife:
      'A C String is like beads on a necklace with a stopper knot (\'\\0\' null character) at the very end so C knows exactly where the word finishes.',
    pageKeyPoint: 'Strings always end with \'\\0\' (ASCII 0). Subtract 32 for UPPERCASE, add 32 for lowercase.',
  },
  functions: {
    realLife:
      'A Function is like a coffee machine button — you press it whenever you need coffee instead of rebuilding the machine every morning. Recursion is like Russian nesting dolls!',
    pageKeyPoint: 'Functions need Declaration, Call (Actual params), and Definition (Formal params). Recursion needs a base case.',
  },
  pointers: {
    realLife:
      'A Pointer is like a sticky note holding your friend’s house address (&a). Visiting that address (*p) lets you directly see or renovate the inside of the house!',
    pageKeyPoint: '* reads the VALUE at an address; & gets the ADDRESS. Call by Reference swap(&a, &b) updates originals.',
  },
  struct: {
    realLife:
      'A Structure is like a Student ID card holding Name + Roll + Fee together in separate boxes; a Union is like one hotel room where only one guest can stay at a time.',
    pageKeyPoint: 'struct size = SUM of members; union size = MAX member. break exits a loop, continue skips 1 turn.',
  },
};

const SPECIFIC_REAL_LIFE: Record<number, string> = {
  3: 'A Flowchart is like a GPS route map — ovals mark Start/Destination, rectangles are actions, and diamonds are turns (Yes/No).',
  4: 'A Local variable is like a private notebook inside your classroom; a Global variable is like the school noticeboard everyone can read.',
  6: 'CPU Execution is like cooking: recipes live on the shelf (Hard Disk), open on the counter (RAM), are read by your brain (Control Unit), and cooked by your hands (ALU).',
  9: 'Data types are like storage boxes of different sizes: char (1B) is a small coin box, int (2B) a pencil box, float (4B) a lunchbox, double (8B) a suitcase.',
  11: 'Swapping without a 3rd variable is like exchanging money between two pockets using mental addition and subtraction instead of borrowing a third pocket.',
  15: 'The Modulo (%) operator is like sharing 7 chocolates equally among 3 friends — each gets 2 (7/3), and 1 leftover chocolate is the remainder (7%3 = 1)!',
  17: 'Bitwise operators act like individual light switches (1 = ON, 0 = OFF) inside a number’s binary representation.',
  22: 'Checking Even/Odd with a%2==0 is like pairing shoes — if 0 shoes remain unpaired, the count is Even!',
  29: 'The Leap Year rule keeps our calendar synced with Earth’s 365.25-day orbit around the Sun by adding Feb 29 every 4 years (except century years not divisible by 400).',
  39: 'Checking if a number is Prime is like checking if a group of students can be split into equal teams — if no divisor from 2..n-1 divides it evenly, it is Prime!',
  40: 'A Palindrome is like the word "MADAM" or number "121" — it reads identically left-to-right and right-to-left!',
  56: 'Bubble Sort is like lining up students by height by repeatedly comparing two neighbors and swapping them until the tallest reaches the end.',
  77: 'Call by Value is like sending a photocopy of your notes to a friend — any edits they make on the copy do NOT change your original notebook.',
  78: 'Call by Reference is like sharing a live Google Doc link (&a) — any edit your friend makes (*x) directly updates your original document!',
  83: 'goto is like a bookmark jump in a Choose-Your-Own-Adventure book ("Jump directly to Page 42!").',
  84: 'break; is like pulling the emergency exit handle — you leave the loop immediately without waiting for remaining turns.',
  85: 'continue; is like hitting "Skip Song" on your playlist — it skips the rest of the current song and plays the next one!',
};

const FILLER_STICKERS: FillerStickerData[] = [
  { kicker: 'EASY RULE', main: 'READ → TRACE', sub: 'DRY RUN ON PAPER', bg: '#2f49b8' },
  { kicker: 'EXAM GOLD', main: 'KEY SYNTAX', sub: 'DON’T FORGET ;', bg: '#c9413e' },
  { kicker: 'MEMORY HACK', main: 'REAL LIFE', sub: 'LINK TO DAILY USE', bg: '#1f7a5c' },
  { kicker: 'PRO TRICK', main: 'ZERO BUGS', sub: 'CHECK EDGE CASES', bg: '#b57b14' },
  { kicker: 'C MASTERY', main: 'PRACTICE!', sub: 'CODE IT YOURSELF', bg: '#6c3fb5' },
  { kicker: 'QUICK TIP', main: 'CLEAN LOGIC', sub: 'STEP BY STEP', bg: '#b83260' },
];

function buildProgramExplanation(page: RetypedPageData): string | undefined {
  const hasCode = page.sections.some((s) => Boolean(s.code));
  if (!hasCode) return undefined;

  if (page.page === 10) return 'Reads two integers via scanf("%d%d", &a, &b), stores their sum in c = a + b, and prints the result on screen.';
  if (page.page === 11) return 'First adds both numbers into a, then subtracts b to recover original a into b, then subtracts new b to get original b into a.';
  if (page.page === 22) return 'Uses modulo (% 2 == 0) for Even/Odd and checks ASCII range 65..90 to detect Uppercase letters A–Z.';
  if (page.page === 29) return 'Tests divisibility by 4 first; century years (divisible by 100) must also be divisible by 400 to be a Leap Year.';
  if (page.page === 31) return 'Matches the entered operator (+, -, *, /, %) against each case and executes only that block before break; exits switch.';
  if (page.page === 40) return 'Extracts the last digit with n % 10, shifts rev left (rev * 10 + rem), and shrinks n /= 10 until all digits are reversed.';
  if (page.page === 41) return 'Armstrong cubes each digit (r*r*r) and compares sum to original; Perfect sums all proper divisors (n % i == 0) below n.';
  if (page.page === 55) return 'Outer i-loop picks row of mat1, middle j-loop picks column of mat2, and inner k-loop accumulates dot-product mat1[i][k] * mat2[k][j].';
  if (page.page === 56) return 'Outer loop counts passes (n-1); inner loop compares neighbors a[j] & a[j+1] and swaps whenever left > right.';
  if (page.page === 73) return 'fact(f) multiplies f by fact(f-1) down to base case f == 1; fib(n) adds previous two terms down to n == 0 and n == 1.';
  if (page.page === 78) return 'Passes addresses &a and &b to int *x, *y; swapping *x and *y swaps the actual values stored in main().';

  return 'Trace the code line-by-line: declare variables → take input with scanf() → apply the core logic/loop → display output with printf().';
}

/**
 * Automatically expands all 85 PDF pages into a spacious, zero-crowding multi-page book
 * (NO artificial page limit!):
 * - Dense pages with both definitions/diagrams AND code programs split cleanly onto a continuation page
 *   so every single page has room for diagrams, detailed definitions, real-life examples, program explanations,
 *   simple key points, and bonus die-cut stickers whenever space is open!
 */
function buildExpandedBook(): BookNotePage[] {
  const rawAll = [...RETYPED_PAGES_1_TO_43, ...RETYPED_PAGES_44_TO_85];
  const result: BookNotePage[] = [];
  let pageCounter = 1;

  for (let i = 0; i < rawAll.length; i++) {
    const src = rawAll[i];
    const chapterId = getChapterIdForSourcePage(src.page);
    const chEnrich = ENRICHMENT_BY_CHAPTER[chapterId];
    const diagram = DIAGRAM_BY_PDF_PAGE[src.page];
    const realLife = SPECIFIC_REAL_LIFE[src.page] || chEnrich.realLife;
    const programExplain = buildProgramExplanation(src);
    const keyPoint = chEnrich.pageKeyPoint;

    // Estimate visual density of this source page
    const sectionWeight = src.sections.reduce((acc, s) => {
      let w = 1;
      if (s.bullets) w += s.bullets.length * 0.55;
      if (s.code) w += s.code.split('\n').length * 0.48;
      if (s.table) w += s.table.rows.length * 0.65;
      if (s.text) w += 1.2;
      return acc + w;
    }, 0);

    const hasDiagram = Boolean(diagram);
    const shouldSplit = (hasDiagram && sectionWeight > 4.2) || sectionWeight > 6.2;

    if (shouldSplit && src.sections.length >= 2) {
      // Page A: Detailed Definition + Visual Concept Diagram + First half of sections
      const splitAt = Math.max(1, Math.ceil(src.sections.length / 2));
      const firstHalf = src.sections.slice(0, splitAt);
      const secondHalf = src.sections.slice(splitAt);

      result.push({
        page: pageCounter++,
        sourcePdfPage: src.page,
        chapterId,
        title: src.title,
        subtitle: src.subtitle,
        paperBg: src.paperBg,
        accent: src.accent,
        diagram,
        sections: firstHalf,
        pageKeyPoint: keyPoint,
      });

      // Page B (Continuation Page): Remaining Code/Table + Program Explanation + Real-Life Example + Sticker!
      result.push({
        page: pageCounter++,
        sourcePdfPage: src.page,
        chapterId,
        title: `${src.title} (Cont.)`,
        subtitle: 'Program Explanation, Real-Life Example & Easy Revision',
        paperBg: src.paperBg,
        accent: src.accent,
        sections: secondHalf,
        programExplain,
        realLife,
        fillerSticker: FILLER_STICKERS[pageCounter % FILLER_STICKERS.length],
      });
    } else {
      // Single spacious page — include diagram OR real-life example + explanation + filler sticker if light!
      const isLightPage = sectionWeight < 3.4 && !hasDiagram;
      result.push({
        page: pageCounter++,
        sourcePdfPage: src.page,
        chapterId,
        title: src.title,
        subtitle: src.subtitle,
        paperBg: src.paperBg,
        accent: src.accent,
        diagram,
        sections: src.sections,
        programExplain,
        realLife: !hasDiagram || sectionWeight < 3.6 ? realLife : undefined,
        pageKeyPoint: keyPoint,
        fillerSticker: isLightPage ? FILLER_STICKERS[pageCounter % FILLER_STICKERS.length] : undefined,
      });
    }
  }

  // Append all new Static/Dynamic Memory, File Handling, Advanced C & 10 Internship Projects pages
  for (let i = 0; i < ADVANCED_AND_PROJECT_PAGES.length; i++) {
    const adv = ADVANCED_AND_PROJECT_PAGES[i];
    result.push({
      page: pageCounter++,
      sourcePdfPage: 85 + i + 1,
      chapterId: adv.chapterId,
      title: adv.title,
      subtitle: adv.subtitle,
      paperBg: adv.paperBg,
      accent: adv.accent,
      diagram: adv.diagram,
      sections: adv.sections,
      programExplain: adv.programExplain,
      realLife: adv.realLife,
      pageKeyPoint: adv.pageKeyPoint,
      fillerSticker:
        adv.sections.length <= 2 && !adv.diagram
          ? FILLER_STICKERS[pageCounter % FILLER_STICKERS.length]
          : undefined,
    });
  }

  return result;
}

export const ALL_RETYPED_PAGES: BookNotePage[] = buildExpandedBook();
export const TOTAL_BOOK_NOTE_PAGES = ALL_RETYPED_PAGES.length;

export function getRetypedPage(pageNum: number): BookNotePage {
  const idx = Math.max(0, Math.min(ALL_RETYPED_PAGES.length - 1, pageNum - 1));
  return ALL_RETYPED_PAGES[idx];
}
