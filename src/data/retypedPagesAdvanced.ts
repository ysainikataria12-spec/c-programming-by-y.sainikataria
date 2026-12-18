import type { DiagramId } from '../components/ConceptDiagrams';
import type { RetypedSection } from './retypedPages1to43';

export interface AdvancedPageDef {
  chapterId: 'recursion' | 'memory' | 'files' | 'advanced' | 'projects';
  title: string;
  subtitle: string;
  paperBg: string;
  accent: string;
  diagram?: DiagramId;
  realLife?: string;
  programExplain?: string;
  pageKeyPoint?: string;
  sections: RetypedSection[];
}

export const ADVANCED_AND_PROJECT_PAGES: AdvancedPageDef[] = [
  /* ==========================================================================
   * CHAPTER: RECURSION MASTERY — SIMPLE TO ADVANCED (12 PROGRAMS + STACK + TREE)
   * ======================================================================== */
  {
    chapterId: 'recursion',
    title: 'Recursion: Simple Definition & Call Stack',
    subtitle: 'How Stack Frames Push (Wind) & Pop (Unwind)',
    paperBg: '#e8f3fc',
    accent: '#1a56a8',
    diagram: 'recursion-stack',
    realLife:
      'Recursion is like opening Russian Nesting Dolls — you open one smaller doll inside another until you reach the tiniest solid doll (Base Case), then close them back up in reverse order!',
    pageKeyPoint: 'Every recursive function MUST have (1) Base Case to stop and (2) Recursive Case moving closer to base.',
    sections: [
      {
        heading: 'Simple Language Definition',
        bullets: [
          'Recursion is when a function calls itself to solve a smaller version of the exact same problem.',
          'Each call creates a new Stack Frame in RAM storing its own local variables & return address.',
          'Without a Base Case, calls repeat forever and cause a Stack Overflow crash!',
        ],
      },
      {
        heading: 'Program 01 & 02: Print 1..N & Sum of N',
        code: `// 1. Print 1 to N (Head Recursion):\nvoid print1ToN(int n) {\n  if (n == 0) return;       // Base Case\n  print1ToN(n - 1);         // Recursive Call\n  printf("%d ", n);         // Prints while unwinding!\n}\n\n// 2. Sum of First N Numbers:\nint sumN(int n) {\n  if (n == 0) return 0;\n  return n + sumN(n - 1);\n}`,
      },
    ],
  },
  {
    chapterId: 'recursion',
    title: 'Recursion Tree: Factorial & Fibonacci',
    subtitle: 'Programs 03 & 04 — Linear vs Branching Trees',
    paperBg: '#eef6fd',
    accent: '#1a56a8',
    diagram: 'recursion-tree',
    programExplain:
      'Factorial makes 1 call per step (linear chain). Fibonacci makes 2 calls per step (fib(n-1) + fib(n-2)), forming a binary Recursion Tree!',
    sections: [
      {
        heading: 'Program 03: Factorial (n!)',
        code: `int fact(int n) {\n  if (n <= 1) return 1;     // Base Case\n  return n * fact(n - 1);   // 4 * 3 * 2 * 1 = 24\n}`,
      },
      {
        heading: 'Program 04: Fibonacci Series (0, 1, 1, 2, 3, 5...)',
        code: `int fib(int n) {\n  if (n <= 1) return n;     // fib(0)=0, fib(1)=1\n  return fib(n - 1) + fib(n - 2);\n}`,
      },
    ],
  },
  {
    chapterId: 'recursion',
    title: 'Recursion: Fast Power & Digit Operations',
    subtitle: 'Programs 05 & 06 — O(log b) Power & Sum of Digits',
    paperBg: '#e8f3fc',
    accent: '#1a56a8',
    diagram: 'recursion',
    programExplain:
      'Fast power cuts the exponent in half each call (a^8 = (a^4)^2), taking only ~3 steps instead of 8! Sum of digits peels off the last digit (n % 10) each call.',
    sections: [
      {
        heading: 'Program 05: Fast Power a^b (O(log b))',
        code: `int fastPow(int a, int b) {\n  if (b == 0) return 1;\n  int half = fastPow(a, b / 2);\n  if (b % 2 == 0) return half * half;\n  return a * half * half;\n}`,
      },
      {
        heading: 'Program 06: Sum of Digits (1234 → 10)',
        code: `int sumDigits(int n) {\n  if (n == 0) return 0;\n  return (n % 10) + sumDigits(n / 10);\n}`,
      },
    ],
  },
  {
    chapterId: 'recursion',
    title: 'Recursion: Reverse & Palindrome Check',
    subtitle: 'Programs 07 & 08 — Numbers & Strings',
    paperBg: '#eef6fd',
    accent: '#1a56a8',
    realLife:
      'Checking a Palindrome recursively is like comparing the first and last letters of "MADAM", then shrinking inward to "ADA", then "D"!',
    sections: [
      {
        heading: 'Program 07: Reverse a Number Recursively',
        code: `int revNum(int n, int rev) {\n  if (n == 0) return rev;\n  return revNum(n / 10, rev * 10 + (n % 10));\n}\n// Call: revNum(1234, 0) → 4321`,
      },
      {
        heading: 'Program 08: Palindrome String Check',
        code: `int isPal(char s[], int l, int r) {\n  if (l >= r) return 1;          // All matched!\n  if (s[l] != s[r]) return 0;    // Mismatch!\n  return isPal(s, l + 1, r - 1);\n}`,
      },
    ],
  },
  {
    chapterId: 'recursion',
    title: 'Recursion: Euclid GCD & Decimal to Binary',
    subtitle: 'Programs 09 & 10 — Classic Interview Favorites',
    paperBg: '#e8f3fc',
    accent: '#1a56a8',
    programExplain:
      'Euclid’s GCD replaces (a, b) with (b, a % b) until b == 0. Decimal-to-Binary prints remainders while unwinding the stack so bits appear in the exact right order!',
    sections: [
      {
        heading: 'Program 09: GCD / HCF (Euclid’s Algorithm)',
        code: `int gcd(int a, int b) {\n  if (b == 0) return a;\n  return gcd(b, a % b);\n}\n// gcd(48, 18) → gcd(18, 12) → gcd(12, 6) → 6`,
      },
      {
        heading: 'Program 10: Decimal to Binary Conversion',
        code: `void decToBin(int n) {\n  if (n == 0) return;\n  decToBin(n / 2);\n  printf("%d", n % 2); // 13 → 1101\n}`,
      },
    ],
  },
  {
    chapterId: 'recursion',
    title: 'Advanced Recursion: Binary Search & Tower of Hanoi',
    subtitle: 'Programs 11 & 12 — Divide & Conquer Mastery',
    paperBg: '#eef6fd',
    accent: '#1a56a8',
    diagram: 'hanoi-tree',
    pageKeyPoint: 'Tower of Hanoi moves n disks in exactly (2ⁿ - 1) steps: move n-1 to Helper, move largest to Dest, move n-1 to Dest!',
    sections: [
      {
        heading: 'Program 11: Recursive Binary Search (O(log n))',
        code: `int binSearch(int a[], int l, int r, int key) {\n  if (l > r) return -1;\n  int mid = l + (r - l) / 2;\n  if (a[mid] == key) return mid;\n  if (key < a[mid]) return binSearch(a, l, mid - 1, key);\n  return binSearch(a, mid + 1, r, key);\n}`,
      },
      {
        heading: 'Program 12: Tower of Hanoi (A → C using B)',
        code: `void hanoi(int n, char src, char help, char dst) {\n  if (n == 0) return;\n  hanoi(n - 1, src, dst, help);\n  printf("Move disk %d: %c → %c\\n", n, src, dst);\n  hanoi(n - 1, help, src, dst);\n}`,
      },
    ],
  },

  /* ==========================================================================
   * CHAPTER: STATIC & DYNAMIC MEMORY ALLOCATION (<stdlib.h>)
   * ======================================================================== */
  {
    chapterId: 'memory',
    title: 'Static vs Dynamic Memory Allocation',
    subtitle: 'Simple Definition: Stack vs Heap Memory',
    paperBg: '#e4f5f0',
    accent: '#147560',
    diagram: 'memory-dma',
    realLife:
      'Static memory is like booking a fixed 4-seat table before knowing how many friends will come. Dynamic memory is like adding or removing chairs at the table while friends arrive!',
    pageKeyPoint: 'Static = fixed compile-time Stack memory. Dynamic = flexible runtime Heap memory via <stdlib.h>.',
    sections: [
      {
        heading: 'Simple Language Definition',
        bullets: [
          'Static Memory Allocation: Memory size is fixed BEFORE the program runs (compile time), stored on the Stack (e.g., int a[50];). You cannot grow or shrink it later.',
          'Dynamic Memory Allocation (DMA): Memory is requested WHILE the program is running (runtime) from the Heap using <stdlib.h> functions — zero wasted space!',
        ],
      },
      {
        table: {
          headers: ['Feature', 'Static (Stack)', 'Dynamic (Heap)'],
          rows: [
            ['When allocated?', 'Compile time', 'Runtime (while running)'],
            ['Can resize?', 'No (fixed size)', 'Yes — using realloc()'],
            ['Who frees it?', 'Automatic', 'Programmer via free()'],
          ],
        },
      },
    ],
  },
  {
    chapterId: 'memory',
    title: 'DMA Functions: malloc() & calloc()',
    subtitle: 'Examples 1 & 2 — Requesting Heap Memory',
    paperBg: '#eef8f4',
    accent: '#147560',
    diagram: 'memory-dma',
    programExplain:
      'malloc() allocates a single raw block (contains garbage values). calloc() allocates n blocks and automatically sets every byte to 0!',
    pageKeyPoint: 'Always check if (ptr == NULL) after malloc/calloc and free(ptr) when done.',
    sections: [
      {
        heading: 'Example 1: malloc() — Dynamic Integer Array',
        code: `#include <stdio.h>\n#include <stdlib.h>\nint main() {\n  int n = 5;\n  int *p = (int*)malloc(n * sizeof(int));\n  if (p == NULL) return 1;\n  for (int i = 0; i < n; i++) p[i] = (i + 1) * 10;\n  for (int i = 0; i < n; i++) printf("%d ", p[i]);\n  free(p); p = NULL;\n}`,
      },
      {
        heading: 'Example 2: calloc() — Zero-Initialized Array',
        code: `int *arr = (int*)calloc(4, sizeof(int));\n// Automatically initialized to: 0, 0, 0, 0\nprintf("%d %d", arr[0], arr[3]);\nfree(arr); arr = NULL;`,
      },
    ],
  },
  {
    chapterId: 'memory',
    title: 'DMA: realloc(), free() & Structs',
    subtitle: 'Examples 3, 4 & 5 — Resizing & Avoiding Leaks',
    paperBg: '#e4f5f0',
    accent: '#147560',
    realLife:
      'Forgetting free() is like renting hotel rooms and never checking out — eventually the whole hotel (RAM) runs out of rooms (Memory Leak)!',
    programExplain:
      'realloc() expands existing memory without losing old values. Setting p = NULL after free(p) prevents dangerous Dangling Pointers.',
    sections: [
      {
        heading: 'Example 3: realloc() — Grow Array from 2 to 5',
        code: `int *p = (int*)malloc(2 * sizeof(int));\np[0] = 10; p[1] = 20;\np = (int*)realloc(p, 5 * sizeof(int));\np[2] = 30; p[3] = 40; p[4] = 50;\nfree(p); p = NULL;`,
      },
      {
        heading: 'Example 4: Dynamic Structure with malloc()',
        code: `struct Student { int id; char name[20]; };\nstruct Student *s = (struct Student*)malloc(sizeof(struct Student));\ns->id = 101; // Arrow (->) accesses pointer struct!\nfree(s); s = NULL;`,
      },
      {
        heading: 'Example 5: Preventing Memory Leak & Dangling Pointer',
        code: `int *x = (int*)malloc(sizeof(int));\n*x = 99;\nfree(x);   // 1. Return memory to Heap\nx = NULL;  // 2. Clear pointer so it cannot dangle!`,
      },
    ],
  },

  /* ==========================================================================
   * CHAPTER: FILE HANDLING IN C (<stdio.h> FILE *)
   * ======================================================================== */
  {
    chapterId: 'files',
    title: 'File Handling in C — Simple Definition',
    subtitle: 'Saving Data Permanently on Hard Disk',
    paperBg: '#fdf2e3',
    accent: '#b85a14',
    diagram: 'file-io',
    realLife:
      'RAM is like a classroom whiteboard (erased when power turns off). File Handling is like writing your notes into a permanent notebook on Hard Disk so they stay saved forever!',
    pageKeyPoint: 'Every file operation follows 4 steps: Declare FILE *fp → fopen() → Read/Write → fclose().',
    sections: [
      {
        heading: 'Why Do We Need File Handling?',
        text: 'Normally, variables in RAM disappear the moment your C program closes. File Handling lets C programs create, write, read, append, and search permanent files (.txt, .csv, .dat) on disk.',
      },
      {
        heading: 'Essential File Opening Modes',
        table: {
          headers: ['Mode', 'Meaning', 'If File Missing?'],
          rows: [
            ['"r"', 'Read text file', 'Returns NULL'],
            ['"w"', 'Write (overwrites old)', 'Creates new file'],
            ['"a"', 'Append at end', 'Creates new file'],
            ['"rb"/"wb"', 'Binary read / write', 'Fast for structs'],
          ],
        },
      },
    ],
  },
  {
    chapterId: 'files',
    title: 'File Handling: Write & Read Text Files',
    subtitle: 'Examples 1 & 2 — fprintf(), fgetc() & EOF',
    paperBg: '#f9ebd8',
    accent: '#b85a14',
    diagram: 'file-io',
    programExplain:
      'fopen("notes.txt", "w") opens/creates the file; fprintf writes formatted text; fgetc reads one character at a time until EOF (End Of File).',
    sections: [
      {
        heading: 'Example 1: Create & Write to a Text File',
        code: `#include <stdio.h>\nint main() {\n  FILE *fp = fopen("notes.txt", "w");\n  if (fp == NULL) return 1;\n  fprintf(fp, "Hello Yogendra!\\nC File Handling.\\n");\n  fclose(fp);\n  return 0;\n}`,
      },
      {
        heading: 'Example 2: Read File Character by Character',
        code: `FILE *fp = fopen("notes.txt", "r");\nint ch;\nwhile ((ch = fgetc(fp)) != EOF) {\n  putchar(ch);\n}\nfclose(fp);`,
      },
    ],
  },
  {
    chapterId: 'files',
    title: 'File Handling: Append, Copy & Binary',
    subtitle: 'Examples 3, 4 & 5 — Real-World File Tasks',
    paperBg: '#fdf2e3',
    accent: '#b85a14',
    programExplain:
      'Append ("a") adds new records without deleting old data. fwrite/fread save whole C structs directly in binary format (super fast for databases!).',
    pageKeyPoint: 'Use fseek(fp, offset, SEEK_SET) to jump anywhere inside a file and ftell(fp) to check position.',
    sections: [
      {
        heading: 'Example 3: Append a New Log Entry',
        code: `FILE *fp = fopen("log.txt", "a");\nfprintf(fp, "User logged in\\n");\nfclose(fp);`,
      },
      {
        heading: 'Example 4: Copy One File to Another',
        code: `FILE *src = fopen("a.txt", "r"), *dst = fopen("b.txt", "w");\nint c;\nwhile ((c = fgetc(src)) != EOF) fputc(c, dst);\nfclose(src); fclose(dst);`,
      },
      {
        heading: 'Example 5: Save & Load Struct in Binary File',
        code: `struct Emp { int id; float sal; } e1 = {1, 50000}, e2;\nFILE *f = fopen("emp.dat", "wb");\nfwrite(&e1, sizeof(e1), 1, f); fclose(f);\nf = fopen("emp.dat", "rb");\nfread(&e2, sizeof(e2), 1, f); fclose(f);`,
      },
    ],
  },

  /* ==========================================================================
   * CHAPTER: ALL REMAINING ADVANCED C TOPICS (WITH DIAGRAMS ON EVERY PAGE!)
   * ======================================================================== */
  {
    chapterId: 'advanced',
    title: 'Storage Classes: auto, register, static, extern',
    subtitle: 'Where Variables Live & How Long They Survive',
    paperBg: '#ebe8fa',
    accent: '#5438b8',
    diagram: 'storage-classes',
    realLife:
      'Think of static like a bank counter that remembers total visitors all day even after each customer leaves, whereas auto resets every time a function runs!',
    programExplain:
      'In count(), static int c = 0 initializes only ONCE and keeps incrementing (1, 2, 3) across multiple function calls.',
    sections: [
      {
        heading: '4 Storage Classes Comparison',
        table: {
          headers: ['Class', 'Storage', 'Default', 'Lifetime'],
          rows: [
            ['auto', 'Stack RAM', 'Garbage', 'Inside block'],
            ['register', 'CPU Reg', 'Garbage', 'Inside block (fast)'],
            ['static', 'Data Seg', '0', 'Whole program!'],
            ['extern', 'Data Seg', '0', 'Shared across files'],
          ],
        },
      },
      {
        heading: '4 Quick Code Examples',
        code: `void count() { static int c = 0; printf("%d ", ++c); }\n// Calling count() 3 times prints: 1 2 3\nregister int i;   // fast loop counter\nextern int gVar;  // global from another file`,
      },
    ],
  },
  {
    chapterId: 'advanced',
    title: 'Preprocessor Directives & Macros (#define)',
    subtitle: 'Text Replacement Before Compilation Starts',
    paperBg: '#f3ecfc',
    accent: '#6f32ad',
    diagram: 'macros-flow',
    realLife:
      'A Macro (#define PI 3.14) is like Find-and-Replace in MS Word — before the compiler reads your code, the preprocessor replaces every PI with 3.14 automatically!',
    programExplain:
      'Always wrap macro parameters in parentheses ((x)*(x)) so SQUARE(2+3) evaluates as (2+3)*(2+3)=25 instead of 2+3*2+3=11!',
    sections: [
      {
        heading: '4 Essential Preprocessor Examples',
        code: `#define PI 3.14159\n#define SQUARE(x) ((x) * (x))\n#define MAX(a, b) ((a) > (b) ? (a) : (b))\n\n#ifdef DEBUG\n  printf("Debug active!\\n");\n#endif\n\n#ifndef MY_HEADER_H\n#define MY_HEADER_H\n#endif`,
      },
    ],
  },
  {
    chapterId: 'advanced',
    title: 'Enum, Typedef & const Qualifier',
    subtitle: 'Cleaner, Self-Documenting & Safer C Code',
    paperBg: '#ebe8fa',
    accent: '#5438b8',
    diagram: 'enum-typedef',
    realLife:
      'enum is like naming days MON..SUN instead of memorizing secret numbers 0..6. typedef is like giving a long name a short nickname!',
    sections: [
      {
        heading: 'Simple Definitions & 4 Code Examples',
        code: `enum Day { MON, TUE, WED, THU, FRI }; // 0..4\nenum Status { OK = 200, NOT_FOUND = 404 };\n\ntypedef unsigned long ulong;\ntypedef struct { int x, y; } Point;\nPoint p1 = {10, 20};\n\nconst float GRAVITY = 9.81; // read-only!`,
      },
    ],
  },
  {
    chapterId: 'advanced',
    title: 'CLI Args, Function Pointers & Casting',
    subtitle: 'argc/argv · Callbacks · Type Conversion · void*',
    paperBg: '#f3ecfc',
    accent: '#6f32ad',
    diagram: 'cli-argv',
    realLife:
      'Command-line arguments are like telling a taxi driver your destination right when you get in (./app file.txt) instead of waiting to be asked later!',
    pageKeyPoint: 'Always cast (float)a / b to avoid integer division truncation (5/2 = 2, (float)5/2 = 2.5).',
    sections: [
      {
        heading: '4 Must-Know Interview Code Examples',
        code: `int main(int argc, char *argv[]) {\n  for (int i = 0; i < argc; i++) printf("%s\\n", argv[i]);\n}\nint (*fp)(int, int) = add; // Function pointer\nfloat ans = (float)5 / 2;  // Explicit cast = 2.50\nvoid *vp = &num;           // Generic pointer`,
      },
    ],
  },

  /* ==========================================================================
   * CHAPTER: 10 COOL C PROJECTS FOR INTERNSHIPS
   * ======================================================================== */
  {
    chapterId: 'projects',
    title: 'Project 01 & 02 — Resume-Ready C Apps',
    subtitle: '1. Student & Library System · 2. Banking ATM',
    paperBg: '#fff3db',
    accent: '#b55d12',
    diagram: 'project-arch',
    pageKeyPoint: 'Put every project on GitHub with a clean README, screenshots, and zero memory leaks!',
    sections: [
      {
        heading: '01. Student & Library Management System',
        bullets: [
          'Goal: Manage book inventory, student issue/return dates, and automatic late-fee calculation.',
          'Skills: struct, File Handling (fopen/fprintf/fscanf), Arrays, Search, Switch Menu.',
        ],
        code: `struct Book { int id; char title[40]; int issued; };`,
      },
      {
        heading: '02. Banking & ATM Transaction Simulator',
        bullets: [
          'Goal: Simulate real ATM deposits, withdrawals, PIN auth, and mini-statement history.',
          'Skills: Binary Files (rb+/wb), struct, Pointers, fseek(), Input Validation.',
        ],
        code: `struct Account { int accNo, pin; double balance; };`,
      },
    ],
  },
  {
    chapterId: 'projects',
    title: 'Project 03 & 04 — Systems Projects',
    subtitle: '3. Mini Linux Shell · 4. In-Memory Key-Value DB',
    paperBg: '#fdecd8',
    accent: '#a8441c',
    pageKeyPoint: 'Systems-level C projects (Shell & Key-Value DB) stand out massively in software engineering interviews!',
    sections: [
      {
        heading: '03. Mini Command-Line Shell',
        bullets: [
          'Goal: Build your own terminal that parses user commands (cd, ls, help, exit) and executes them.',
          'Skills: Strings (strtok, strcmp), Function Pointers, Dynamic Arrays, CLI Parsing.',
        ],
        code: `char *cmd = strtok(inputLine, " \\n");\nif (strcmp(cmd, "exit") == 0) break;`,
      },
      {
        heading: '04. Mini Redis Key-Value Database',
        bullets: [
          'Goal: Store, search, update, and delete key-value pairs in RAM with disk save/reload.',
          'Skills: DMA (malloc/realloc/free), Structs, Hashing, Strings, File Persistence.',
        ],
        code: `struct Entry { char key[32]; char val[64]; };`,
      },
    ],
  },
  {
    chapterId: 'projects',
    title: 'Project 05 & 06 — Compression & Finance',
    subtitle: '5. Huffman Compressor · 6. Expense Tracker CLI',
    paperBg: '#fff3db',
    accent: '#b55d12',
    sections: [
      {
        heading: '05. Huffman File Compressor',
        bullets: [
          'Goal: Shrink text files by 40–60% using binary Huffman codes and decompress losslessly.',
          'Skills: Bitwise Operators (<<, >>, |, &), Pointers, Struct Trees, Binary File I/O.',
        ],
        code: `// Count freq[256] → build min-tree → write compressed bits!`,
      },
      {
        heading: '06. Smart Expense & Budget Tracker CLI',
        bullets: [
          'Goal: Log daily expenses by category, export CSV, and show monthly budget alerts.',
          'Skills: CSV File Handling, Dynamic Arrays (malloc), Loops, Sorting & Analytics.',
        ],
        code: `fprintf(fp, "%s,%s,%.2f\\n", date, category, amount);`,
      },
    ],
  },
  {
    chapterId: 'projects',
    title: 'Project 07 & 08 — Quiz & Allocator',
    subtitle: '7. Timed Quiz Engine · 8. Custom my_malloc',
    paperBg: '#fdecd8',
    accent: '#a8441c',
    sections: [
      {
        heading: '07. Multi-Topic Quiz & Exam Engine',
        bullets: [
          'Goal: Load MCQs from text files, shuffle questions, track score, and save Top-10 leaderboard.',
          'Skills: File Handling, Struct Arrays, Strings, rand()/srand(), Modular Functions.',
        ],
        code: `struct MCQ { char q[120], opt[4][40]; char ans; };`,
      },
      {
        heading: '08. Custom Memory Allocator (my_malloc)',
        bullets: [
          'Goal: Build a miniature Heap manager over a byte pool with block splitting & coalescing.',
          'Skills: Void Pointers (void*), Pointer Arithmetic, Struct Metadata Headers, Free-List.',
        ],
        code: `struct Block { size_t size; int free; struct Block *next; };`,
      },
    ],
  },
  {
    chapterId: 'projects',
    title: 'Project 09 & 10 — Hospital & Mini grep',
    subtitle: '9. Hospital Queue · 10. Fast Log Search Tool',
    paperBg: '#fff3db',
    accent: '#b55d12',
    pageKeyPoint: 'Build 2–3 of these projects, push clean code to GitHub, and you are 100% internship-ready in C!',
    sections: [
      {
        heading: '09. Hospital Patient Queue & Billing System',
        bullets: [
          'Goal: Register patients, prioritize emergency cases, assign doctors, and generate bills.',
          'Skills: Dynamic Structs, Pointers, File Persistence, Priority Sorting, Menu Flow.',
        ],
        code: `struct Patient { int id, priority; char name[30]; float bill; };`,
      },
      {
        heading: '10. Fast Text & Log Search Tool (Mini grep)',
        bullets: [
          'Goal: Search thousands of lines across files from terminal and print matching line numbers.',
          'Skills: Command-Line Args (argc/argv), fgets(), strstr(), Case-Insensitive Search.',
        ],
        code: `while (fgets(line, sizeof(line), fp))\n  if (strstr(line, argv[1])) printf("L%d: %s", ln, line);`,
      },
    ],
  },
];
