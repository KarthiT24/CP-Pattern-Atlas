// Zero-jargon Computer Science, Data Types, Memory & Advanced Data Structure Foundations for complete beginners

export const FOUNDATION_TRACKS = [
  'All 10 Modules',
  'Core CS & Hardware',
  'Data Types, Sizes & RAM',
  'Linear, Tree & Graph Structures',
];

export const JARGON_DICTIONARY = [
  {
    term: 'Divide & Conquer',
    plainEnglish: 'Splitting a big problem into two smaller independent halves (like Merge Sort), solving each half recursively, and combining the two solved halves into the final answer.',
    analogy: 'Sorting a huge deck of 1,000 cards by handing half to a friend, letting both of you sort 500 cards, then zipping the two sorted stacks together!',
  },
  {
    term: 'Segment Tree / Fenwick Tree (BIT)',
    plainEnglish: 'Special tree data structures that maintain an array so you can BOTH update an element AND ask for the sum/min/max of any range [L..R] in O(log N) time.',
    analogy: 'A tournament bracket where every parent stores the sum of its two teams—changing 1 player only requires updating the ~20 matches directly above them!',
  },
  {
    term: 'Trie (Prefix Tree)',
    plainEnglish: 'A tree where each edge represents a single letter (c → a → t). Words that share a prefix share the exact same path from the root, giving O(length) lookup and autocomplete.',
    analogy: 'A phone keyboard’s autocomplete menu: typing "pro" immediately narrows you into the "p → r → o" branch containing "program", "project", and "proof".',
  },
  {
    term: 'Modulo 10⁹ + 7 (1,000,000,007)',
    plainEnglish: 'A famous large prime number used in contests whenever an answer (like counting ways in DP) would exceed 64-bit integer limits. You take `% 1000000007` after additions/multiplications so numbers never overflow.',
    analogy: 'A 12-hour clock wraps around every 12 hours (modulo 12). Contest judges use a 1,000,000,007-hour clock so every intermediate number fits cleanly inside a 64-bit `long long`!',
  },
  {
    term: 'Integer Overflow',
    plainEnglish: 'When a math calculation produces a number bigger than the data type’s box can hold (like > 2.14 billion in a 32-bit int), causing the bits to wrap around into a completely wrong negative or small number!',
    analogy: 'A car odometer with 6 digits at 999,999 miles—drive 1 more mile and it wraps around to 000,000 instead of 1,000,000.',
  },
  {
    term: 'Signed vs. Unsigned',
    plainEnglish: 'Signed types reserve 1 bit for +/- sign so they store both negative and positive numbers. Unsigned types use all bits for magnitude (0 and positives only), doubling the max positive range.',
    analogy: 'Signed = a thermometer measuring -50°C to +50°C. Unsigned = a ruler measuring 0 cm to 100 cm (Watch out: 0 - 1 on an unsigned type wraps around to 4.29 billion!).',
  },
  {
    term: 'Root, Leaf & Subtree (Trees)',
    plainEnglish: 'In CS, trees are drawn upside-down! The Root is the single starting node at the very top (no parent). A Leaf is a node at the bottom with zero children. A Subtree is any node plus all of its descendants below it.',
    analogy: 'A company org chart: CEO at the top = Root, interns with no direct reports = Leaves, and VP of Engineering + their entire department = a Subtree.',
  },
  {
    term: 'Vertices (V), Edges (E) & DAG (Graphs)',
    plainEnglish: 'Vertices are the dots/nodes (cities, users, tasks) and Edges are the connecting lines (roads, friendships, prerequisites). A DAG (Directed Acyclic Graph) has one-way arrows and zero loops.',
    analogy: 'College course prerequisites form a DAG: Math 101 → Math 201 → Algorithms (one-way arrows, and you can never loop back to require Algorithms before Math 101!).',
  },
  {
    term: 'Adjacency List vs. Adjacency Matrix',
    plainEnglish: 'Two ways to store a graph in RAM. An Adjacency List gives each node a short list of only its actual neighbors (O(V + E) memory). An Adjacency Matrix builds a giant V × V grid of 0s and 1s for every possible pair (O(V²) memory).',
    analogy: 'Adjacency List = your phone’s Contacts list (only stores the 150 people you know). Adjacency Matrix = an 8-billion-row spreadsheet marking YES/NO for every human on Earth!',
  },
  {
    term: 'Priority Queue (Binary Heap)',
    plainEnglish: 'A smart bag of numbers stored inside an array-backed Binary Tree that ALWAYS keeps the largest (Max-Heap) or smallest (Min-Heap) item right at the top in O(1) time, with O(log N) insert/remove.',
    analogy: 'An Emergency Room triage line: instead of first-come-first-served, the patient with the highest urgency is always treated next.',
  },
  {
    term: 'Subarray vs. Subsequence',
    plainEnglish: 'A Subarray is an unbroken slice of neighbors (like [2, 3, 4] in [1, 2, 3, 4, 5]). A Subsequence lets you skip elements as long as you keep their left-to-right order (like [1, 3, 5]).',
    analogy: 'Subarray = consecutive train cars coupled together. Subsequence = picking your favorite songs from an album in order.',
  },
  {
    term: 'Monotonic',
    plainEnglish: 'Moving in only one direction—either never decreasing (always going up/flat) or never increasing (always going down/flat).',
    analogy: 'Your age is monotonic (it only goes up!). Outside temperature is NOT monotonic (it goes up and down).',
  },
  {
    term: 'In-Place (O(1) Extra Space)',
    plainEnglish: 'Rearranging data directly inside the original array using only a couple of helper variables, instead of creating a brand-new copy array.',
    analogy: 'Organizing books on the shelf you already have instead of buying a second bookshelf.',
  },
  {
    term: 'Loop Invariant',
    plainEnglish: 'A rule or guarantee that stays 100% true before and after every single step of a loop.',
    analogy: 'When sorting cards in your left hand, the "invariant" is that the cards in your left hand are always in sorted order after each pick.',
  },
  {
    term: 'Amortized O(1) / O(N)',
    plainEnglish: 'Even if one occasional step does multiple operations (like resizing a dynamic array or an inner while-loop), the TOTAL work across all N steps averages out to a small constant per step.',
    analogy: 'Buying a $365 annual bus pass costs $365 on Day 1, but averaged over 365 days it is just $1 per day!',
  },
  {
    term: 'TLE & MLE (Time / Memory Limit Exceeded)',
    plainEnglish: 'TLE means your code took longer than ~1–2 seconds (~10⁸ operations). MLE means your arrays/objects used more RAM than allowed (usually 256 MB or 512 MB).',
    analogy: 'TLE = running out of time before the exam bell rings. MLE = running out of scratch paper on your desk!',
  },
  {
    term: 'Pointer / Index',
    plainEnglish: 'Just a variable (like L = 0 or R = 5, or a 64-bit memory address like 0x7ff0) that remembers WHICH slot number or locker in RAM we are currently looking at.',
    analogy: 'Your bookmark in a book—it is not the page itself, it just tells you which page number to open.',
  },
  {
    term: 'Memoization / DP',
    plainEnglish: 'Writing down the answer to a sub-problem in a notebook (array/table) the first time you solve it, so you never have to re-calculate it again.',
    analogy: 'If someone asks you 37 × 24 and you calculate 888, you write 888 on a sticky note. If they ask again 5 seconds later, you just read the note in 0.1 seconds!',
  },
];

export const FOUNDATIONS_MODULES = [
  {
    id: 'how-computers-think',
    stepNumber: '01',
    track: 'Core CS & Hardware',
    title: 'Coding Basics & How a Computer Thinks',
    subtitle: 'What code actually is, why computers use 0s and 1s, and the Fetch → Decode → Execute heartbeat',
    badge: 'Zero Prerequisites',
    simulatorType: 'binary-cpu',
    realWorldAnalogy:
      'Think of a computer CPU as the world’s fastest, most literal chef. This chef can perform 3 billion instructions per second, but does NOT understand vague English like "make it taste good." Coding is simply writing a crystal-clear, step-by-step recipe using 4 basic actions: Store a value (Variable), Compare values (If/Else), Repeat steps (Loop), and Jump to a sub-recipe (Function).',
    keyConcepts: [
      {
        title: 'Why 0s and 1s (Bits & Bytes)?',
        explanation:
          'Inside a computer chip are billions of microscopic electrical switches (transistors). A switch only has two reliable states: OFF (0) and ON (1). 1 switch = 1 Bit. A group of 8 switches = 1 Byte (2⁸ = 256 possible patterns, e.g., 65 or "A" is 01000001).',
      },
      {
        title: 'The 4 Building Blocks of ALL Code',
        explanation:
          'Every algorithm—from Two Pointers to Graph Shortest Paths—is built from just 4 primitives: (1) Variables (labeled boxes in memory), (2) Conditionals (if/else forks in the road), (3) Loops (while/for repeating steps), and (4) Functions (reusable mini-machines).',
      },
      {
        title: 'The CPU Instruction Cycle (Fetch → Decode → Execute)',
        explanation:
          'The CPU has tiny ultra-fast scratchpads called Registers. Billions of times per second, it (1) Fetches the next instruction from RAM, (2) Decodes what operation is requested (like ADD or COMPARE), and (3) Executes it in the Arithmetic Logic Unit (ALU).',
      },
    ],
    confidenceQuiz: {
      question: 'Why can a computer execute a loop of 100,000 additions in 0.001 seconds, yet fail if our instructions are slightly ambiguous?',
      options: [
        { id: 'a', text: 'Because the CPU is a literal state machine that executes billions of exact binary switch flips per second, with zero guessing.', correct: true },
        { id: 'b', text: 'Because computers only understand Python and ignore C++.', correct: false },
        { id: 'c', text: 'Because RAM deletes instructions randomly.', correct: false },
      ],
      successMessage:
        'Exactly! You already understand the fundamental mindset of programming: breaking a goal down into unambiguous, bite-sized steps.',
    },
  },
  {
    id: 'coding-syntax-basics',
    stepNumber: '02',
    track: 'Core CS & Hardware',
    title: 'First Lines of Code: Variables, Loops, Functions & Fast I/O',
    subtitle: 'Zero-to-code side-by-side in C++, Python & Java — step through live variables, if/else branches, loops, and contest I/O',
    badge: 'Day-1 Coding Lab',
    simulatorType: 'coding-syntax',
    realWorldAnalogy:
      'Learning your first programming language is just like learning 4 road signs! A VARIABLE (`sum = 0`) is a whiteboard where you write and update numbers. An IF/ELSE statement is a fork in the road ("If raining → take umbrella, else → sunglasses"). A LOOP (`for` / `while`) is a treadmill repeating the exact same move N times without rewriting it. And a FUNCTION is a microwave button—press `add(3, 5)` anytime to run a saved mini-recipe!',
    keyConcepts: [
      {
        title: 'Variables, Assignment (`=`) vs. Comparison (`==`)',
        explanation:
          'One of the first surprises for beginners: a single `=` means "STORE the right side into the left box" (`x = x + 5` updates `x`!). Double `==` means "ASK a true/false question: are these equal?" (`if (x == 10)`).',
      },
      {
        title: 'Loops (`for` vs `while`) & Boundary Safety',
        explanation:
          'Use a `for` loop when you know how many steps to take (`for i from 0 to N - 1`—remember arrays start at index 0 and end at `N - 1`!). Use a `while` loop when you stop based on a changing condition (like `while (L < R)` in Two Pointers or `while (!q.empty())` in BFS!).',
      },
      {
        title: 'Contest Fast I/O (Reading & Printing Quickly)',
        explanation:
          '• C++: Add `ios::sync_with_stdio(false); cin.tie(nullptr);` at the top of `main()`, and print `"\\n"` instead of `endl` (which flushes the buffer slowly!).\n• Python: Use `sys.stdin.read().split()` for 100k+ inputs.\n• Java: Use `BufferedReader` + `StringTokenizer` + `StringBuilder` instead of slow `Scanner`!',
      },
    ],
    confidenceQuiz: {
      question: 'An array `arr` has length `N = 5` (`[10, 20, 30, 40, 50]`). What are the valid index numbers, and why should a C++ loop use `i < n` instead of `i <= n`?',
      options: [
        { id: 'a', text: 'Valid indices are 0, 1, 2, 3, 4 (`0` to `N - 1`). Using `i <= n` tries to read `arr[5]`, which is out-of-bounds memory!', correct: true },
        { id: 'b', text: 'Arrays always start at index 1 and end at index N + 1.', correct: false },
        { id: 'c', text: 'Loops can only run up to index 2.', correct: false },
      ],
      successMessage:
        'Boom! Mastering 0-based indexing (`0 .. N-1`) prevents the #1 beginner crash (Index Out of Bounds / Segfault)!',
    },
  },
  {
    id: 'datatypes-and-sizes',
    stepNumber: '03',
    track: 'Data Types, Sizes & RAM',
    title: 'Data Types, Bit Sizes, Ranges & Overflow',
    subtitle: 'How much RAM each variable uses (1B to 8B), max number limits (10⁹ vs 10¹⁸), float traps, and stopping Integer Overflow',
    badge: 'Must-Know for Contests',
    simulatorType: 'datatypes-sizes',
    realWorldAnalogy:
      'Think of Data Types as shipping boxes of fixed sizes! A 1-Byte `char` is a ring box (holds up to 127). A 4-Byte `int` is a shoebox (holds numbers up to ~2.14 billion, or 2×10⁹). An 8-Byte `long long` is a giant moving crate (holds numbers up to ~9.22 quintillion, or 9×10¹⁸). If you multiply two 100,000s (which equals 10 billion) and try to cram it into a 4-Byte `int` shoebox, the box bursts and wraps around into garbage—that is INTEGER OVERFLOW!',
    keyConcepts: [
      {
        title: 'Exact Byte Sizes & The Golden 10⁹ vs 10¹⁸ Rule',
        explanation:
          '• `bool` / `char`: 1 Byte (8 bits) → true/false or ASCII -128..127\n• `int` (C++/Java): 4 Bytes (32 bits) → ±2.14 × 10⁹ (safe up to ~10⁹)\n• `long long` (C++) / `long` (Java): 8 Bytes (64 bits) → ±9.22 × 10¹⁸ (safe up to ~10¹⁸)\n• Python `int`: Arbitrary precision (28+ Bytes)—never overflows, auto-expands in RAM!',
      },
      {
        title: 'The #1 Silent Bug: `int * int` Overflow & Unsigned Traps',
        explanation:
          'In C++ and Java, if `int a = 100000, b = 100000;`, writing `long long ans = a * b;` STILL OVERFLOWS! Why? Because `a * b` is computed inside a 32-bit `int` box BEFORE copying into `ans`! Fix: write `1LL * a * b` (or `(long) a * b`). Also beware `unsigned` types (`size_t`): `0u - 1` wraps around to +4,294,967,295!',
      },
      {
        title: 'Floating-Point Precision (`float` vs `double`)',
        explanation:
          '`float` (4 Bytes) only keeps ~7 accurate decimal digits—never use it in contests! Always use `double` (8 Bytes, ~15–17 digits) or `long double`. Because binary fractions cannot represent `0.1` cleanly (`0.1 + 0.2 = 0.30000000000000004`), compare floats using `abs(a - b) < 1e-9` instead of `a == b`!',
      },
    ],
    confidenceQuiz: {
      question: 'A problem states: "Array has N = 100,000 elements, and each element A[i] can be up to 10⁹. Find the sum of all elements." Which type MUST store the sum in C++/Java?',
      options: [
        { id: 'a', text: '64-bit `long long` (C++) / `long` (Java), because the max sum is 10⁵ × 10⁹ = 10¹⁴, which easily exceeds 32-bit `int` (~2.14 × 10⁹)!', correct: true },
        { id: 'b', text: '32-bit `int` (4 Bytes), because 10¹⁴ fits inside 2.14 billion.', correct: false },
        { id: 'c', text: '1-Byte `char`, because sums only take 8 bits.', correct: false },
      ],
      successMessage:
        'Spot on! Checking max possible answer against 2×10⁹ saves you from 90% of "Wrong Answer on Test 12" bugs!',
    },
  },
  {
    id: 'compiler-vs-interpreter',
    stepNumber: '04',
    track: 'Core CS & Hardware',
    title: 'Compiler vs. Interpreter (How Code Runs)',
    subtitle: 'How human-readable C++, Python, and Java turn into 0s and 1s the CPU can execute',
    badge: 'Language Internals',
    simulatorType: 'compiler-interpreter',
    realWorldAnalogy:
      'Imagine you wrote a cookbook in English, and a French chef needs to cook from it. A COMPILER (like C++ or Rust) translates the ENTIRE book into French ahead of time and prints a finished French book—the chef can now cook at lightning speed! An INTERPRETER (like Python or JavaScript) sits next to the chef and translates one line at a time out loud while the chef is cooking—you can start immediately without waiting for the whole book to print, but every step inside a loop is slower!',
    keyConcepts: [
      {
        title: 'Compiled Languages (C, C++, Rust, Go)',
        explanation:
          'Before your program runs, the Compiler scans your entire source code, checks for type/syntax errors, optimizes loops, and outputs a standalone Machine Code binary (.exe). In Competitive Programming, C++ is loved because compiled machine code runs 10x–50x faster than interpreted code!',
      },
      {
        title: 'Interpreted Languages (Python, JavaScript, Ruby)',
        explanation:
          'No separate compilation step! The Interpreter reads and executes your code line-by-line (via internal bytecode). If there is a typo on Line 50, Lines 1–49 will still run before crashing at Line 50. Great for rapid prototyping and clean syntax.',
      },
      {
        title: 'The Hybrid JIT Approach (Java, C#)',
        explanation:
          'Java compiles your code halfway into platform-independent "Bytecode" (.class), and then the Java Virtual Machine (JVM) uses a Just-In-Time (JIT) compiler to turn hot loops into native machine code while the program runs!',
      },
    ],
    confidenceQuiz: {
      question: 'Suppose you have a syntax/type error on Line 90 of a 100-line program. What happens in C++ (Compiled) vs Python (Interpreted)?',
      options: [
        { id: 'a', text: 'C++ refuses to build and catches the error BEFORE running Line 1; Python may run Lines 1–89 first and crash when it reaches Line 90.', correct: true },
        { id: 'b', text: 'Both languages ignore the error and guess what you meant.', correct: false },
        { id: 'c', text: 'Python translates the whole file into a .exe binary before running Line 1.', correct: false },
      ],
      successMessage:
        'Boom! You now know the exact difference between Compile-Time errors and Run-Time errors!',
    },
  },
  {
    id: 'os-processes-threads',
    stepNumber: '05',
    track: 'Core CS & Hardware',
    title: 'Operating System (OS), Processes & Threads',
    subtitle: 'How the OS juggles 100 apps at once, manages CPU cores, and prevents programs from crashing each other',
    badge: 'System Architecture',
    simulatorType: 'os-scheduler',
    realWorldAnalogy:
      'If the CPU is the kitchen stove and RAM is the countertop, the Operating System (Windows, Linux, macOS) is the Head Kitchen Manager. Each running app (like Chrome or your C++ program) is a separate restaurant order called a PROCESS with its own private counter space. Inside a Process, THREADS are individual workers sharing that same counter space to get the order done faster!',
    keyConcepts: [
      {
        title: 'What is a Process vs. a Thread?',
        explanation:
          'A Process is an isolated running program with its own private virtual memory space (if one process crashes, others stay safe). A Thread is a lightweight path of execution inside a process—multiple threads share the same memory, which is fast but requires care so two threads do not overwrite the same variable simultaneously (Race Condition).',
      },
      {
        title: 'Context Switching & Time Slicing',
        explanation:
          'How can a 4-core CPU run 200 programs "at the same time"? The OS scheduler gives Process A 2 milliseconds on a core, saves its CPU registers, switches to Process B for 2 milliseconds, and repeats so fast that to human eyes everything runs simultaneously!',
      },
      {
        title: 'Kernel Mode vs. User Mode (System Calls)',
        explanation:
          'Your code runs in restricted "User Mode" so it cannot accidentally wipe the hard drive. Whenever your code wants to read input (`cin`/`input()`), print to screen (`cout`/`print`), or allocate memory, it asks the OS Kernel via a System Call (`syscall`). Tip: This is why fast I/O (`ios::sync_with_stdio(false)`) matters in C++ contests!',
      },
    ],
    confidenceQuiz: {
      question: 'Why does printing 100,000 lines one-by-one without buffering slow down a competitive programming solution?',
      options: [
        { id: 'a', text: 'Each unbuffered print triggers an expensive OS System Call (switching from User Mode to Kernel Mode). Buffering batches them into a few calls!', correct: true },
        { id: 'b', text: 'Because the monitor runs out of pixels.', correct: false },
        { id: 'c', text: 'Because printing uses the GPU instead of the CPU.', correct: false },
      ],
      successMessage:
        'Spot on! That is the exact reason competitive programmers use fast I/O or "\\n" instead of std::endl!',
    },
  },
  {
    id: 'memory-stack-vs-heap',
    stepNumber: '06',
    track: 'Data Types, Sizes & RAM',
    title: 'Memory Allocation: RAM, Stack vs. Heap & Pointers',
    subtitle: 'Where your variables, arrays, pointers, and recursive function calls actually live inside RAM',
    badge: 'Crucial for DSA',
    simulatorType: 'memory-allocator',
    realWorldAnalogy:
      'Think of RAM as a giant street of numbered byte-sized mailboxes (Addresses 0, 1, 2...). Your program splits its memory into two main zones: The STACK is like a neat stack of scratchpad sticky notes on your desk—every time you call a function, a new note is placed on top for its local variables, and when the function finishes, the note is instantly tossed! The HEAP is a giant storage warehouse down the hall where you request large, dynamic lockers (like `vector<int>(100000)` or tree nodes) and hold an 8-byte address ticket (a POINTER) on your Stack!',
    keyConcepts: [
      {
        title: 'The Call Stack (Fast, Automatic, Limited Size)',
        explanation:
          'Stores local variables (`int L = 0, R = n - 1`) and tracks which function called which. Allocation takes 1 CPU instruction (moving the stack pointer). However, the Stack has a strict size limit (typically 1 MB – 8 MB). Calling a recursive function 1,000,000 levels deep overflows the Stack → STACK OVERFLOW!',
      },
      {
        title: 'The Heap & 64-Bit Pointers (Dynamic, Huge)',
        explanation:
          'Large dynamic structures (`vector`, `List`, `HashMap`, Tree/Graph nodes) live on the Heap (up to hundreds of MBs). On modern 64-bit computers, every Pointer / Reference itself takes 8 Bytes of RAM just to store a memory address!',
      },
      {
        title: 'Why Contiguous Arrays Are So Fast (CPU Cache Locality)',
        explanation:
          'In an Array (`vector` / `int[]`), 4-byte `int`s sit side-by-side at addresses `100, 104, 108, 112...`. When the CPU reads index 0, it pre-loads the next 64 bytes (16 ints!) into ultra-fast L1 Cache! Chasing scattered Heap pointers (like Linked Lists) misses the cache and runs slower.',
      },
    ],
    confidenceQuiz: {
      question: 'What causes a "Stack Overflow" error when running a recursive DFS on a deep tree or graph of 500,000 nodes?',
      options: [
        { id: 'a', text: 'Each nested function call pushes a new stack frame onto the limited Call Stack before earlier calls return, exceeding the Stack limit.', correct: true },
        { id: 'b', text: 'Your hard drive is full of files.', correct: false },
        { id: 'c', text: 'You used an iterative while-loop instead of recursion.', correct: false },
      ],
      successMessage:
        'Nailed it! Visualizing Stack frames pushing and popping makes recursion, trees, and iterative BFS/DFS crystal clear.',
    },
  },
  {
    id: 'linear-and-hash-ds',
    stepNumber: '07',
    track: 'Linear, Tree & Graph Structures',
    title: 'Core Data Structures: Arrays, Lists, Stacks, Queues & Hash Maps',
    subtitle: 'How fundamental containers organize data in memory, their byte overhead, and when each gives O(1) superpower speed',
    badge: 'DSA Building Blocks',
    simulatorType: 'linear-ds',
    realWorldAnalogy:
      'Data structures are just specialized organizers for your tools! An ARRAY is a numbered pillbox (instant jump to slot #7, hard to squeeze a new slot in the middle). A LINKED LIST is a treasure hunt where each clue holds an arrow to the next hiding spot. A STACK is a stack of cafeteria trays (Last-In, First-Out). A QUEUE is a coffee shop line (First-In, First-Out). A HASH MAP is a coat-check counter that turns your name directly into a locker number in O(1) time!',
    keyConcepts: [
      {
        title: 'Dynamic Arrays (`vector` / `ArrayList` / Python `list`) vs. Linked Lists',
        explanation:
          'Dynamic Arrays give O(1) instant random access (`arr[i]`) and O(1) amortized append at the end (doubling capacity when full), using just 4 bytes per `int`. Linked Lists store scattered nodes (`value` + 8-byte `next` pointer = 16–24 bytes per node!): O(1) insert/delete if you already hold the node, but O(N) slow scan to reach index `i`.',
      },
      {
        title: 'Stacks (LIFO), Queues (FIFO) & Deques',
        explanation:
          '• Stack (LIFO): `push` & `pop` at the top in O(1). Powers Undo buttons, recursion, DFS, and Monotonic Stacks!\n• Queue (FIFO): `push` at back, `pop` from front in O(1). Powers fair scheduling and Graph/Tree BFS!\n• Deque (Double-Ended Queue): O(1) push & pop at BOTH front and back!',
      },
      {
        title: 'Hash Maps & Hash Sets (`unordered_map` / `dict` / `HashMap`)',
        explanation:
          'A **Hash Function** scrambles any key (like `"alice"` or `10⁹`) into an array bucket index in **O(1) average time**! Beware: if many keys land in the same bucket (**Hash Collision**), worst-case can degrade to O(N)—in C++ contests, `std::map` (O(log N) balanced tree) or a custom hash avoids anti-hash tests.',
      },
    ],
    confidenceQuiz: {
      question: 'You need to repeatedly add new items at the back AND remove the oldest item from the front in O(1) time (like level-by-level BFS). Which structure is built for this?',
      options: [
        { id: 'a', text: 'A Queue / Deque (`std::queue` / `collections.deque` / `ArrayDeque`), which gives O(1) enqueue at back and O(1) dequeue from front!', correct: true },
        { id: 'b', text: 'Calling `arr.erase(arr.begin())` / `list.pop(0)` on a regular array, which shifts all N remaining items in O(N) time.', correct: false },
        { id: 'c', text: 'A single integer variable.', correct: false },
      ],
      successMessage:
        'Awesome! Knowing that `pop(0)` on an array is O(N) while `deque.popleft()` is O(1) prevents countless TLE bugs!',
    },
  },
  {
    id: 'advanced-trees-foundations',
    stepNumber: '08',
    track: 'Linear, Tree & Graph Structures',
    title: 'Advanced Foundations I: Trees, BSTs, Heaps & Tries',
    subtitle: 'Understanding hierarchical nodes from scratch: Root, Leaves, Traversals, Binary Search Trees, Heaps, Tries & Segment Trees',
    badge: 'Zero-Fear Advanced DS',
    simulatorType: 'trees-visualizer',
    realWorldAnalogy:
      'Never feel intimidated by Trees—you already use one every day! The folders on your laptop (`C:/` → `Users` → `Desktop` → `Photos`) and a company org chart (CEO → Managers → Team Leads) are **Trees**! Computer scientists simply draw trees **upside-down**: the single starting node at the top is the **Root**, arrows point down to **Children**, and nodes at the bottom with no children are **Leaves**. There are NEVER any loops, and a Tree with N nodes ALWAYS has exactly N − 1 edges!',
    keyConcepts: [
      {
        title: 'Binary Trees, Traversals & Binary Search Trees (BST)',
        explanation:
          'In a **Binary Tree**, each node has at most 2 children (`left` and `right`). A **Binary Search Tree (BST)** adds one magic rule: **Left Subtree < Node < Right Subtree**—letting you search, insert, or delete in **O(log N)** steps (when balanced, like C++ `std::set`/`map` or Java `TreeSet`)! Visiting all nodes in **Inorder (Left → Node → Right)** prints a BST in 100% sorted order!',
      },
      {
        title: 'Binary Heaps (Priority Queues) — A Tree Inside an Array!',
        explanation:
          'A **Max-Heap** (or Min-Heap) is a complete binary tree where every parent is ≥ its children, so the maximum element is ALWAYS at the Root (`index 0`) in O(1)! Even better: it needs zero pointers! It packs cleanly into a flat array where node `i`’s children sit at `2*i + 1` and `2*i + 2`, and its parent sits at `(i - 1) / 2`!',
      },
      {
        title: 'Bonus Super-Trees: Tries (Prefix Trees) & Segment Trees',
        explanation:
          '• **Trie**: A tree where each edge is a character (`c → a → t`), letting phone keyboards autocomplete prefixes of length L in O(L) time!\n• **Segment Tree / Fenwick Tree**: Splits an array into halves like a tournament bracket so each parent stores the sum/min/max of its range—answering BOTH live updates and range queries in **O(log N)**!',
      },
    ],
    confidenceQuiz: {
      question: 'How many edges does ANY valid Tree with N = 100 nodes have, and what order does an Inorder Traversal (Left → Root → Right) produce on a Binary Search Tree?',
      options: [
        { id: 'a', text: 'Exactly N − 1 = 99 edges, and Inorder Traversal visits all values in sorted ascending order!', correct: true },
        { id: 'b', text: '10,000 edges with cycles, and random unsorted order.', correct: false },
        { id: 'c', text: '0 edges, because trees cannot connect nodes.', correct: false },
      ],
      successMessage:
        'You just mastered core Tree theory! Trees are simply clean, loop-free hierarchies where recursion naturally shines.',
    },
  },
  {
    id: 'advanced-graphs-foundations',
    stepNumber: '09',
    track: 'Linear, Tree & Graph Structures',
    title: 'Advanced Foundations II: Graphs, DAGs & Representations',
    subtitle: 'Vertices, Edges, Directed vs. Undirected, Weighted Networks, and Adjacency List vs. Matrix memory trade-offs',
    badge: 'Zero-Fear Advanced DS',
    simulatorType: 'graphs-visualizer',
    realWorldAnalogy:
      'If a Tree is a strict family tree with no loops, a **Graph** is Google Maps or Instagram! Any dot (**Vertex / Node, V**) can connect to any other dot via a line (**Edge, E**). Cities connected by highways, airports connected by flights with ticket prices, web pages linked by URLs, and grid mazes are ALL Graphs! In fact, a Tree is just a special connected Graph with zero cycles!',
    keyConcepts: [
      {
        title: 'The 4 Flavors of Graphs You Will Meet',
        explanation:
          '• **Undirected**: Two-way roads (`A — B`, like Facebook friends).\n• **Directed**: One-way arrows (`A → B`, like Twitter follows or course prerequisites).\n• **Unweighted vs. Weighted**: Equal hops (use **BFS** for shortest path!) vs. edges with costs/distances (use **Dijkstra** for cheapest path!).\n• **DAG (Directed Acyclic Graph)**: One-way arrows with NO loops—perfect for **Topological Sort** & DP!',
      },
      {
        title: 'Adjacency List vs. Adjacency Matrix (Crucial RAM Math!)',
        explanation:
          'How do we store a Graph of V = 100,000 cities and E = 200,000 roads in code?\n• **Adjacency List (`vector<int> adj[V]`)**: Each node stores a short dynamic array of ONLY its actual neighbors → **O(V + E) RAM (~3 MB)** ✅ Contest Standard!\n• **Adjacency Matrix (`int mat[V][V]`)**: A V × V table of 0s and 1s → `10⁵ × 10⁵ × 4B = 40 GB RAM` ❌ Instant Crash (MLE)! Only use Matrices when V ≤ 1,000.',
      },
      {
        title: 'Implicit Grid Graphs (2D Matrices ARE Graphs!)',
        explanation:
          'Many contest problems never say the word "Graph"—they give you a 2D grid of `"."` (land) and `"#"` (water/walls)! Every cell `(r, c)` is secretly a Vertex with up to 4 neighbors `(r±1, c)` and `(r, c±1)`. Running BFS or DFS with a `visited` array solves island & maze problems effortlessly!',
      },
    ],
    confidenceQuiz: {
      question: 'A contest problem gives you V = 100,000 cities and E = 150,000 bidirectional roads. How should you represent this graph in memory, and why?',
      options: [
        { id: 'a', text: 'An Adjacency List (`adj[u].push_back(v)` and `adj[v].push_back(u)`), because it uses O(V + E) ≈ a few megabytes, whereas a 10⁵ × 10⁵ Adjacency Matrix would exceed RAM limits!', correct: true },
        { id: 'b', text: 'A 100,000 × 100,000 Adjacency Matrix, because 10¹⁰ integers take 0 bytes.', correct: false },
        { id: 'c', text: 'Graphs with 100,000 nodes cannot be stored in any programming language.', correct: false },
      ],
      successMessage:
        'Bravo! You now understand Graphs, how they live in RAM, and how to pick the exact right representation in seconds!',
    },
  },
  {
    id: 'big-o-and-constraints',
    stepNumber: '10',
    track: 'Data Types, Sizes & RAM',
    title: 'Big-O Complexity: The 1-Second & 256-MB Contest Rules',
    subtitle: 'How to read problem constraints (N ≤ 10⁵, Memory ≤ 256 MB) and deduce the exact algorithm before writing code',
    badge: 'Secret Weapon',
    simulatorType: 'big-o-race',
    realWorldAnalogy:
      'Big-O does not measure time in seconds—it measures how the number of steps GROWS when the input size N gets bigger! Imagine finding a name in a phonebook of N pages: checking every page from page 1 is O(N) (if the book doubles in size, work doubles). Ripping the phonebook in half each time (Binary Search) is O(log N)—even for 1,000,000 pages, you only rip it in half 20 times!',
    keyConcepts: [
      {
        title: 'The Golden 10⁸ Operations / Second Rule (Time Limit)',
        explanation:
          'Online judges (LeetCode, Codeforces, CSES) allow roughly 10⁸ (100,000,000) simple operations per 1.0 second. So if a problem says N ≤ 10⁵ (100,000), an O(N²) nested loop does (10⁵)² = 10¹⁰ operations → takes ~100 seconds → Time Limit Exceeded (TLE)! You immediately know you need O(N) or O(N log N).',
      },
      {
        title: 'Constraint-to-Algorithm Cheat-Sheet',
        explanation:
          '• N ≤ 20 → O(2ᴺ) or O(N!) Backtracking / Bitmask DP\n• N ≤ 500 → O(N³) DP / Floyd-Warshall\n• N ≤ 5,000 → O(N²) Nested Loops / 2D DP / 3Sum\n• N ≤ 2×10⁵ → O(N log N) Sort, Binary Search, Heap, SegTree, Dijkstra, or O(N) Two Pointers / Sliding Window / DFS / BFS\n• N ≥ 10⁹ → O(log N) Binary Search on Answer or O(1) Math',
      },
      {
        title: 'The 256-MB Memory Limit Rule (Space Complexity)',
        explanation:
          '256 MB ≈ 2.56 × 10⁸ Bytes. Since an `int` is 4 Bytes, 256 MB holds at most ~64 million `int`s (in practice, keep arrays ≤ 10⁷–2×10⁷ `int`s or ≤ 10⁷ `long long`s). Always combine Data Type Byte Size × Element Count to ensure zero Memory Limit Exceeded (MLE) surprises!',
      },
    ],
    confidenceQuiz: {
      question: 'You open a contest problem and see the constraint: "1 ≤ N ≤ 200,000 (2×10⁵)". Can you use an O(N²) double loop that checks all pairs?',
      options: [
        { id: 'a', text: 'No! (2×10⁵)² = 4×10¹⁰ operations, which will TLE. This constraint is a direct clue to use an O(N) or O(N log N) pattern like Two Pointers, Sliding Window, Prefix Sums, Heap, or BFS/DFS!', correct: true },
        { id: 'b', text: 'Yes, O(N²) easily runs in 0.001 seconds for N = 200,000.', correct: false },
      ],
      successMessage:
        'You now possess the #1 superpower of competitive programmers: reading Time & Memory constraints to pick the winning approach instantly!',
    },
  },
];
