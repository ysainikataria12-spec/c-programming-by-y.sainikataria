import type { RetypedPageData } from './retypedPages1to43';

export const RETYPED_PAGES_44_TO_85: RetypedPageData[] = [
  {
    page: 44,
    title: 'Introduction to Arrays & 5 Golden Rules',
    subtitle: 'Contiguous Memory & Base Address',
    paperBg: '#efeaf9',
    accent: '#6c3fb5',
    sticker: { label: 'a[0..n-1]', sub: 'CONTIGUOUS', tip: 'Arrays store similar types in contiguous memory. Index starts at 0 and ends at size - 1!' },
    sections: [
      {
        heading: 'What is an Array?',
        text: 'An array is a collection of similar data types stored in contiguous memory locations. The memory address of the first index (a[0]) is called the Base Address.',
      },
      {
        heading: '5 Golden Array Rules',
        bullets: [
          'Rule 1: Array index always starts from 0.',
          'Rule 2: Last index is always (Total_Size - 1).',
          'Rule 3: Syntax → datatype array_name[size];',
          'Rule 4: Use a for loop to read values into an array.',
          'Rule 5: Use a for loop to display array values.',
        ],
      },
    ],
  },
  {
    page: 45,
    title: 'One-Dimensional (1D) Array Layout',
    subtitle: 'Index 0 to 9 Memory Visualization',
    paperBg: '#f5eaf7',
    accent: '#8a39a3',
    sections: [
      {
        heading: 'Declaration & Types',
        bullets: [
          'Syntax: datatype array_name[size];  (e.g., int marks[10];)',
          'Types: 1D Array · 2D Array · Multi-dimensional Array.',
          'Rule 6: Loop over 1D array elements to perform bulk operations.',
        ],
      },
      {
        heading: 'Memory Cells (int marks[10])',
        code: `Index:  [0]  [1]  [2]  ...  [8]  [9]\nName: marks[0] marks[1] ... marks[9]`,
      },
    ],
  },
  {
    page: 46,
    title: 'Compile-Time vs Runtime Array Init',
    subtitle: 'Partial Init Fills Remaining Cells with 0',
    paperBg: '#efeaf9',
    accent: '#6c3fb5',
    sections: [
      {
        heading: 'Compile-Time Initialization',
        code: `int marks[4] = {70, 80, 90, 75};\nint marks[6] = {30, 60, 40}; // rest become 0, 0, 0\nint marks[]  = {30, 60, 90}; // size auto = 3`,
      },
      {
        heading: 'Runtime Initialization (Using Loop)',
        code: `int marks[10];\nfor (int i = 0; i < 10; i++)\n  scanf("%d", &marks[i]);`,
      },
    ],
  },
  {
    page: 47,
    title: '2D Arrays & 1D Reverse Printing',
    subtitle: 'Rows × Columns · Reverse Loop',
    paperBg: '#f5eaf7',
    accent: '#8a39a3',
    sections: [
      {
        heading: 'Two-Dimensional Array Syntax',
        code: `datatype array_name[row_size][col_size];\nint b[2][3]; // 2 rows × 3 columns = 6 elements`,
      },
      {
        heading: 'Read 10 Numbers & Print in Reverse',
        code: `int n[10];\nfor (int i = 0; i < 10; i++) scanf("%d", &n[i]);\nfor (int i = 9; i >= 0; i--) printf("%d ", n[i]);`,
      },
    ],
  },
  {
    page: 48,
    title: 'Array Sum, Product & Even/Odd Filter',
    subtitle: 'Processing 1D Arrays with for Loops',
    paperBg: '#efeaf9',
    accent: '#6c3fb5',
    sections: [
      {
        heading: '1. Sum & Multiplication of 5 Elements',
        code: `int a[5], sum = 0, mul = 1;\nfor (int i = 0; i < 5; i++) {\n  scanf("%d", &a[i]);\n  sum += a[i];\n  mul *= a[i];\n}`,
      },
      {
        heading: '2. Check Even / Odd for Each Element',
        code: `for (int i = 0; i < 6; i++) {\n  if (a[i] % 2 == 0) printf("%d even", a[i]);\n  else printf("%d odd", a[i]);\n}`,
      },
    ],
  },
  {
    page: 49,
    title: 'Sum of Squares & Dynamic Limit N',
    subtitle: 'Accepting N Elements from User',
    paperBg: '#f5eaf7',
    accent: '#8a39a3',
    sections: [
      {
        heading: '1. Sum of Squares of 3 Array Numbers',
        code: `int n[3], s = 0;\nfor (int i = 0; i < 3; i++) {\n  scanf("%d", &n[i]);\n  s = s + n[i] * n[i];\n}`,
      },
      {
        heading: '2. Total Sum & Product for N Elements',
        code: `int a[100], n, s = 0, m = 1;\nscanf("%d", &n);\nfor (int i = 0; i < n; i++) {\n  scanf("%d", &a[i]);\n  s += a[i]; m *= a[i];\n}`,
      },
    ],
  },
  {
    page: 50,
    title: 'Even/Odd Sum & Largest Element',
    subtitle: 'Finding Maximum Value in an Array',
    paperBg: '#efeaf9',
    accent: '#6c3fb5',
    sections: [
      {
        heading: 'Find Largest Element in Array',
        code: `int a[100], n, large;\nscanf("%d", &n);\nfor (int i = 0; i < n; i++) scanf("%d", &a[i]);\nlarge = a[0];\nfor (int i = 1; i < n; i++) {\n  if (a[i] > large) large = a[i];\n}\nprintf("Largest = %d", large);`,
      },
    ],
  },
  {
    page: 51,
    title: 'Lowest Element & Linear Search',
    subtitle: 'Finding Position of an Element in Array',
    paperBg: '#f5eaf7',
    accent: '#8a39a3',
    sections: [
      {
        heading: '1. Lowest Element',
        code: `int low = a[0];\nfor (int i = 1; i < n; i++)\n  if (a[i] < low) low = a[i];`,
      },
      {
        heading: '2. Linear Search (Check & Print Position)',
        code: `int key, found = 0, pos = -1;\nscanf("%d", &key);\nfor (int i = 0; i < 3; i++) {\n  if (a[i] == key) { found = 1; pos = i + 1; break; }\n}\nif (found) printf("Found at pos %d", pos);\nelse printf("Not found");`,
      },
    ],
  },
  {
    page: 52,
    title: '3×3 Matrix & 4×4 Matrix Transpose',
    subtitle: 'Nested Loops for 2D Matrices',
    paperBg: '#efeaf9',
    accent: '#6c3fb5',
    sections: [
      {
        heading: 'Read & Print 3×3 Matrix',
        code: `int a[3][3];\nfor (int i = 0; i < 3; i++)\n  for (int j = 0; j < 3; j++)\n    scanf("%d", &a[i][j]);`,
      },
      {
        heading: 'Transpose of 4×4 Matrix (Swap i & j)',
        code: `for (int j = 0; j < 4; j++) {\n  for (int i = 0; i < 4; i++)\n    printf("%d ", a[i][j]);\n  printf("\\n");\n}`,
      },
    ],
  },
  {
    page: 53,
    title: 'Addition of Two Matrices (m × n)',
    subtitle: 'Element-Wise Matrix Sum',
    paperBg: '#f5eaf7',
    accent: '#8a39a3',
    sections: [
      {
        heading: 'Matrix Addition Logic',
        code: `// Requires identical dimensions (m == p && n == q)\nfor (int i = 0; i < m; i++) {\n  for (int j = 0; j < n; j++) {\n    mat3[i][j] = mat1[i][j] + mat2[i][j];\n    printf("%d ", mat3[i][j]);\n  }\n  printf("\\n");\n}`,
      },
    ],
  },
  {
    page: 54,
    title: 'Matrix Diagonal Sum & Multiplication Setup',
    subtitle: 'Main Diagonal (i == j) · Multiply Condition',
    paperBg: '#efeaf9',
    accent: '#6c3fb5',
    sections: [
      {
        heading: '1. Sum of Main Diagonal Elements',
        code: `int s = 0;\nfor (int i = 0; i < m; i++)\n  for (int j = 0; j < n; j++)\n    if (i == j) s = s + mat[i][j];\nprintf("Diagonal Sum = %d", s);`,
      },
      {
        tip: 'For Matrix Multiplication of (m × n) and (p × q), columns of 1st must equal rows of 2nd: n == p.',
      },
    ],
  },
  {
    page: 55,
    title: 'Matrix Multiplication Program',
    subtitle: 'Triple Nested Loop (i, j, k)',
    paperBg: '#f5eaf7',
    accent: '#8a39a3',
    sections: [
      {
        heading: 'Multiplication Core Loop (if n == p)',
        code: `for (int i = 0; i < m; i++) {\n  for (int j = 0; j < q; j++) {\n    mat3[i][j] = 0;\n    for (int k = 0; k < n; k++)\n      mat3[i][j] += mat1[i][k] * mat2[k][j];\n  }\n}`,
      },
      {
        tip: 'Resulting matrix dimension is always (m × q). If n != p, print "Multiplication is not possible".',
      },
    ],
  },
  {
    page: 56,
    title: 'Bubble Sort Algorithm',
    subtitle: 'Sorting an Array in Ascending Order',
    paperBg: '#efeaf9',
    accent: '#6c3fb5',
    sections: [
      {
        heading: 'Bubble Sort C Program',
        code: `for (int i = 0; i < n - 1; i++) {\n  for (int j = 0; j < n - 1 - i; j++) {\n    if (a[j] > a[j + 1]) {\n      int temp = a[j];\n      a[j] = a[j + 1];\n      a[j + 1] = temp;\n    }\n  }\n}`,
      },
      {
        tip: 'After each outer pass, the largest unsorted element "bubbles" to the end!',
      },
    ],
  },
  {
    page: 57,
    title: 'Strings & Null Character (\'\\0\')',
    subtitle: 'Group of Characters Ending with ASCII 0',
    paperBg: '#fae8ee',
    accent: '#b83260',
    sticker: { label: "'\\0' END", sub: 'ASCII = 0', tip: 'Every C string ends with \'\\0\' (ASCII 0). scanf("%s") stops at space; gets() reads the whole line!' },
    sections: [
      {
        heading: 'Key String Concepts',
        bullets: [
          'String = sequence of characters ending with null character \'\\0\' (ASCII value 0).',
          'Compile-time init: char a[6] = {\'H\',\'E\',\'L\',\'L\',\'O\',\'\\0\'};',
          'Single quotes \'a\' = char; Double quotes "a" = string.',
          'scanf("%s", a) does NOT need &; stops at first space (single word only).',
        ],
      },
      {
        table: {
          headers: ['Input', 'Output', 'Reads'],
          rows: [
            ['scanf()', 'printf()', 'Single word (stops at space)'],
            ['getchar()', 'putchar()', 'One character at a time'],
            ['gets()', 'puts()', 'Entire line until Enter'],
          ],
        },
      },
    ],
  },
  {
    page: 58,
    title: 'getchar/putchar vs gets/puts',
    subtitle: 'Reading Full Lines of Text',
    paperBg: '#f7f1e5',
    accent: '#a34832',
    sections: [
      {
        heading: 'Character-by-Character I/O',
        bullets: [
          'getchar() / putchar() use format %c and terminate at newline (\\n).',
          'gets() / puts() read and print a complete line directly until Enter key.',
        ],
      },
      {
        code: `char ch[100];\ngets(ch);  // Reads spaces too!\nputs(ch);  // Prints string + newline`,
      },
    ],
  },
  {
    page: 59,
    title: 'String Handling Functions (<string.h>)',
    subtitle: '8 Essential Built-In String Functions',
    paperBg: '#fae8ee',
    accent: '#b83260',
    sections: [
      {
        heading: 'Standard <string.h> Table',
        table: {
          headers: ['Purpose', 'Function'],
          rows: [
            ['String length', 'strlen(s)'],
            ['String copy', 'strcpy(dest, src)'],
            ['String concatenate', 'strcat(s1, s2)'],
            ['String compare', 'strcmp(s1, s2)'],
            ['String reverse / dup', 'strrev(s) / strdup(s)'],
            ['Case convert', 'strupr(s) / strlwr(s)'],
          ],
        },
      },
    ],
  },
  {
    page: 60,
    title: 'Vertical Print & String Length',
    subtitle: 'Manual Loop vs strlen()',
    paperBg: '#f7f1e5',
    accent: '#a34832',
    sections: [
      {
        heading: '1. Print String Vertically',
        code: `for (int i = 0; ch[i] != '\\0'; i++)\n  printf("%c\\n", ch[i]);`,
      },
      {
        heading: '2. Find String Length (Manual vs Library)',
        code: `// Manual:\nfor (i = 0; ch[i] != '\\0'; i++);\nprintf("Length = %d", i);\n\n// Using <string.h>:\nint n = strlen(ch);`,
      },
    ],
  },
  {
    page: 61,
    title: 'Reverse & Copy a String',
    subtitle: 'Manual Loops vs strrev() & strcpy()',
    paperBg: '#fae8ee',
    accent: '#b83260',
    sections: [
      {
        heading: '1. Reverse String (e.g., RAM → MAR)',
        code: `// Library: strrev(ch); printf("%s", ch);\n// Manual:\nfor (i = 0; ch[i] != '\\0'; i++);\nfor (i--; i >= 0; i--) printf("%c", ch[i]);`,
      },
      {
        heading: '2. Copy String ch1 into ch2',
        code: `// Library: strcpy(ch2, ch1);\n// Manual:\nfor (i = 0; ch1[i]; i++) ch2[i] = ch1[i];\nch2[i] = '\\0';`,
      },
    ],
  },
  {
    page: 62,
    title: 'Search Character & Concatenate Strings',
    subtitle: 'Finding Position & Joining Two Strings',
    paperBg: '#f7f1e5',
    accent: '#a34832',
    sections: [
      {
        heading: '1. Search Character in String',
        code: `int pos = 0;\nfor (int i = 0; ch[i]; i++) {\n  if (ch[i] == key) { pos = i + 1; break; }\n}\nif (pos == 0) printf("Not found");\nelse printf("Found at pos %d", pos);`,
      },
      {
        heading: '2. Concatenate ch1 + ch2 into ch3',
        code: `// RAM + SHAM → RAMSHAM\nstrcat(ch1, ch2);`,
      },
    ],
  },
  {
    page: 63,
    title: 'String Concatenation & Lower → Upper',
    subtitle: 'ASCII -32 Trick vs strupr()',
    paperBg: '#fae8ee',
    accent: '#b83260',
    sections: [
      {
        heading: 'Convert Lowercase to Uppercase',
        code: `// Manual (ASCII 'a'=97, 'A'=65 => diff 32):\nfor (int i = 0; ch[i]; i++) {\n  if (ch[i] >= 'a' && ch[i] <= 'z')\n    ch[i] = ch[i] - 32;\n}\n// Library: printf("%s", strupr(ch));`,
      },
    ],
  },
  {
    page: 64,
    title: 'Upper → Lower & Count Vowels/Consonants',
    subtitle: 'ASCII +32 Trick vs strlwr()',
    paperBg: '#f7f1e5',
    accent: '#a34832',
    sections: [
      {
        heading: '1. Uppercase to Lowercase',
        code: `if (ch[i] >= 'A' && ch[i] <= 'Z')\n  ch[i] = ch[i] + 32; // or strlwr(ch);`,
      },
      {
        heading: '2. Count Vowels & Consonants',
        code: `for (int i = 0; ch[i]; i++) {\n  char c = ch[i];\n  if (c=='a'||c=='e'||c=='i'||c=='o'||c=='u')\n    vowel++;\n  else cons++;\n}`,
      },
    ],
  },
  {
    page: 65,
    title: 'Compare Two Strings (Case-Insensitive)',
    subtitle: 'Manual Character-by-Character Check',
    paperBg: '#fae8ee',
    accent: '#b83260',
    sections: [
      {
        heading: 'Manual String Equality Check',
        code: `int flag = 0;\nfor (int i = 0; ch1[i]; i++) {\n  if (ch1[i]==ch2[i] || ch1[i]==ch2[i]-32 || ch1[i]==ch2[i]+32)\n    flag++;\n  else { printf("Different"); break; }\n}\nif (flag == len) printf("Both are Same");`,
      },
    ],
  },
  {
    page: 66,
    title: 'strcmp() & String Triangle Pattern',
    subtitle: 'strcmp Returns 0 When Equal',
    paperBg: '#f7f1e5',
    accent: '#a34832',
    sections: [
      {
        heading: '1. Using strcmp(s1, s2)',
        code: `int n = strcmp(ch1, ch2);\nif (n == 0) printf("Both are Same");\nelse printf("Both are Different");`,
      },
      {
        heading: '2. TEMPLE Pattern',
        code: `char ch[] = "TEMPLE";\nfor (int i = 0; ch[i]; i++) {\n  for (int j = 0; j <= i; j++) printf("%c ", ch[j]);\n  printf("\\n");\n} // T / T E / T E M / ...`,
      },
    ],
  },
  {
    page: 67,
    title: 'Introduction to Functions in C',
    subtitle: 'Predefined vs User-Defined · 3 Core Parts',
    paperBg: '#e6f0fb',
    accent: '#1d5fa3',
    sticker: { label: 'MODULAR', sub: 'DECL·CALL·DEF', tip: 'Every user-defined function has 3 parts: Declaration (above main), Call (inside main), Definition (outside main).' },
    sections: [
      {
        heading: 'Types of Functions',
        bullets: [
          'Predefined Functions: Defined in headers (printf/scanf in stdio.h, strlen in string.h, pow/cos in math.h).',
          'User-Defined Functions: Written by the programmer to perform a specific task.',
        ],
      },
      {
        heading: 'Declaration & Call Syntax',
        code: `// Declaration (above main):\nReturnType func_name(Datatype, Datatype);\n\n// Function Call (inside main):\nresult = func_name(actual_params);`,
      },
    ],
  },
  {
    page: 68,
    title: 'Function Definition Rules',
    subtitle: 'Return Types & Argument Handling',
    paperBg: '#e3f4f4',
    accent: '#187575',
    sections: [
      {
        heading: 'Definition Syntax (Outside main)',
        code: `ReturnType func_name(Formal_Parameters) {\n  // Logic statements\n  return value;\n}`,
      },
      {
        heading: 'Important Rules',
        bullets: [
          'Without return type → write void (no output variable needed in main).',
          'With return type → return a value and capture it in main.',
          'Without argument → read input inside the function definition.',
          'With argument → read input in main and pass to formal parameters.',
        ],
      },
    ],
  },
  {
    page: 69,
    title: 'Benefits of Functions & Add Example',
    subtitle: 'Actual vs Formal Parameters',
    paperBg: '#e6f0fb',
    accent: '#1d5fa3',
    sections: [
      {
        heading: '5 Key Benefits',
        bullets: [
          '1. Modularization (splits big task into smaller tasks)',
          '2. Easy to read  3. Easy to debug  4. Easy to modify',
          '5. Avoids repeating code & gives better memory utilization.',
        ],
      },
      {
        heading: 'Complete Add Function Example',
        code: `int add(int, int);        // Declaration\nvoid main() {\n  int sum = add(a, b);    // Call (Actual: a, b)\n}\nint add(int x, int y) {   // Def (Formal: x, y)\n  return x + y;\n}`,
      },
    ],
  },
  {
    page: 70,
    title: '4 Ways to Define a Function (Part 1)',
    subtitle: 'Without Return Type (void)',
    paperBg: '#e3f4f4',
    accent: '#187575',
    sections: [
      {
        heading: '1. Without Return Type, Without Argument',
        code: `void add() {\n  int a, b;\n  scanf("%d%d", &a, &b);\n  printf("Sum = %d", a + b);\n}`,
      },
      {
        heading: '2. Without Return Type, With Argument',
        code: `void add(int x, int y) {\n  printf("Sum = %d", x + y);\n}`,
      },
    ],
  },
  {
    page: 71,
    title: '4 Ways to Define a Function (Part 2)',
    subtitle: 'With Return Type (int)',
    paperBg: '#e6f0fb',
    accent: '#1d5fa3',
    sections: [
      {
        heading: '3. With Return Type, Without Argument',
        code: `int add() {\n  int a, b;\n  scanf("%d%d", &a, &b);\n  return a + b;\n}`,
      },
      {
        heading: '4. With Return Type, With Argument',
        code: `int add(int x, int y) {\n  return x + y;\n}`,
      },
    ],
  },
  {
    page: 72,
    title: 'Array in Function & Recursion Intro',
    subtitle: 'A Function Calling Itself',
    paperBg: '#e3f4f4',
    accent: '#187575',
    sections: [
      {
        heading: 'What is Recursion?',
        text: 'Recursion is a powerful technique where a function calls itself inside its own body again and again until a base condition stops it.',
      },
      {
        code: `void func() {\n  // base case check\n  func(); // recursive call\n}`,
      },
      {
        tip: 'Always include a base case in recursion to avoid infinite stack overflow!',
      },
    ],
  },
  {
    page: 73,
    title: 'Recursion: Factorial & Fibonacci Series',
    subtitle: 'Classic Recursive Programs',
    paperBg: '#e6f0fb',
    accent: '#1d5fa3',
    sections: [
      {
        heading: '1. Factorial Using Recursion',
        code: `int fact(int f) {\n  if (f == 1) return 1;\n  else return (f * fact(f - 1));\n}`,
      },
      {
        heading: '2. Fibonacci Series (0, 1, 1, 2, 3, 5, 8...)',
        code: `int fib(int n) {\n  if (n == 0) return 0;\n  else if (n == 1) return 1;\n  else return fib(n - 1) + fib(n - 2);\n}`,
      },
    ],
  },
  {
    page: 74,
    title: 'Pointers in C (* and &)',
    subtitle: 'Storing the Address of Another Variable',
    paperBg: '#e9ecfc',
    accent: '#3044b5',
    sticker: { label: '*VAL &ADDR', sub: 'POINTERS', tip: '* gives the VALUE at an address; & gives the ADDRESS of a variable. Pointer size = 2B (16-bit C).' },
    sections: [
      {
        heading: 'Pointer Definition & Memory Model',
        bullets: [
          'Pointer: A variable that stores the memory address of another variable.',
          '* (prefix) → value at address (dereference)  |  & → address of variable.',
          'Whatever the datatype, a pointer allocates 2 bytes (in 16-bit C).',
        ],
      },
      {
        heading: 'Example (a = 20, b = 10)',
        code: `int a = 20, b = 10, *p1, *p2;\np1 = &a;  p2 = &b;\nint c = *p1 + *p2; // 20 + 10 = 30`,
      },
    ],
  },
  {
    page: 75,
    title: 'Pointer Arithmetic & Calculator',
    subtitle: 'Valid Operations & The /* Comment Trap',
    paperBg: '#f6efe2',
    accent: '#9c5a20',
    sections: [
      {
        heading: 'Address vs Value Operations',
        bullets: [
          'Valid on addresses: p++, p--, p1 - p2. (int p++ adds 2 bytes: 1000 → 1002).',
          'INVALID on addresses: p1 + p2, p1 * p2, p1 / p2.',
          'Valid on values: *p1 + *p2, *p1 - *p2, *p1 * *p2, (*p1) / (*p2).',
        ],
      },
      {
        tip: 'NEVER write *p1/*p2 without parentheses — /* begins a C comment! Always write (*p1)/(*p2).',
      },
    ],
  },
  {
    page: 76,
    title: 'Circle Area & Chain Pointer (**)',
    subtitle: 'Pointer to Pointer Explained',
    paperBg: '#e9ecfc',
    accent: '#3044b5',
    sections: [
      {
        heading: '1. Area & Perimeter of Circle via Pointer',
        code: `float r, *p = &r;\nfloat area = 3.14 * (*p) * (*p);\nfloat per  = 2 * 3.14 * (*p);`,
      },
      {
        heading: '2. Pointer to Pointer (Chain Pointer)',
        code: `int a = 5, *p1 = &a, **p3 = &p1;\n// p1 = 1000 (&a)  |  *p1 = 5\n// p3 = 1004 (&p1) |  **p3 = 5`,
      },
    ],
  },
  {
    page: 77,
    title: 'Parameter Passing: Call by Value',
    subtitle: 'Copies Actual Params → Originals Unchanged',
    paperBg: '#f6efe2',
    accent: '#9c5a20',
    sections: [
      {
        heading: 'Call by Value (Swap Does NOT Change main)',
        code: `void swap(int x, int y) {\n  int temp = x; x = y; y = temp;\n  printf("x=%d, y=%d", x, y); // 20, 10\n}\n// In main: a=10, b=20; swap(a, b);\n// After call: a=10, b=20 (unchanged!)`,
      },
      {
        tip: 'Actual parameters are copied into formal parameters at different memory addresses.',
      },
    ],
  },
  {
    page: 78,
    title: 'Call by Reference / Address (Swap)',
    subtitle: 'Passing &a, &b Modifies Original Variables',
    paperBg: '#e9ecfc',
    accent: '#3044b5',
    sections: [
      {
        heading: 'Call by Reference Swap Program',
        code: `void swap(int *x, int *y) {\n  int temp = *x;\n  *x = *y;\n  *y = temp;\n}\nvoid main() {\n  int a = 10, b = 20;\n  swap(&a, &b);\n  printf("a=%d, b=%d", a, b); // 20, 10!\n}`,
      },
    ],
  },
  {
    page: 79,
    title: 'Structures (struct) in C',
    subtitle: 'Heterogeneous User-Defined Datatype',
    paperBg: '#faf0d7',
    accent: '#a85a19',
    sticker: { label: 'STRUCT/JMP', sub: 'SUM vs MAX', tip: 'struct size = SUM of all members; union size = MAX member size!' },
    sections: [
      {
        heading: 'Characteristics of Structure',
        bullets: [
          'Groups multiple variables of DIFFERENT datatypes under one name.',
          'Created using the struct keyword.',
          'Total size = SUM of all member sizes (e.g., int 2B + char[10] 10B + float 4B = 16B).',
          'Access members through object using dot (.) operator.',
        ],
      },
      {
        code: `struct Student {\n  int roll;\n  char name[10];\n  float fee;\n};`,
      },
    ],
  },
  {
    page: 80,
    title: 'Structure vs Union Comparison',
    subtitle: 'Memory Allocation & Student Program',
    paperBg: '#f7e6de',
    accent: '#b54624',
    sections: [
      {
        heading: 'Structure vs Union',
        table: {
          headers: ['Feature', 'Structure', 'Union'],
          rows: [
            ['Keyword', 'struct', 'union'],
            ['Size', 'Sum of all members', 'Max member size'],
            ['Data Change', 'Change any time', 'One member at a time'],
          ],
        },
      },
      {
        code: `struct Student s;\nscanf("%s %s %d %f", s.name, s.br, &s.roll, &s.fee);`,
      },
    ],
  },
  {
    page: 81,
    title: 'Array of Structures & Union Syntax',
    subtitle: 'Storing 5 Students Together',
    paperBg: '#faf0d7',
    accent: '#a85a19',
    sections: [
      {
        heading: 'Array of 5 Student Structures',
        code: `struct Student p[5];\nfor (int i = 0; i < 5; i++)\n  scanf("%s %s %d %d", p[i].name, p[i].br, &p[i].roll, &p[i].age);`,
      },
      {
        heading: 'Union Syntax',
        code: `union union_name {\n  datatype member1;\n  datatype member2;\n};`,
      },
    ],
  },
  {
    page: 82,
    title: 'Union Example Program',
    subtitle: 'Shared Memory Behavior',
    paperBg: '#f7e6de',
    accent: '#b54624',
    sections: [
      {
        heading: 'Program for Union',
        code: `union R {\n  int a;\n  float b;\n};\nvoid main() {\n  union R var;\n  var.a = 10;\n  printf("a = %d", var.a); // 10\n  var.b = 20.5;\n  printf("b = %f", var.b); // 20.5\n}`,
      },
      {
        tip: 'Because union members share the same memory, assigning var.b overwrites var.a!',
      },
    ],
  },
  {
    page: 83,
    title: 'Jumping Statements: goto label;',
    subtitle: 'Unconditional Control Transfer',
    paperBg: '#faf0d7',
    accent: '#a85a19',
    sections: [
      {
        heading: 'How goto Works',
        text: 'The goto statement transfers program control unconditionally to a labeled position anywhere inside the same function.',
      },
      {
        heading: 'Reverse Number Using goto',
        code: `start:\n  rem = n % 10;\n  rev = rev * 10 + rem;\n  n = n / 10;\n  if (n > 0) goto start;\nprintf("Reverse = %d", rev);`,
      },
    ],
  },
  {
    page: 84,
    title: 'Jumping Statements: break;',
    subtitle: 'Immediately Terminates Loop or Switch',
    paperBg: '#f7e6de',
    accent: '#b54624',
    sections: [
      {
        heading: 'How break Works',
        bullets: [
          'Terminates the enclosing loop (for, while, do-while) or switch statement.',
          'Control jumps automatically to the first statement after the loop/switch.',
          'Useful to prevent infinite loops or stop searching once found.',
        ],
      },
      {
        code: `for (int i = 1; i > 0; i++) {\n  printf("%d ", i);\n  if (i == 10) break; // stops at 10\n}`,
      },
    ],
  },
  {
    page: 85,
    title: 'Jumping Statements: continue & return',
    subtitle: 'Skipping an Iteration & Returning Values',
    paperBg: '#faf0d7',
    accent: '#a85a19',
    sections: [
      {
        heading: '1. continue; Statement',
        text: 'Skips all remaining executable statements in the current loop iteration and immediately jumps to the next iteration (loop does NOT terminate).',
        code: `while (cond) {\n  if (skip_cond) continue;\n  // skipped when skip_cond is true\n}`,
      },
      {
        heading: '2. return value; Statement',
        text: 'Exits a user-defined function and returns a value or expression back to the caller.',
        code: `int add(int x, int y) {\n  return (x + y);\n}`,
      },
    ],
  },
];
