export interface RetypedSection {
  heading?: string;
  text?: string;
  bullets?: string[];
  code?: string;
  table?: { headers: string[]; rows: string[][] };
  tip?: string;
}

export interface RetypedPageData {
  page: number; // 1..85
  title: string;
  subtitle?: string;
  paperBg: string; // Curated stationery paper hex color per page
  accent: string;
  sticker?: { label: string; sub: string; tip: string };
  sections: RetypedSection[];
}

export const RETYPED_PAGES_1_TO_43: RetypedPageData[] = [
  {
    page: 1,
    title: 'Introduction to C Programming',
    subtitle: 'Computer, Programming, Compiler & Header Files',
    paperBg: '#f6f2e7',
    accent: '#2f49b8',
    sticker: { label: 'HELLO C!', sub: '1972 · POP', tip: 'C is a Procedure-Oriented Programming (POP) language — the mother of all modern languages.' },
    sections: [
      {
        heading: 'What is Computer & Programming?',
        bullets: [
          'Computer: Electronic device that accepts, stores, processes data & gives desirable output.',
          'C-Commonly O-Operated M-Machine P-Particularly U-Used for T-Technology E-Educational R-Research.',
          'Programming: Process of writing code to design and build an executable computer program.',
        ],
      },
      {
        heading: 'What is C & Compiler?',
        bullets: [
          'C: General-purpose, high-level Procedure-Oriented Programming (POP) language.',
          'Compiler: Translates source code (.c) into object code (.obj). Example: a.c → a.obj.',
          'Header Files: Define predefined library functions & variables (e.g., stdio.h, conio.h).',
        ],
      },
    ],
  },
  {
    page: 2,
    title: 'History, OS, Syntax & Algorithm',
    subtitle: 'Dennis Ritchie · Preprocessor # · main()',
    paperBg: '#eaf2fb',
    accent: '#2358a8',
    sections: [
      {
        heading: 'Core Q&A',
        bullets: [
          'Why # (Hash) is used? Preprocessor directive that helps the compiler load header files before compilation.',
          'Who developed C? Dennis Ritchie at Bell Labs (USA) in 1972.',
          'Operating System: System software managing processes, files & memory (Windows, Linux, macOS).',
          'Why semicolon (;) is used? To terminate a statement.',
          'Why { } curly braces? To group statements into a complete block.',
          'Why main() is used? Core entry point of every C program.',
          'Algorithm: Step-by-step mathematical & logical procedure to solve a problem.',
        ],
      },
    ],
  },
  {
    page: 3,
    title: 'Flowcharts, Operands & Data Types',
    subtitle: 'Graphical Algorithm Symbols',
    paperBg: '#f4efe6',
    accent: '#2f49b8',
    sections: [
      {
        heading: 'Algorithm Example (Print 1–10)',
        code: `Step 1: x = 1\nStep 2: Print(x)\nStep 3: x = x + 1\nStep 4: if (x < 11) goto Step 2\nStep 5: Stop`,
      },
      {
        heading: 'Flowchart Symbols',
        table: {
          headers: ['Shape', 'Meaning'],
          rows: [
            ['Oval (Rounded)', 'Start / Stop box'],
            ['Parallelogram', 'Input / Output box'],
            ['Rectangle', 'Processing box'],
            ['Diamond', 'Decision box (Yes/No)'],
            ['Arrows (→ ↓)', 'Flow line direction'],
          ],
        },
      },
      {
        tip: 'Operand: Data/variable on which operation acts. Datatype defines storage size (int 2B, char 1B, float 4B, double 8B).',
      },
    ],
  },
  {
    page: 4,
    title: 'Operators, Variables & Keywords',
    subtitle: 'Local vs Global · Predefined Functions',
    paperBg: '#edf5fa',
    accent: '#2556a3',
    sections: [
      {
        heading: '6 Types of Operators',
        bullets: [
          '(i) Arithmetic  (ii) Relational  (iii) Logical',
          '(iv) Bitwise  (v) Conditional  (vi) Increment / Decrement',
        ],
      },
      {
        heading: 'Variables, Keywords & Functions',
        bullets: [
          'Local Variable: Declared inside a block { }; accessible only there.',
          'Global Variable: Declared outside all functions; usable anywhere in the program.',
          'Keyword: Predefined reserved word in C library — cannot be used as a variable name.',
          'Variable: Named storage area used to store data or information.',
          'Predefined Function: Built-in library function like printf(), scanf(), getch(), clrscr().',
        ],
      },
    ],
  },
  {
    page: 5,
    title: 'Standard I/O & Header Functions',
    subtitle: 'stdio.h vs conio.h · void Keyword',
    paperBg: '#f6f2e7',
    accent: '#2f49b8',
    sections: [
      {
        heading: 'Essential Library Functions',
        table: {
          headers: ['Function', 'Header', 'Purpose'],
          rows: [
            ['printf()', 'stdio.h', 'Prints data / output on screen'],
            ['scanf()', 'stdio.h', 'Reads & assigns input value'],
            ['clrscr()', 'conio.h', 'Clears previous output screen'],
            ['getch()', 'conio.h', 'Holds output screen until keypress'],
          ],
        },
      },
      {
        heading: 'Keywords & Full Forms',
        bullets: [
          'void: A keyword meaning "empty" (returns no value).',
          'stdio → Standard Input Output',
          'conio → Console Input Output',
        ],
      },
    ],
  },
  {
    page: 6,
    title: 'Execution of a Program in CPU',
    subtitle: 'Hard Disk → RAM → IR → Control Unit → ALU',
    paperBg: '#e9f2fa',
    accent: '#224f9c',
    sections: [
      {
        heading: 'Step-by-Step Hardware Flow',
        bullets: [
          '1. Program is saved permanently on Hard Disk.',
          '2. Double-clicking copies the program into RAM.',
          '3. Instructions move into Memory Unit (Instruction Register — set of registers).',
          '4. Control Unit fetches & decodes each instruction.',
          '5. ALU (Arithmetic & Logic Unit) executes all arithmetic & logical calculations.',
        ],
      },
      {
        tip: 'Flow: Hard Disk → RAM → Memory Unit (IR) → Control Unit (Decode) → ALU (Execute).',
      },
    ],
  },
  {
    page: 7,
    title: 'How C Builds an .exe Software',
    subtitle: 'Preprocessor → Compiler → Linker',
    paperBg: '#f6f1e6',
    accent: '#2f49b8',
    sections: [
      {
        heading: 'Build Pipeline',
        code: `sum.c (Source)\n  ──[Preprocessor #]──▶ sum.i\n  ──[Compiler]────────▶ sum.obj (0101...)\n  ──[Linker + Libs]───▶ sum.exe (Windows)`,
      },
      {
        bullets: [
          'Windows software uses .exe; macOS uses .dmg.',
          'Preprocessor (#) mixes header file contents with source (.c) to make .i file.',
          'Compiler converts .i into machine object file (.obj).',
          'Linker combines .obj + library files to produce the final executable (.exe).',
        ],
      },
    ],
  },
  {
    page: 8,
    title: 'C Tokens',
    subtitle: 'Smallest Building Blocks of a C Program',
    paperBg: '#ebf3fa',
    accent: '#2653a3',
    sections: [
      {
        heading: 'What are C Tokens?',
        text: 'C tokens are the basic building blocks in C language constructed together to write a C program. Each and every smallest individual unit in a C program is known as a C token.',
      },
      {
        heading: 'Categories of C Tokens',
        bullets: [
          'Keywords (int, if, for, void, return)',
          'Identifiers (variable & function names)',
          'Constants (10, 3.14, \'A\') & Strings ("Hello")',
          'Operators (+, -, *, /, ==, &&) & Special Symbols ({ }, ;, [ ])',
        ],
      },
    ],
  },
  {
    page: 9,
    title: 'Structure of C & Primary Data Types',
    subtitle: 'Program Anatomy & Memory Sizes',
    paperBg: '#f6f2e7',
    accent: '#2f49b8',
    sections: [
      {
        heading: 'Structure of a C Program',
        bullets: [
          '1. Header files (#include <stdio.h>)  2. main() function  3. Open { braces',
          '4. Local variable declaration  5. Input  6. Process (ALU)  7. Output  8. Close }',
        ],
      },
      {
        heading: 'Primary Data Types',
        table: {
          headers: ['Type', 'Size', 'Spec', 'Range / Example'],
          rows: [
            ['char', '1 byte', '%c', '-128 to 127 (\'a\', \'b\')'],
            ['int', '2 byte', '%d', '-32,768 to 32,767'],
            ['float', '4 byte', '%f', '2.5, 7.8'],
            ['double', '8 byte', '%lf', '11.0671'],
            ['string', 'char[]', '%s', 'Group of char'],
          ],
        },
      },
    ],
  },
  {
    page: 10,
    title: 'First C Programs: Sum & String Input',
    subtitle: 'Adding Two Numbers & Reading Name',
    paperBg: '#ebf3fa',
    accent: '#2358a8',
    sections: [
      {
        heading: '1. Sum of Two Numbers',
        code: `#include <stdio.h>\n#include <conio.h>\nvoid main() {\n  int a, b, c;\n  clrscr();\n  printf("Enter two no: ");\n  scanf("%d%d", &a, &b);\n  c = a + b;\n  printf("Sum = %d", c);\n  getch();\n}`,
      },
      {
        heading: '2. Read & Print a String (Name)',
        code: `char a[20];\nprintf("Enter name: ");\nscanf("%s", a);\nprintf("Name: %s", a);`,
      },
    ],
  },
  {
    page: 11,
    title: 'Student Info & Swap Without 3rd Variable',
    subtitle: 'Using \\n Newline & Arithmetic Swap',
    paperBg: '#f6f2e7',
    accent: '#2f49b8',
    sections: [
      {
        heading: 'Swap Two Numbers Without 3rd Variable',
        code: `#include <stdio.h>\nvoid main() {\n  int a, b;\n  printf("Enter two numbers: ");\n  scanf("%d%d", &a, &b);\n  a = a + b;\n  b = a - b;\n  a = a - b;\n  printf("%d %d", a, b);\n}`,
      },
      {
        tip: 'Single-line swap: b = a + b - (a = b);  |  With 3rd var: c = a; a = b; b = c;  |  \\n prints a new line.',
      },
    ],
  },
  {
    page: 12,
    title: 'Operators & Increment (Pre vs Post)',
    subtitle: 'Unary ++ and -- Explained',
    paperBg: '#f9e4e1',
    accent: '#c9413e',
    sticker: { label: '++p / p++', sub: 'PRE vs POST', tip: 'Pre (++p) increments FIRST then assigns; Post (p++) assigns FIRST then increments!' },
    sections: [
      {
        heading: '6 Operator Families',
        bullets: [
          '1. Increment/Decrement  2. Arithmetic  3. Relational',
          '4. Bitwise  5. Logical  6. Conditional (Ternary)',
        ],
      },
      {
        heading: 'Pre vs Post Increment (p = 9)',
        code: `// Pre-increment: increment first, then assign\nx = ++p;   // p becomes 10, x = 10\n\n// Post-increment: assign first, then increment\nx = p++;   // x = 9, then p becomes 10`,
      },
    ],
  },
  {
    page: 13,
    title: 'Decrement & 5 Expression Solving Rules',
    subtitle: 'How to Evaluate Complex ++ / -- Expressions',
    paperBg: '#fbece0',
    accent: '#c45a28',
    sections: [
      {
        heading: 'Pre vs Post Decrement (p = 9)',
        code: `x = --p;  // Decrement first: p = 8, x = 8\nx = p--;  // Assign first: x = 9, then p = 8`,
      },
      {
        heading: '5 Golden Rules to Solve Expressions',
        bullets: [
          'Rule 1: Count total pre-increments and pre-decrements in the expression.',
          'Rule 2: Update the right-hand variable by (pre_inc - pre_dec).',
          'Rule 3: Put that updated value in all places, calculate total, assign to LHS.',
          'Rule 4: Count total post-increments and post-decrements.',
          'Rule 5: Update the variable by (post_inc - post_dec) for its final value.',
        ],
      },
    ],
  },
  {
    page: 14,
    title: 'Solved ++ / -- Expression Examples',
    subtitle: 'Applying the 5-Step Method',
    paperBg: '#f9e4e1',
    accent: '#c9413e',
    sections: [
      {
        heading: 'Example 1 (p = 9)',
        code: `x = ++p + p-- + ++p + ++p + --p + --p;\n// Pre-inc = 3, Pre-dec = 2 => p = 9 + 3 - 2 = 10\n// x = 10 + 10 + 10 + 11 + 10 + 9 = 60\n// Final p after post-dec(1): p = 8`,
      },
      {
        heading: 'Example 2 (x = 9)',
        code: `z = ++x + --x - x-- + ++x - x++ + x-- + --x;\n// Pre-inc = 2, Pre-dec = 2 => x = 9 + 2 - 2 = 9\n// Post-inc = 1, Post-dec = 2 => Final x = 8`,
      },
    ],
  },
  {
    page: 15,
    title: 'Arithmetic Operators & Modulo (%)',
    subtitle: 'Addition, Subtraction, Multiply, Divide & Remainder',
    paperBg: '#fbece0',
    accent: '#c45a28',
    sections: [
      {
        heading: 'Operators (a = 7, b = 3)',
        table: {
          headers: ['Op', 'Name', 'Result'],
          rows: [
            ['+', 'Addition', 'a + b = 10'],
            ['-', 'Subtraction', 'a - b = 4'],
            ['*', 'Multiplication', 'a * b = 21'],
            ['/', 'Integer Division', 'a / b = 2'],
            ['%', 'Modulo (Remainder)', 'a % b = 1'],
          ],
        },
      },
      {
        heading: 'Modulo Program',
        code: `int a = 10, b = 5;\nint c = a % b;\nprintf("The modulo is %d", c); // 0`,
      },
    ],
  },
  {
    page: 16,
    title: 'Relational Operators',
    subtitle: 'Comparing Two Values (Returns 1 True or 0 False)',
    paperBg: '#f9e4e1',
    accent: '#c9413e',
    sections: [
      {
        heading: 'Relational Table (a = 20, b = 25)',
        table: {
          headers: ['Symbol', 'Name', 'Example'],
          rows: [
            ['==', 'Equals to', 'a == b → 0 (False)'],
            ['!=', 'Not equals', 'a != b → 1 (True)'],
            ['<', 'Less than', 'a < b → 1 (True)'],
            ['>', 'Greater than', 'a > b → 0 (False)'],
            ['<=', 'Less or equal', 'a <= b → 1 (True)'],
            ['>=', 'Greater or equal', 'a >= b → 0 (False)'],
          ],
        },
      },
      {
        code: `if (a == b) printf("True");\nelse printf("False");`,
      },
    ],
  },
  {
    page: 17,
    title: 'Bitwise Operators: AND, OR & NOT',
    subtitle: 'Decimal → Binary → Bitwise Op → Decimal',
    paperBg: '#fbece0',
    accent: '#c45a28',
    sections: [
      {
        heading: '6 Bitwise Operators (Integers Only)',
        bullets: [
          '& (AND) · | (OR) · ^ (XOR) · ~ (NOT) · << (Left Shift) · >> (Right Shift)',
        ],
      },
      {
        heading: 'Worked Examples (a = 3 [0011], b = 4 [0100])',
        code: `a & b : 0011 & 0100 = 0000  → 0 (both 1 => 1)\na | b : 0011 | 0100 = 0111  → 7 (any 1 => 1)\n~a    : inverts every bit`,
      },
      {
        tip: 'Bitwise operators always convert integer operands to binary first, operate bit-by-bit, then return an integer.',
      },
    ],
  },
  {
    page: 18,
    title: 'Bitwise XOR & Shift Operators (<<, >>)',
    subtitle: 'Left Shift Multiplies · Right Shift Divides',
    paperBg: '#f9e4e1',
    accent: '#c9413e',
    sections: [
      {
        heading: 'Bitwise XOR (^) — Different bits → 1',
        code: `a = 6  (0110)\nb = 12 (1100)\na ^ b  (1010) = 10`,
      },
      {
        heading: 'Left Shift (<<) & Right Shift (>>)',
        code: `// Left shift (moves bits left, fills 0 on right)\na = 4 (0000 0100)\na << 2 → (0001 0000) = 16  (4 × 2²)\n\n// Right shift (moves bits right, drops right bits)\na = 12 (0000 1100)\na >> 2 → (0000 0011) = 3   (12 ÷ 2²)`,
      },
    ],
  },
  {
    page: 19,
    title: 'Logical Operators (&&, ||, !)',
    subtitle: 'Non-Zero = 1 (True) · Zero = 0 (False)',
    paperBg: '#fbece0',
    accent: '#c45a28',
    sections: [
      {
        heading: 'No Binary Conversion Needed!',
        bullets: [
          'Logical AND (&&): True (1) only if BOTH operands are non-zero. Example: a=5, b=0 → a && b = 0.',
          'Logical OR (||): True (1) if AT LEAST ONE operand is non-zero. Example: a=10, b=8 → a || b = 1.',
          'Logical NOT (!): Inverts truth value. Example: a=9 (True) → !a = 0 (False).',
        ],
      },
      {
        table: {
          headers: ['A', 'B', 'A && B', 'A || B'],
          rows: [
            ['0', '0', '0', '0'],
            ['0', '1', '0', '1'],
            ['1', '0', '0', '1'],
            ['1', '1', '1', '1'],
          ],
        },
      },
    ],
  },
  {
    page: 20,
    title: 'Conditional (Ternary) & Simple if',
    subtitle: 'Decision Control Statements Introduction',
    paperBg: '#f9e4e1',
    accent: '#c9413e',
    sections: [
      {
        heading: 'Ternary Operator (? :)',
        code: `// Syntax: (condition) ? (True_Stmt) : (False_Stmt);\nint a = 7, b = 9;\n(a > b) ? a : b;  // Evaluates to 9`,
      },
      {
        heading: '5 Decision Control Statements',
        bullets: [
          'Simple if · if-else · else-if ladder · nested if · switch-case',
        ],
      },
      {
        heading: 'Simple if Example (Pass Check)',
        code: `if (marks >= 45)\n  printf("Pass");`,
      },
    ],
  },
  {
    page: 21,
    title: 'if-else Statement',
    subtitle: 'Find Greatest of Two Unequal Numbers',
    paperBg: '#e4f3eb',
    accent: '#1f7a5c',
    sticker: { label: 'IF / ELSE', sub: '2-WAY BRANCH', tip: 'If condition is True, if-block runs; otherwise else-block runs!' },
    sections: [
      {
        heading: 'Syntax',
        code: `if (condition) {\n  // True statement\n} else {\n  // False statement\n}`,
      },
      {
        heading: 'Program: Greatest of Two Numbers',
        code: `int a, b;\nscanf("%d%d", &a, &b);\nif (a > b)\n  printf("%d is big", a);\nelse\n  printf("%d is big", b);`,
      },
    ],
  },
  {
    page: 22,
    title: 'if-else: Even/Odd & Upper/Lower Case',
    subtitle: 'Modulo %2 & ASCII Range Check',
    paperBg: '#eef5df',
    accent: '#3e7326',
    sections: [
      {
        heading: '1. Check Even or Odd',
        code: `if (a % 2 == 0)\n  printf("%d is even", a);\nelse\n  printf("%d is odd", a);`,
      },
      {
        heading: '2. Check Uppercase or Lowercase Alphabet',
        code: `char a;\nscanf("%c", &a);\nif (a >= 65 && a <= 90)\n  printf("It is Upper case");\nelse\n  printf("It is Lower case");`,
      },
      {
        tip: 'ASCII values: A–Z = 65..90  |  a–z = 97..122.',
      },
    ],
  },
  {
    page: 23,
    title: 'Profit/Loss & else-if Ladder',
    subtitle: 'Multi-Way Branching',
    paperBg: '#e4f3eb',
    accent: '#1f7a5c',
    sections: [
      {
        heading: 'Profit or Loss Program',
        code: `int c, s;\nprintf("Enter cost & selling price: ");\nscanf("%d%d", &c, &s);\nif (s > c)\n  printf("Profit = %d", s - c);\nelse\n  printf("Loss = %d", c - s);`,
      },
      {
        heading: 'else-if Ladder Syntax',
        code: `if (cond1) { stmt1; }\nelse if (cond2) { stmt2; }\nelse { default_stmt; }`,
      },
    ],
  },
  {
    page: 24,
    title: 'else-if: Greatest of 3 & Age Groups',
    subtitle: 'Chained Conditions with &&',
    paperBg: '#eef5df',
    accent: '#3e7326',
    sections: [
      {
        heading: 'Greatest of Three Numbers',
        code: `if (a > b && a > c)\n  printf("%d is big", a);\nelse if (b > a && b > c)\n  printf("%d is big", b);\nelse\n  printf("%d is big", c);`,
      },
      {
        heading: 'Age Classification Specification',
        bullets: [
          'age <= 12 → Child  |  12 < age <= 18 → Teenage',
          '18 < age <= 30 → Young  |  30 < age <= 50 → Middle  |  > 50 → Old',
        ],
      },
    ],
  },
  {
    page: 25,
    title: 'Age Classification Program',
    subtitle: 'Complete else-if Ladder Implementation',
    paperBg: '#e4f3eb',
    accent: '#1f7a5c',
    sections: [
      {
        heading: 'C Program',
        code: `int age;\nprintf("Enter your age: ");\nscanf("%d", &age);\nif (age <= 12)\n  printf("You are Child");\nelse if (age > 12 && age <= 18)\n  printf("You are Teenage");\nelse if (age > 18 && age <= 30)\n  printf("You are Young");\nelse if (age > 30 && age <= 50)\n  printf("You are Middle");\nelse\n  printf("You are Old");`,
      },
    ],
  },
  {
    page: 26,
    title: 'Nested if Statement',
    subtitle: 'An if-else Inside Another if-else',
    paperBg: '#eef5df',
    accent: '#3e7326',
    sections: [
      {
        heading: 'Greatest of 3 Using Nested if',
        code: `int a = 10, b = 20, c = 30;\nif (a > b) {\n  if (a > c) printf("a is big");\n  else printf("c is big");\n} else {\n  if (b > c) printf("b is big");\n  else printf("c is big");\n}`,
      },
      {
        tip: 'Nested if lets you test secondary conditions only when an outer condition is satisfied.',
      },
    ],
  },
  {
    page: 27,
    title: 'Assignment: Sum of N Numbers & Currency',
    subtitle: 'Mathematical Formula & Dollar to Rupees',
    paperBg: '#e4f3eb',
    accent: '#1f7a5c',
    sections: [
      {
        heading: '1. Sum of 1 to N Numbers',
        code: `int n;\nscanf("%d", &n);\nprintf("Sum = %d", n * (n + 1) / 2);`,
      },
      {
        heading: '2. Convert Dollars to Rupees',
        code: `float d;\nprintf("Enter amount in $: ");\nscanf("%f", &d);\nprintf("In Rupees = %.2f", d * 64.90);`,
      },
    ],
  },
  {
    page: 28,
    title: 'Assignment: Cylinder & Digit Extraction',
    subtitle: 'Using / and % to Split Digits',
    paperBg: '#eef5df',
    accent: '#3e7326',
    sections: [
      {
        heading: '1. Volume of Cylinder',
        code: `float r, h;\nscanf("%f%f", &r, &h);\nprintf("Volume = %f", 3.14 * r * r * h);`,
      },
      {
        heading: '2. Sum of 1st & 4th Digit (4-Digit No)',
        code: `int a; // e.g., 1234\nscanf("%d", &a);\n// a%10 = 4 (last), a/1000 = 1 (first)\nprintf("Sum = %d", (a % 10) + (a / 1000));`,
      },
      {
        heading: '3. Sum of All 3 Digits (e.g., 123)',
        code: `printf("Sum = %d", (a/100) + ((a/10)%10) + (a%10));`,
      },
    ],
  },
  {
    page: 29,
    title: 'Leap Year Check Program',
    subtitle: 'Divisible by 4, Century 100 & 400 Rule',
    paperBg: '#e4f3eb',
    accent: '#1f7a5c',
    sections: [
      {
        heading: 'Leap Year Logic',
        code: `int y;\nscanf("%d", &y);\nif (y % 4 == 0) {\n  if (y % 100 == 0) {\n    if (y % 400 == 0) printf("Leap Year");\n    else printf("Not Leap Year");\n  } else {\n    printf("Leap Year");\n  }\n} else {\n  printf("Not Leap Year");\n}`,
      },
    ],
  },
  {
    page: 30,
    title: 'Switch-Case Statement',
    subtitle: 'Syntax & Vowel / Consonant Check',
    paperBg: '#eef5df',
    accent: '#3e7326',
    sections: [
      {
        heading: 'Switch Syntax',
        code: `switch (expression) {\n  case label1: stmt; break;\n  case label2: stmt; break;\n  default: stmt;\n}`,
      },
      {
        heading: 'Check Vowel or Consonant',
        code: `switch (ch) {\n  case 'a': case 'A':\n  case 'e': case 'E':\n  case 'i': case 'I':\n  case 'o': case 'O':\n  case 'u': case 'U':\n    printf("Vowel"); break;\n  default: printf("Consonant");\n}`,
      },
    ],
  },
  {
    page: 31,
    title: 'Calculator Program Using Switch-Case',
    subtitle: 'Menu-Driven +, -, *, /, % Operations',
    paperBg: '#e4f3eb',
    accent: '#1f7a5c',
    sections: [
      {
        heading: 'Switch Calculator',
        code: `int a, b; char op;\nscanf("%d%d", &a, &b);\nscanf(" %c", &op);\nswitch (op) {\n  case '+': printf("Sum = %d", a + b); break;\n  case '-': printf("Sub = %d", a - b); break;\n  case '*': printf("Mul = %d", a * b); break;\n  case '/': printf("Div = %d", a / b); break;\n  case '%': printf("Mod = %d", a % b); break;\n  default:  printf("Give +, -, *, /, %");\n}`,
      },
    ],
  },
  {
    page: 32,
    title: 'Introduction to Loops & while Loop',
    subtitle: 'Entry-Check Loop · 3 Essential Parts',
    paperBg: '#fbf1cf',
    accent: '#b57b14',
    sticker: { label: 'LOOP ×N', sub: 'FOR · WHILE', tip: 'while checks condition BEFORE running (n+1 checks). do-while checks AFTER (runs at least once!).' },
    sections: [
      {
        heading: '3 Parts of Every Loop',
        bullets: [
          '1. Initialization  2. Condition  3. Increment / Decrement (Update)',
          '3 Types in C: while · do-while · for',
        ],
      },
      {
        heading: 'while Loop (Entry Check)',
        code: `int i = 1;\nwhile (i <= 10) {\n  printf("%d\\n", i);\n  i++;\n}`,
      },
      {
        tip: 'Note: To print n values, the while condition is evaluated (n + 1) times.',
      },
    ],
  },
  {
    page: 33,
    title: 'do-while Loop (Exit Check)',
    subtitle: 'Executes Body At Least Once',
    paperBg: '#f6ebd7',
    accent: '#a8671c',
    sections: [
      {
        heading: 'Syntax & Example (Print 1–10)',
        code: `int i = 1;\ndo {\n  printf("%d\\n", i);\n  i++;\n} while (i <= 10);`,
      },
      {
        heading: 'Key Difference from while',
        bullets: [
          'Condition is checked at the EXIT (bottom), ending with a semicolon ;',
          'Even if condition is initially false, the loop body runs minimum 1 time.',
        ],
      },
    ],
  },
  {
    page: 34,
    title: 'for Loop & Execution Flowchart',
    subtitle: 'All 3 Loop Parts in One Header',
    paperBg: '#fbf1cf',
    accent: '#b57b14',
    sections: [
      {
        heading: 'Syntax & Example',
        code: `// for (1.init; 2.condition; 4.update)\n//   3.statement;\nfor (int i = 1; i <= 10; i++) {\n  printf("%d\\n", i);\n}`,
      },
      {
        heading: 'Execution Order',
        bullets: [
          '1. Initialization runs ONCE.',
          '2. Condition tested → if True, run body → Update variable → repeat.',
          '3. If Condition is False → Terminate loop.',
        ],
      },
    ],
  },
  {
    page: 35,
    title: 'for Loop: Countdown, Sum & Even Series',
    subtitle: 'Practicing Loop Accumulators',
    paperBg: '#f6ebd7',
    accent: '#a8671c',
    sections: [
      {
        heading: '1. Print 75 down to 35',
        code: `for (int i = 75; i >= 35; i--)\n  printf("%d\\n", i);`,
      },
      {
        heading: '2. Sum & Multiplication of 1–5',
        code: `int sum = 0, mul = 1;\nfor (int i = 1; i <= 5; i++) {\n  sum = sum + i;\n  mul = mul * i;\n}`,
      },
      {
        heading: '3. Sum of Even Series (2 + 4 + 6 + ... + n)',
        code: `for (int i = 2; i <= n; i += 2) s = s + i;`,
      },
    ],
  },
  {
    page: 36,
    title: 'Squares Sum, Factorial & Power (a^b)',
    subtitle: 'Classic Loop Computations',
    paperBg: '#fbf1cf',
    accent: '#b57b14',
    sections: [
      {
        heading: '1. Sum of Squares (1² + 2² + ... + n²)',
        code: `for (i = 1; i <= n; i++) s = s + i * i;`,
      },
      {
        heading: '2. Factorial of N (n!)',
        code: `int f = 1;\nfor (i = 1; i <= n; i++) f = f * i;\nprintf("Factorial = %d", f);`,
      },
      {
        heading: '3. Power a^b',
        code: `int s = 1;\nfor (i = 1; i <= b; i++) s = s * a;\nprintf("a^b = %d", s);`,
      },
    ],
  },
  {
    page: 37,
    title: 'Self-Power (a^a) & Ascending Range',
    subtitle: 'Printing Numbers Between Two Inputs',
    paperBg: '#f6ebd7',
    accent: '#a8671c',
    sections: [
      {
        heading: '1. Find a^a',
        code: `int s = 1;\nfor (i = 1; i <= a; i++) s = s * a;`,
      },
      {
        heading: '2. Print Between a & b in Ascending Order',
        code: `if (a > b)\n  for (i = b; i <= a; i++) printf("%d ", i);\nelse\n  for (i = a; i <= b; i++) printf("%d ", i);`,
      },
    ],
  },
  {
    page: 38,
    title: 'Even & Odd Sums in a Range',
    subtitle: 'Combining if-else Inside for Loop',
    paperBg: '#fbf1cf',
    accent: '#b57b14',
    sections: [
      {
        heading: 'Sum of Even & Odd Numbers (1 to N)',
        code: `int es = 0, os = 0;\nfor (int i = 1; i <= n; i++) {\n  if (i % 2 == 0)\n    es = es + i;\n  else\n    os = os + i;\n}\nprintf("Even sum = %d\\nOdd sum = %d", es, os);`,
      },
    ],
  },
  {
    page: 39,
    title: 'Sum of Squares & Prime Number Check',
    subtitle: 'Checking Divisors from 2 to n-1',
    paperBg: '#f6ebd7',
    accent: '#a8671c',
    sections: [
      {
        heading: 'Prime Number Check Program',
        code: `int n, i, c = 0;\nscanf("%d", &n);\nfor (i = 2; i < n; i++) {\n  if (n % i == 0) {\n    printf("Not Prime");\n    c = 1; break;\n  }\n}\nif (c == 0) printf("Number is Prime");`,
      },
      {
        tip: 'A Prime number has only 2 divisors: 1 and itself. Breaking early makes it fast!',
      },
    ],
  },
  {
    page: 40,
    title: 'Reverse a Number & Palindrome Check',
    subtitle: 'Digit-by-Digit while(n != 0) Loop',
    paperBg: '#fbf1cf',
    accent: '#b57b14',
    sections: [
      {
        heading: 'Reverse & Palindrome Program',
        code: `int n, orig, rem, rev = 0;\nscanf("%d", &n);\norig = n;\nwhile (n != 0) {\n  rem = n % 10;\n  rev = rev * 10 + rem;\n  n = n / 10;\n}\nif (orig == rev) printf("Palindrome");\nelse printf("Not Palindrome");`,
      },
      {
        tip: 'Palindrome reads the same forward & backward (e.g., 121, 1331).',
      },
    ],
  },
  {
    page: 41,
    title: 'Armstrong & Perfect Number Programs',
    subtitle: '153 = 1³ + 5³ + 3³  |  6 = 1 + 2 + 3',
    paperBg: '#f6ebd7',
    accent: '#a8671c',
    sections: [
      {
        heading: '1. Armstrong Number (e.g., 153)',
        code: `int orig = n, sum = 0;\nwhile (n != 0) {\n  int r = n % 10;\n  sum = sum + r * r * r;\n  n = n / 10;\n}\nif (orig == sum) printf("Armstrong");`,
      },
      {
        heading: '2. Perfect Number (e.g., 6 = 1 + 2 + 3)',
        code: `int s = 0;\nfor (int i = 1; i < n; i++)\n  if (n % i == 0) s = s + i;\nif (s == n) printf("Perfect Number");`,
      },
    ],
  },
  {
    page: 42,
    title: 'Nested for Loops & Star Patterns',
    subtitle: 'Rectangle & Right-Angled Triangle',
    paperBg: '#fbf1cf',
    accent: '#b57b14',
    sections: [
      {
        heading: 'Nested for: Right Triangle (*)',
        code: `for (int i = 1; i <= 5; i++) {\n  for (int j = 1; j <= 5; j++) {\n    if (j <= i) printf("*");\n    else printf(" ");\n  }\n  printf("\\n");\n}`,
      },
      {
        heading: 'Output Pattern',
        code: `*\n**\n***\n****\n*****`,
      },
    ],
  },
  {
    page: 43,
    title: 'Inverted Star Pattern (i + j <= 6)',
    subtitle: 'Row & Column Condition Tracing',
    paperBg: '#f6ebd7',
    accent: '#a8671c',
    sections: [
      {
        heading: 'Inverted Triangle Pattern',
        code: `for (int i = 1; i <= 5; i++) {\n  for (int j = 1; j <= 5; j++) {\n    if (i + j <= 6) printf("*");\n    else printf(" ");\n  }\n  printf("\\n");\n}`,
      },
      {
        heading: 'Output',
        code: `*****\n****\n***\n**\n*`,
      },
    ],
  },
];
