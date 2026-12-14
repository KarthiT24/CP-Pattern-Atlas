// Zero-jargon Computer Science, Data Types, Memory & Advanced Data Structure Foundations for complete beginners

export const FOUNDATION_TRACKS = [
  'All 11 Modules',
  'Core CS & Hardware',
  'Data Types, Sizes & RAM',
  'Linear, Tree & Graph Structures',
];

export const JARGON_DICTIONARY = [
  {
    term: 'P vs. NP (Tractable vs. Verifiable)',
    plainEnglish: 'P = problems a computer can SOLVE fast (polynomial time like O(N), O(N²)). NP = problems where, if someone hands you a candidate answer, you can CHECK (verify) whether it works fast—even if finding that answer from scratch seems to take O(2ᴺ) exponential time!',
    analogy: 'A giant 100×100 Sudoku puzzle: solving it from scratch could take hours (exponential search), but if your friend hands you a filled grid, checking every row & column takes 30 seconds!',
  },
  {
    term: 'Asymptotic Growth (Dropping Constants)',
    plainEnglish: 'Big-O ignores leading multipliers (3N → N) and smaller terms (N² + 50N → N²) because as N grows large (10⁵+), the dominant curve completely overwhelms everything else.',
    analogy: 'Compare walking at 5 mph vs 10 mph (constant factor 2×) against flying a rocket at N² mph—once the trip is 100,000 miles, walking speed differences vanish next to the rocket!',
  },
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
    term: 'Ownership & Borrowing (Rust)',
    plainEnglish: 'Rust’s compile-time memory safety rule: every heap value (like a Vec or String) has ONE Owner at a time, and other functions can temporarily Borrow read-only (&v) or mutable (&mut v) references—eliminating memory leaks, dangling pointers, and garbage collector pauses!',
    analogy: 'Lending a library book: either many people can read the book at once (& immutable borrow), OR one person can edit notes in it (&mut exclusive borrow), and when the owner leaves the room, the book is cleanly returned to the shelf!',
  },
  {
    term: 'Modulo 10⁹ + 7 (1,000,000,007)',
    plainEnglish: 'A famous large prime number used in contests whenever an answer (like counting ways in DP) would exceed 64-bit integer limits. You take `% 1_000_000_007` after additions/multiplications so numbers never overflow.',
    analogy: 'A 12-hour clock wraps around every 12 hours (modulo 12). Contest judges use a 1,000,000,007-hour clock so every intermediate number fits cleanly inside a 64-bit `i64` / `long`!',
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
        { id: 'b', text: 'Because computers only understand Python and ignore Rust or Java.', correct: false },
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
    title: 'Basics of Rust, Python & Java: Syntax, Loops, Ownership & Fast I/O',
    subtitle: 'Learn core fundamentals of Rust, Python & Java side-by-side — variables, mutability, collections, functions, memory safety & contest Fast I/O',
    badge: 'Rust • Python • Java',
    simulatorType: 'coding-syntax',
    realWorldAnalogy:
      'Learning Rust, Python, and Java together is like learning to drive 3 vehicles with the same 4 traffic signs! Every language uses Variables (labeled boxes), Conditionals (`if`/`else`), Loops (`for`/`while`), and Functions. Python is a nimble scooter (ultra-clean, dynamic typing), Java is a reliable family SUV (structured classes & automatic Garbage Collector), and Rust is a Formula-1 race car with built-in safety shields (compiled native speed + `let` immutable by default + Ownership checking bugs before you even run)!',
    keyConcepts: [
      {
        title: 'Variables, Mutability & Typing (Rust vs. Python vs. Java)',
        explanation:
          '• **Rust**: Immutable by default (`let x = 5;`); add `mut` when a box will change (`let mut sum = 0;`)! Strong static types with smart type inference.\n• **Python**: Dynamic & concise (`sum = 0`)—no semicolons or type declarations required (indentation defines blocks!).\n• **Java**: Explicit static types (`int sum = 0;`) inside classes; use `final` for constants.',
      },
      {
        title: 'Loops, Ranges & 0-Based Indexing',
        explanation:
          'All three languages index arrays from `0` to `N - 1`!\n• **Rust**: `for i in 0..n` (exclusive end) or `for &x in &arr` (borrowing elements safely!).\n• **Python**: `for i in range(n):` or `for i, x in enumerate(arr):`.\n• **Java**: `for (int i = 0; i < n; i++)` or enhanced `for (int x : arr)`.',
      },
      {
        title: 'Memory Safety & Contest Fast I/O',
        explanation:
          '• **Rust**: Zero Garbage Collector! Ownership & Borrowing (`&arr`, `&mut arr`) prevent bugs at compile time. Fast I/O: read all stdin via `io::stdin().read_to_string()` + `BufWriter`.\n• **Python**: Automatic GC + huge built-ins; Fast I/O via `sys.stdin.read().split()`.\n• **Java**: Automatic JVM GC; Fast I/O via `BufferedReader` + `StringTokenizer` + `StringBuilder` (avoid slow `Scanner`!).',
      },
    ],
    confidenceQuiz: {
      question: 'In Rust, why does `let sum = 0; sum += 5;` fail to compile unless you write `let mut sum = 0;`?',
      options: [
        { id: 'a', text: 'Because Rust variables are IMMUTABLE by default to prevent accidental state bugs—you explicitly opt in with `mut` whenever a variable needs to change!', correct: true },
        { id: 'b', text: 'Because Rust does not support integers or addition.', correct: false },
        { id: 'c', text: 'Because `let` only works in Python and Java.', correct: false },
      ],
      successMessage:
        'Spot on! Explicit mutability (`let mut`) and 0-based ranges (`0..n`) are two of the cleanest habits in modern Rust!',
    },
  },
  {
    id: 'datatypes-and-sizes',
    stepNumber: '03',
    track: 'Data Types, Sizes & RAM',
    title: 'Data Types, Bit Sizes, Ranges & Overflow',
    subtitle: 'How much RAM each variable uses (1B to 8B), max number limits (10⁹ vs 10¹⁸), float traps, and stopping Integer Overflow in Rust, Java & Python',
    badge: 'Must-Know for Contests',
    simulatorType: 'datatypes-sizes',
    realWorldAnalogy:
      'Think of Data Types as shipping boxes of fixed sizes! A 1-Byte `u8`/`byte` is a ring box (0..255). A 4-Byte `i32`/`int` is a shoebox (holds numbers up to ~2.14 billion, or 2×10⁹). An 8-Byte `i64`/`long` is a giant moving crate (holds up to ~9.22 quintillion, or 9×10¹⁸). Cramming `100,000 × 100,000` (10 billion) into a 32-bit `i32`/`int` bursts the box—in Java & Release Rust it wraps around silently, while Debug Rust catches it immediately with an overflow panic!',
    keyConcepts: [
      {
        title: 'Exact Byte Sizes & The Golden 10⁹ vs 10¹⁸ Rule',
        explanation:
          '• `bool` / `u8` / `byte`: 1 Byte (8 bits) → true/false or ASCII bytes (note: Rust `char` is 4B Unicode, Java `char` is 2B UTF-16!)\n• `i32` (Rust) / `int` (Java): 4 Bytes (32 bits) → ±2.14 × 10⁹ (safe up to ~10⁹)\n• `i64` (Rust) / `long` (Java): 8 Bytes (64 bits) → ±9.22 × 10¹⁸ (safe up to ~10¹⁸)\n• Python `int`: Arbitrary precision (28+ Bytes)—never overflows, auto-expands in RAM!',
      },
      {
        title: 'The #1 Silent Bug: `i32 * i32` Overflow & `usize` Underflow',
        explanation:
          'In Rust and Java, if `a: i32 = 100_000, b: i32 = 100_000`, multiplying `a * b` happens in 32-bit BEFORE casting! Fix: cast FIRST → `(a as i64) * (b as i64)` in Rust or `(long) a * b` in Java. Also watch Rust’s unsigned `usize` (`v.len()`): `0usize - 1` panics/underflows! Use `v.len().saturating_sub(1)` or `isize`!',
      },
      {
        title: 'Floating-Point Precision (`f32`/`float` vs `f64`/`double`)',
        explanation:
          '32-bit `f32`/`float` (4 Bytes) only keeps ~7 accurate decimal digits—never use it in contests! Always use 64-bit `f64` (Rust) / `double` (Java) / `float` (Python, which is 64-bit!). Because binary floats cannot represent `0.1` cleanly (`0.1 + 0.2 = 0.30000000000000004`), compare using `(a - b).abs() < 1e-9`!',
      },
    ],
    confidenceQuiz: {
      question: 'A problem states: "Array has N = 100,000 elements, and each element A[i] can be up to 10⁹. Find the sum of all elements." Which type MUST store the sum in Rust / Java?',
      options: [
        { id: 'a', text: '64-bit `i64` (Rust) / `long` (Java), because the max sum is 10⁵ × 10⁹ = 10¹⁴, which easily exceeds 32-bit `i32` / `int` (~2.14 × 10⁹)!', correct: true },
        { id: 'b', text: '32-bit `i32` / `int` (4 Bytes), because 10¹⁴ fits inside 2.14 billion.', correct: false },
        { id: 'c', text: '1-Byte `u8` / `byte`, because sums only take 8 bits.', correct: false },
      ],
      successMessage:
        'Spot on! Casting to `i64` (Rust) or `long` (Java) whenever answers can pass 2×10⁹ saves you from 90% of overflow bugs!',
    },
  },
  {
    id: 'compiler-vs-interpreter',
    stepNumber: '04',
    track: 'Core CS & Hardware',
    title: 'Compiler vs. Interpreter (How Rust, Python & Java Run)',
    subtitle: 'How human-readable Rust, Python, and Java turn into 0s and 1s the CPU can execute',
    badge: 'Language Internals',
    simulatorType: 'compiler-interpreter',
    realWorldAnalogy:
      'Imagine you wrote a cookbook in English, and a French chef needs to cook from it. A COMPILER (like Rust’s `rustc`) translates the ENTIRE book into French ahead of time, checks every typo and safety mistake, and prints a lightning-fast native book! An INTERPRETER (like Python) sits next to the chef translating one line at a time out loud—you can start instantly, but loops run slower! Java is a HYBRID: it compiles to portable Bytecode first, then the JVM JIT-compiles hot loops on the fly!',
    keyConcepts: [
      {
        title: 'Compiled Native Languages (Rust, Go, C)',
        explanation:
          'Before your program runs, Rust’s `rustc` compiler scans your entire code, verifies types AND memory ownership (Borrow Checker!), optimizes loops with LLVM, and outputs a native machine-code binary. That gives Rust blinding C-level speed (10x–50x faster than Python) WITH memory safety!',
      },
      {
        title: 'Interpreted Languages (Python, JavaScript, Ruby)',
        explanation:
          'No separate ahead-of-time compilation step! Python reads and executes code line-by-line via its bytecode VM. If there is a type error on Line 50, Lines 1–49 will still run before crashing at Line 50. Unmatched for quick prototyping and clean syntax.',
      },
      {
        title: 'The Hybrid JIT Approach (Java, Kotlin, C#)',
        explanation:
          'Java’s `javac` compiles your code halfway into platform-independent "Bytecode" (`.class`), and then the Java Virtual Machine (JVM) uses a Just-In-Time (JIT) compiler to turn hot loops into native machine code while the program runs!',
      },
    ],
    confidenceQuiz: {
      question: 'Suppose you have a type error on Line 90 of a 100-line program. What happens in Rust (Compiled) vs Python (Interpreted)?',
      options: [
        { id: 'a', text: 'Rust’s compiler refuses to build and catches the error BEFORE running Line 1; Python may run Lines 1–89 first and crash when it reaches Line 90.', correct: true },
        { id: 'b', text: 'Both languages ignore the error and guess what you meant.', correct: false },
        { id: 'c', text: 'Python compiles the whole file into a standalone native binary before running Line 1.', correct: false },
      ],
      successMessage:
        'Boom! You now know the exact difference between Compile-Time checks (Rust / Java) and Run-Time checks (Python)!',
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
      'If the CPU is the kitchen stove and RAM is the countertop, the Operating System (Windows, Linux, macOS) is the Head Kitchen Manager. Each running app (like Chrome or your Rust program) is a separate restaurant order called a PROCESS with its own private counter space. Inside a Process, THREADS are individual workers sharing that same counter space to get the order done faster!',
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
          'Your code runs in restricted "User Mode" so it cannot accidentally wipe the hard drive. Whenever your code wants to read input (`stdin`/`input()`), print to screen (`println!`/`print`), or allocate memory, it asks the OS Kernel via a System Call (`syscall`). Tip: This is why buffered I/O (`BufWriter` in Rust, `StringBuilder` in Java) matters in contests!',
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
        'Spot on! That is the exact reason competitive programmers buffer output with `BufWriter` (Rust), `StringBuilder` (Java), or `sys.stdout.write` (Python)!',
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
      'Think of RAM as a giant street of numbered byte-sized mailboxes (Addresses 0, 1, 2...). Your program splits its memory into two main zones: The STACK is like a neat stack of scratchpad sticky notes on your desk—every time you call a function, a new note is placed on top for its local variables, and when the function finishes, the note is instantly tossed! The HEAP is a giant storage warehouse down the hall where you request large, dynamic lockers (like Rust `Vec::with_capacity(100_000)` or Java `new int[100000]`) and hold an 8-byte reference ticket on your Stack!',
    keyConcepts: [
      {
        title: 'The Call Stack (Fast, Automatic, Limited Size)',
        explanation:
          'Stores local variables (`let mut l = 0; let mut r = n - 1;`) and tracks which function called which. Allocation takes 1 CPU instruction (moving the stack pointer). However, the Stack has a strict size limit (typically 1 MB – 8 MB). Calling a recursive function 1,000,000 levels deep overflows the Stack → STACK OVERFLOW!',
      },
      {
        title: 'The Heap: Rust Ownership vs. Java/Python Garbage Collector',
        explanation:
          'Large dynamic structures (`Vec`, `ArrayList`, `HashMap`, Tree/Graph nodes) live on the Heap. In Java and Python, a Garbage Collector cleans up unused Heap objects automatically; in **Rust**, the compiler’s **Ownership** system frees Heap memory deterministically the exact instant the owner goes out of scope—zero GC pauses!',
      },
      {
        title: 'Why Contiguous Arrays Are So Fast (CPU Cache Locality)',
        explanation:
          'In a contiguous array (`Vec<i32>` / `int[]`), 4-byte integers sit side-by-side at addresses `100, 104, 108, 112...`. When the CPU reads index 0, it pre-loads the next 64 bytes (16 ints!) into ultra-fast L1 Cache! Chasing scattered Heap pointers (like Linked Lists) misses the cache and runs slower.',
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
        title: 'Dynamic Arrays (`Vec` / `ArrayList` / Python `list`) vs. Linked Lists',
        explanation:
          'Dynamic Arrays give O(1) instant random access (`arr[i]`) and O(1) amortized append at the end (doubling capacity when full), using just 4 bytes per `i32`/`int`. Linked Lists store scattered nodes (`value` + 8-byte `next` reference = 16–24 bytes per node!): O(1) insert/delete if you already hold the node, but O(N) slow scan to reach index `i`.',
      },
      {
        title: 'Stacks (LIFO), Queues (FIFO) & Deques',
        explanation:
          '• Stack (LIFO): `push` & `pop` at the top in O(1) (`Vec` in Rust, `list` in Python, `ArrayDeque` in Java). Powers Undo buttons, recursion, DFS, and Monotonic Stacks!\n• Queue (FIFO): `push_back` & `pop_front` in O(1) (`VecDeque` in Rust, `deque` in Python, `ArrayDeque` in Java). Powers Graph/Tree BFS!\n• Deque (Double-Ended Queue): O(1) push & pop at BOTH front and back!',
      },
      {
        title: 'Hash Maps & Hash Sets (`HashMap` / `dict`)',
        explanation:
          'A **Hash Function** scrambles any key (like `"alice"` or `10⁹`) into an array bucket index in **O(1) average time**! Bonus: Rust’s `HashMap` uses SipHash by default (resistant to anti-hash attacks!), and `BTreeMap` (Rust) / `TreeMap` (Java) give guaranteed O(log N) sorted keys.',
      },
    ],
    confidenceQuiz: {
      question: 'You need to repeatedly add new items at the back AND remove the oldest item from the front in O(1) time (like level-by-level BFS). Which structure is built for this?',
      options: [
        { id: 'a', text: 'A Queue / Deque (`VecDeque` in Rust / `collections.deque` in Python / `ArrayDeque` in Java), giving O(1) push at back and O(1) pop from front!', correct: true },
        { id: 'b', text: 'Calling `vec.remove(0)` / `list.pop(0)` on a regular array, which shifts all N remaining items in O(N) time.', correct: false },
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
          'In a **Binary Tree**, each node has at most 2 children (`left` and `right`). A **Binary Search Tree (BST)** adds one magic rule: **Left Subtree < Node < Right Subtree**—letting you search, insert, or delete in **O(log N)** steps (when balanced, like Rust `BTreeSet`/`BTreeMap` or Java `TreeSet`)! Visiting all nodes in **Inorder (Left → Node → Right)** prints a BST in 100% sorted order!',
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
          'How do we store a Graph of V = 100,000 cities and E = 200,000 roads in code?\n• **Adjacency List (`Vec<Vec<usize>>` / `List<List<Integer>>` / `[[] for _ in range(V)]`)**: Each node stores a short dynamic list of ONLY its actual neighbors → **O(V + E) RAM (~3 MB)** ✅ Contest Standard!\n• **Adjacency Matrix (`vec![vec![0; V]; V]`)**: A V × V table of 0s and 1s → `10⁵ × 10⁵ × 4B = 40 GB RAM` ❌ Instant Crash (MLE)! Only use Matrices when V ≤ 1,000.',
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
        { id: 'a', text: 'An Adjacency List (`adj[u].push(v)` and `adj[v].push(u)`), because it uses O(V + E) ≈ a few megabytes, whereas a 10⁵ × 10⁵ Adjacency Matrix would exceed RAM limits!', correct: true },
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
          '256 MB ≈ 2.56 × 10⁸ Bytes. Since an `i32`/`int` is 4 Bytes, 256 MB holds at most ~64 million 32-bit integers (in practice, keep arrays ≤ 10⁷–2×10⁷ `i32`/`int`s or ≤ 10⁷ `i64`/`long`s). Always combine Data Type Byte Size × Element Count to ensure zero Memory Limit Exceeded (MLE) surprises!',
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
  {
    id: 'p-vs-np-complexity',
    stepNumber: '11',
    track: 'Data Types, Sizes & RAM',
    title: 'Complexity Theory: P vs. NP & Why Small N ≤ 20 Matters',
    subtitle: 'Why some problems take milliseconds (Sorting, Dijkstra) while others explode to 2ᴺ (TSP, Subset Sum, SAT)—and how to spot NP-Hard problems in contests',
    badge: 'Algo Lab Finale',
    simulatorType: 'p-vs-np',
    realWorldAnalogy:
      'Think of a 1,000-piece jigsaw puzzle or a Sudoku board: SOLVING it from an empty table feels brutally slow because you have to try millions of dead-end combinations. Yet if a friend slides a finished puzzle across the table and asks "Did I solve it correctly?", you can VERIFY it in 10 seconds flat! That gap—fast to VERIFY (NP) vs. fast to SOLVE (P)—is the most famous million-dollar unsolved mystery in Computer Science!',
    keyConcepts: [
      {
        title: 'Class P (Polynomial — "Fast to Solve")',
        explanation:
          'Problems solvable in O(Nᵏ) time (like O(1), O(log N), O(N), O(N log N), O(N²), O(N³)). Examples: Binary Search, Merge Sort, Shortest Path (BFS / Dijkstra), Minimum Spanning Tree, and Matching. Even for N = 100,000, P algorithms run in milliseconds!',
      },
      {
        title: 'Class NP & NP-Complete ("Fast to Verify, Hard to Solve")',
        explanation:
          'NP does NOT mean "Non-Polynomial"—it stands for Nondeterministic Polynomial: any proposed solution ("certificate") can be checked in polynomial time! Classic NP-Complete problems: **Traveling Salesman (TSP)**, **Subset Sum**, **Graph 3-Coloring**, **0/1 Knapsack (huge W)**, and **Boolean SAT**.',
      },
      {
        title: 'How Contest Programmers Beat NP-Hard Problems!',
        explanation:
          'When you spot an NP-Complete problem in a contest, DO NOT panic looking for an O(N) trick that doesn’t exist! Look at the constraints:\n• N ≤ 20 → **Backtracking with Pruning** or **O(N·2ᴺ) Bitmask DP**!\n• N ≤ 40 → **Meet-in-the-Middle** (split into two halves of 2²⁰ = 10⁶!)\n• Small weights W → **Pseudo-Polynomial DP** (O(N × W))!',
      },
    ],
    confidenceQuiz: {
      question: 'You see a problem asking for the shortest tour visiting all N cities exactly once (Traveling Salesman Problem), with constraint N ≤ 18. Why is N capped at 18?',
      options: [
        { id: 'a', text: 'Because TSP is NP-Hard! No fast polynomial algorithm is known, so N ≤ 18 is the author’s deliberate green light to use Bitmask DP O(N² · 2ᴺ) or Backtracking!', correct: true },
        { id: 'b', text: 'Because computers cannot store graphs with more than 18 cities.', correct: false },
        { id: 'c', text: 'Because NP means "Not Possible" to solve for any N.', correct: false },
      ],
      successMessage:
        'Brilliant! Recognizing NP-Hard problems saves you hours of chasing impossible O(N) solutions and points straight to Bitmask DP / Backtracking!',
    },
  },
];
