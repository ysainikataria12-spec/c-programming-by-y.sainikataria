import { ALL_RETYPED_PAGES, TOTAL_BOOK_NOTE_PAGES } from './retypedNotes';

export interface ChapterDef {
  id: string;
  label: string;
  shortLabel: string;
  startPage: number; // 1-based expanded book page
  endPage: number;
  spread: number; // 1-based spread index
  accent: string;
  stickerText: string;
  stickerSub: string;
  keyNotes: Array<{ tag: string; text: string }>;
}

export const TOTAL_PDF_PAGES = TOTAL_BOOK_NOTE_PAGES;
// Spread 0 = Front Cover
// Spread 1..K = Interior note pages (2 per spread)
// Final leaf front = Finale Complete Index (if odd) or last page + Back Cover
export const TOTAL_SPREADS = Math.floor(TOTAL_BOOK_NOTE_PAGES / 2) + 2;

interface RawChapter {
  id: string;
  label: string;
  shortLabel: string;
  accent: string;
  stickerText: string;
  stickerSub: string;
  keyNotes: Array<{ tag: string; text: string }>;
}

const RAW_CHAPTERS: RawChapter[] = [
  {
    id: 'basics',
    label: 'C Fundamentals & Data Types',
    shortLabel: 'Basics',
    accent: '#2f49b8',
    stickerText: 'HELLO C!',
    stickerSub: '1972 · POP',
    keyNotes: [
      { tag: 'ORIGIN', text: 'C was developed by Dennis Ritchie at Bell Labs (USA) in 1972. It is a Procedure-Oriented (POP) language.' },
      { tag: 'PIPELINE', text: 'sum.c → Preprocessor (#) sum.i → Compiler sum.obj → Linker (+ Libs) → sum.exe.' },
      { tag: 'DATA TYPES', text: 'char 1B (%c) · int 2B (%d) · float 4B (%f) · double 8B (%lf) · string (%s).' },
      { tag: 'HEADERS', text: 'stdio.h → printf(), scanf() · conio.h → clrscr(), getch() · ; ends every statement.' },
      { tag: 'SWAP TRICK', text: 'Swap without 3rd variable: a = a + b; b = a - b; a = a - b;' },
    ],
  },
  {
    id: 'operators',
    label: 'Operators & Expressions',
    shortLabel: 'Operators',
    accent: '#c9413e',
    stickerText: '++p / p++',
    stickerSub: '6 OP TYPES',
    keyNotes: [
      { tag: '6 TYPES', text: 'Increment/Decrement, Arithmetic, Relational, Bitwise, Logical, and Conditional (Ternary).' },
      { tag: 'PRE vs POST', text: 'Count all pre ++/-- first, update variable, solve expression, then apply post ++/--.' },
      { tag: 'BITWISE', text: 'Converts int → binary: & (AND), | (OR), ^ (XOR), ~ (NOT), << (×2ⁿ), >> (÷2ⁿ).' },
      { tag: 'LOGICAL', text: 'Non-zero = 1 (True), Zero = 0 (False). && needs both true; || needs any one true.' },
      { tag: 'TERNARY', text: 'Syntax: (condition) ? True_Stmt : False_Stmt; e.g. (a > b) ? a : b;' },
    ],
  },
  {
    id: 'control',
    label: 'Decision Control & Switch',
    shortLabel: 'If / Switch',
    accent: '#1f7a5c',
    stickerText: 'SWITCH',
    stickerSub: 'BREAK · CASE',
    keyNotes: [
      { tag: '5 BRANCHES', text: 'Simple if, if-else, else-if ladder, nested if, and switch-case.' },
      { tag: 'EVEN / ODD', text: 'if (a % 2 == 0) → Even, else Odd.' },
      { tag: 'UPPERCASE', text: 'ASCII A–Z is 65 to 90: if (ch >= 65 && ch <= 90) → Uppercase.' },
      { tag: 'LEAP YEAR', text: 'Divisible by 4; if divisible by 100, must also be divisible by 400.' },
      { tag: 'SWITCH', text: 'Always end each case with break; to prevent fall-through into the next case.' },
    ],
  },
  {
    id: 'loops',
    label: 'Loops & Star Patterns',
    shortLabel: 'Loops',
    accent: '#b57b14',
    stickerText: 'LOOP ×N',
    stickerSub: 'FOR · WHILE',
    keyNotes: [
      { tag: '3 PARTS', text: 'Every loop needs Initialization, Condition, and Update (++/--).' },
      { tag: 'ENTRY vs EXIT', text: 'while = entry check (n+1 evaluations). do-while = exit check (runs at least once).' },
      { tag: 'REVERSE', text: 'rem = n % 10; rev = rev * 10 + rem; n /= 10; (Palindrome if n == rev).' },
      { tag: 'ARMSTRONG', text: 'Sum of cubes of digits equals original number (153 = 1³ + 5³ + 3³).' },
      { tag: 'PERFECT NO', text: 'Sum of proper divisors equals number (6 = 1 + 2 + 3).' },
    ],
  },
  {
    id: 'arrays',
    label: 'Arrays, Matrices & Sorting',
    shortLabel: 'Arrays',
    accent: '#6c3fb5',
    stickerText: 'a[0..n-1]',
    stickerSub: 'CONTIGUOUS',
    keyNotes: [
      { tag: 'BASE ADDR', text: 'Arrays store similar types in contiguous memory. Address of index 0 is Base Address.' },
      { tag: 'INDEX RULE', text: 'Index always starts at 0 and ends at (size - 1).' },
      { tag: '2D MATRIX', text: 'Syntax: datatype a[row][col]; Matrix multiplication requires col1 == row2 (n == p).' },
      { tag: 'TRANSPOSE', text: 'Swap rows and columns by printing a[j][i] instead of a[i][j].' },
      { tag: 'BUBBLE SORT', text: 'Compare adjacent pairs: if (a[j] > a[j+1]) swap(a[j], a[j+1]);' },
    ],
  },
  {
    id: 'strings',
    label: 'Strings & <string.h>',
    shortLabel: 'Strings',
    accent: '#b83260',
    stickerText: "'\\0' END",
    stickerSub: 'ASCII = 0',
    keyNotes: [
      { tag: 'NULL CHAR', text: 'Every C string ends automatically with null character \'\\0\' (ASCII value 0).' },
      { tag: 'I/O DIFF', text: 'scanf("%s") stops at space · getchar() reads 1 char · gets() reads full line.' },
      { tag: 'FUNCTIONS', text: 'strlen(), strcpy(), strcat(), strcmp() (0 if equal), strrev(), strdup(), strupr(), strlwr().' },
      { tag: 'CASE TRICK', text: 'Lower → Upper: subtract 32 (a - 32 = A). Upper → Lower: add 32 (A + 32 = a).' },
    ],
  },
  {
    id: 'functions',
    label: 'Functions & Recursion',
    shortLabel: 'Functions',
    accent: '#1d5fa3',
    stickerText: 'fact(n-1)',
    stickerSub: 'RECURSION',
    keyNotes: [
      { tag: '3 PARTS', text: 'Declaration (above main), Call (inside main, Actual params), Definition (Formal params).' },
      { tag: '4 TYPES', text: 'With/Without Return Type × With/Without Arguments.' },
      { tag: 'RECURSION', text: 'A function calling itself inside its own body — always needs a base case!' },
      { tag: 'EXAMPLES', text: 'Factorial: n * fact(n-1) · Fibonacci: fib(n-1) + fib(n-2).' },
    ],
  },
  {
    id: 'pointers',
    label: 'Pointers & Memory',
    shortLabel: 'Pointers',
    accent: '#3044b5',
    stickerText: '*VAL &ADDR',
    stickerSub: 'MEMORY',
    keyNotes: [
      { tag: 'SYMBOLS', text: '* = value at address (dereference) · & = address of variable. Pointer size = 2B (16-bit).' },
      { tag: 'ARITHMETIC', text: 'p++ jumps by sizeof(type) (e.g. 1000 → 1002 for int). p1+p2 and p1*p2 are invalid.' },
      { tag: 'COMMENT TRAP', text: 'Never write *p1/*p2 because /* starts a comment! Write (*p1)/(*p2).' },
      { tag: 'CALL BY REF', text: 'Call by Value copies data; Call by Reference swap(&a, &b) modifies original variables.' },
    ],
  },
  {
    id: 'struct',
    label: 'Struct, Union & Jumps',
    shortLabel: 'Struct/Jump',
    accent: '#a85a19',
    stickerText: 'STRUCT/JMP',
    stickerSub: 'BREAK · GOTO',
    keyNotes: [
      { tag: 'STRUCT', text: 'Heterogeneous user-defined type. Size = SUM of all members. Access with dot (.).' },
      { tag: 'UNION', text: 'Shares memory among members. Size = MAX member size. Only 1 member valid at a time.' },
      { tag: 'GOTO', text: 'goto label; transfers control unconditionally to label: inside the function.' },
      { tag: 'BREAK / CONT', text: 'break; exits loop/switch immediately · continue; skips to next iteration · return exits function.' },
    ],
  },
  {
    id: 'recursion',
    label: 'Recursion Mastery (12 Programs)',
    shortLabel: 'Recursion',
    accent: '#1a56a8',
    stickerText: 'STACK/TREE',
    stickerSub: '12 PROGRAMS',
    keyNotes: [
      { tag: '2 PARTS', text: 'Every recursive function needs (1) Base Case to stop and (2) Recursive Step shrinking the problem.' },
      { tag: 'CALL STACK', text: 'Each call pushes a Stack Frame onto RAM; once Base Case hits, frames pop & return values!' },
      { tag: 'TREE', text: 'Binary recursion like fib(n-1)+fib(n-2) forms a branching Recursion Tree.' },
      { tag: 'HANOI & BIN', text: 'Binary Search runs in O(log n); Tower of Hanoi takes exactly (2ⁿ - 1) moves.' },
    ],
  },
  {
    id: 'memory',
    label: 'Static & Dynamic Memory (DMA)',
    shortLabel: 'Memory/DMA',
    accent: '#147560',
    stickerText: 'MALLOC/FREE',
    stickerSub: 'STACK vs HEAP',
    keyNotes: [
      { tag: 'STATIC vs DMA', text: 'Static memory is fixed at compile-time (Stack). Dynamic memory grows/shrinks at runtime (Heap).' },
      { tag: 'MALLOC / CALLOC', text: 'malloc(bytes) leaves garbage values; calloc(n, size) initializes all bytes to 0.' },
      { tag: 'REALLOC', text: 'realloc(ptr, newSize) resizes an existing Heap block while preserving existing values.' },
      { tag: 'NO LEAKS', text: 'Always call free(ptr); and set ptr = NULL; to avoid memory leaks & dangling pointers!' },
    ],
  },
  {
    id: 'files',
    label: 'File Handling (<stdio.h>)',
    shortLabel: 'Files',
    accent: '#b85a14',
    stickerText: 'FILE *fp',
    stickerSub: 'FOPEN · FCLOSE',
    keyNotes: [
      { tag: '4 STEPS', text: 'Declare FILE *fp → fopen(name, mode) → Read/Write → fclose(fp).' },
      { tag: 'MODES', text: '"r" read · "w" overwrite/create · "a" append · "rb"/"wb" fast binary files.' },
      { tag: 'TEXT vs BIN', text: 'fprintf/fscanf/fgetc for text files; fwrite/fread for fast binary struct storage.' },
      { tag: 'EOF & SEEK', text: 'Check != EOF while reading; use fseek(), ftell(), rewind() to move file cursor.' },
    ],
  },
  {
    id: 'advanced',
    label: 'Storage, Macros, Enum & CLI',
    shortLabel: 'Advanced C',
    accent: '#5438b8',
    stickerText: 'STATIC/#DEF',
    stickerSub: 'PRO C TOOLS',
    keyNotes: [
      { tag: 'STORAGE', text: 'auto (local), register (fast CPU), static (keeps value across calls), extern (shared global).' },
      { tag: 'MACROS', text: '#define replaces text before compilation. Always wrap params in ((x)*(x))!' },
      { tag: 'ENUM & TYPEDEF', text: 'enum names integer constants; typedef gives clean aliases; const prevents modification.' },
      { tag: 'CLI & CAST', text: 'main(int argc, char *argv[]) reads terminal args; (float)a/b prevents integer truncation.' },
    ],
  },
  {
    id: 'projects',
    label: '10 Cool C Internship Projects',
    shortLabel: '10 Projects',
    accent: '#b55d12',
    stickerText: '10 PROJECTS',
    stickerSub: 'INTERNSHIP',
    keyNotes: [
      { tag: 'BUILD 2–3', text: 'Pick 1 Beginner-Mid (Library/Expense) + 1 Systems project (Mini Shell or Key-Value DB).' },
      { tag: 'GITHUB READY', text: 'Add a clean README, architecture diagram, sample output, and test with zero memory leaks!' },
      { tag: 'SKILLS PROVED', text: 'Shows recruiters mastery of Pointers, DMA (malloc/free), File I/O, Structs & Bitwise.' },
    ],
  },
];

// Dynamically compute startPage, endPage, and spread for every chapter from the expanded pages!
export const CHAPTERS: ChapterDef[] = RAW_CHAPTERS.map((raw) => {
  const matching = ALL_RETYPED_PAGES.filter((p) => p.chapterId === raw.id);
  const startPage = matching.length > 0 ? matching[0].page : 1;
  const endPage = matching.length > 0 ? matching[matching.length - 1].page : startPage;
  const spread = Math.ceil(startPage / 2);
  return {
    ...raw,
    startPage,
    endPage,
    spread,
  };
});

export function getChapterForPage(pageNum: number): ChapterDef {
  for (let i = 0; i < CHAPTERS.length; i++) {
    if (pageNum >= CHAPTERS[i].startPage && pageNum <= CHAPTERS[i].endPage) {
      return CHAPTERS[i];
    }
  }
  return CHAPTERS[CHAPTERS.length - 1];
}
