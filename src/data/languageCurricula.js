// Complete Language-Specific Learning Curricula for Rust, C++, Java, and Python
// Switching the global language transforms Chapter 01, Sidebar, Overview, Code Examples & Foundations Labs.

export const SUPPORTED_LANGUAGES = [
  {
    id: 'rust',
    name: 'Rust',
    shortName: 'Rust',
    fileName: 'solution.rs',
    paradigm: 'Ownership & Zero-Cost',
    tagline: 'Compile-time memory safety, immutability by default, and native speed without a Garbage Collector.',
    accentLabel: 'Compiled • Borrow Checker',
  },
  {
    id: 'cpp',
    name: 'C++',
    shortName: 'C++',
    fileName: 'solution.cpp',
    paradigm: 'STL & Contest Speed',
    tagline: 'Zero-overhead abstractions, deterministic RAII memory, STL containers & algorithms, and competitive programming gold standard.',
    accentLabel: 'Compiled • STL & RAII',
  },
  {
    id: 'java',
    name: 'Java',
    shortName: 'Java',
    fileName: 'Solution.java',
    paradigm: 'OOP & JVM Collections',
    tagline: 'Object-Oriented architecture (Classes, Inheritance, Polymorphism), strong static typing, and rich Collections.',
    accentLabel: 'JVM JIT • Object-Oriented',
  },
  {
    id: 'python',
    name: 'Python',
    shortName: 'Python',
    fileName: 'solution.py',
    paradigm: 'Pythonic & Expressive',
    tagline: 'Clean readable syntax, comprehensions, arbitrary-precision integers, and a powerhouse standard library.',
    accentLabel: 'Interpreted • Batteries Included',
  },
];

export const LANGUAGE_META = SUPPORTED_LANGUAGES.reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {});

export const LANGUAGE_CURRICULA = {
  /* ==========================================================================
     RUST LEARNING TRACK
     ========================================================================== */
  rust: {
    id: 'rust',
    storyArc: 'Mission: Ironclad — Mars Lander Flight Computer',
    trackTitle: 'Rust Programming Fundamentals',
    trackSubtitle:
      'Follow the Mars Lander story arc to discover WHY Rust enforces immutability, ownership, and Option<T>—before memorizing a single syntax rule.',
    modules: [
      {
        id: 'syntax',
        num: '1.1',
        storyLabId: 'rust-syntax',
        episodeTitle: 'Episode 1 · The Accidental Thruster Override',
        storyHook:
          'Mid-descent over Mars, a stray sensor glitch tries to overwrite your spacecraft’s `max_thrust`! Experiment with Rust’s default safety lock (`let`) vs explicit `let mut` below.',
        shortTitle: 'Syntax & Mutability',
        title: 'Syntax, Variables, Mutability & Control Flow',
        summary:
          'Rust prevents accidental state changes by making variables immutable by default (`let`). Everything from `if` to `match` is an expression that returns a value.',
        concepts: [
          {
            title: 'Immutable by Default (`let` vs `let mut`)',
            detail:
              'Declare variables with `let`. Only add `mut` when you genuinely intend to mutate a value (like loop counters or DP arrays). Constants use `const` with explicit types.',
            code: `let limit = 100;                // Immutable i32 (cannot reassign!)
let mut total: i64 = 0;         // Mutable 64-bit integer
const MOD: i64 = 1_000_000_007; // Compile-time constant`,
          },
          {
            title: 'Expression-Oriented `if` & `match`',
            detail:
              'Unlike C-style statements, `if` and `match` evaluate directly to values, and `match` enforces exhaustiveness at compile time so you never forget an edge case.',
            code: `let grade = if score >= 90 { "A" } else if score >= 80 { "B" } else { "C" };

let label = match n {
    0 => "zero",
    1..=9 => "single digit",
    _ => "multi-digit", // Wildcard guarantees exhaustiveness!
};`,
          },
          {
            title: 'Zero-Bug Ranges & Loops',
            detail:
              'Use half-open ranges `0..n`, inclusive ranges `0..=n`, and `.rev()` to walk backwards cleanly without `usize` underflow.',
            code: `for i in 0..n { /* 0, 1, ..., n - 1 */ }
for w in (weight..=cap).rev() { /* Safe backwards DP loop! */ }
for (idx, &val) in nums.iter().enumerate() {
    println!("{}: {}", idx, val);
}`,
          },
        ],
        pitfall:
          'Pitfall: Array indices in Rust are unsigned `usize`. Writing `while r >= 0 { r -= 1; }` causes a runtime panic when `r = 0` underflows! Use `(0..n).rev()` or half-open intervals `[l, r)` instead.',
        check: {
          question: 'Why does Rust require writing `let mut sum = 0;` instead of just `let sum = 0;` inside a loop?',
          options: [
            { id: 'a', text: 'Because bindings in Rust are immutable by default—`mut` explicitly opts into mutation so accidental overwrites fail at compile time.', correct: true },
            { id: 'b', text: 'Because `let` can only store strings, not integers.', correct: false },
          ],
          explanation: 'Immutability by default makes data flow crystal clear and prevents subtle state bugs before code even runs.',
        },
      },
      {
        id: 'core-paradigm',
        num: '1.2',
        storyLabId: 'rust-ownership',
        episodeTitle: 'Episode 2 · Who Owns the Oxygen Tank?',
        storyHook:
          'Two flight modules try to modify the same oxygen tank simultaneously—a classic memory crash in other languages. Pass the keycard below to feel Move, `&T` Read Borrows, and `&mut T` Exclusive Borrows!',
        shortTitle: 'Ownership & Borrowing',
        title: 'Ownership, Borrowing & Slices (Zero GC!)',
        summary:
          'Rust’s signature superpower: instead of a slow background Garbage Collector (Java/Python) or dangerous manual `free()`, the compiler proves memory safety at compile time using Ownership.',
        concepts: [
          {
            title: 'Rule 1: Every Value Has One Owner (Move Semantics)',
            detail:
              'Primitives (`i32`, `bool`, `char`) implement `Copy`. Heap types (`Vec`, `String`) MOVE ownership on assignment—preventing double-free bugs automatically.',
            code: `let v1 = vec![10, 20, 30]; // v1 owns the Heap buffer
let v2 = v1;               // Ownership MOVED to v2!
// println!("{:?}", v1);   // Compile Error! v1 is no longer valid.
println!("{:?}", v2);      // Memory freed deterministically when v2 drops!`,
          },
          {
            title: 'Rule 2: Borrow with `&T` (Read) or `&mut T` (Write)',
            detail:
              'Pass references instead of moving ownership. At any moment, you can have MANY immutable borrows (`&T`) OR ONE exclusive mutable borrow (`&mut T`).',
            code: `fn sum_slice(nums: &[i32]) -> i64 { // Immutable slice borrow
    nums.iter().map(|&x| x as i64).sum()
}
fn add_bonus(nums: &mut Vec<i32>) { // Exclusive mutable borrow
    nums.push(100);
}
let mut data = vec![4, 8];
let s = sum_slice(&data);           // Lend read-only view
add_bonus(&mut data);               // Lend exclusive write access`,
          },
          {
            title: 'Zero-Copy Slices (`&[T]` & `&str`)',
            detail:
              'Slices point directly into a contiguous subrange of an existing `Vec` or `String` with zero heap allocation—ideal for Divide & Conquer (`split_at_mut`).',
            code: `let mut arr = [8, 3, 5, 1];
let mid = arr.len() / 2;
let (left, right) = arr.split_at_mut(mid); // Two disjoint &mut slices!
left.sort_unstable();
right.sort_unstable();`,
          },
        ],
        pitfall:
          'Pitfall: Never call `.clone()` blindly in a recursive DFS/DP function—passing `&adj` and `&mut visited` borrows in O(1) instead of copying the entire graph on every call!',
        check: {
          question: 'You have a `Vec<i32>` in `main()` and want a helper function to compute its sum while still using the `Vec` afterward in `main()`. What parameter type should the helper accept?',
          options: [
            { id: 'a', text: '`nums: &[i32]` — an immutable borrowed slice (O(1), zero copy, keeps ownership in `main`).', correct: true },
            { id: 'b', text: '`nums: Vec<i32>` — moving ownership so `main()` can no longer use it.', correct: false },
          ],
          explanation: 'Borrowing `&[i32]` works for both `Vec<i32>` and fixed arrays `[i32; N]` with zero copying!',
        },
      },
      {
        id: 'types-structs',
        num: '1.3',
        storyLabId: 'rust-option',
        episodeTitle: 'Episode 3 · The Dust Storm Radar Blackout',
        storyHook:
          'A Martian dust storm knocks out your altitude radar! See why raw `null` crashes an autopilot—and how Rust’s `Option<T>` capsule forces safe handling before firing thrusters.',
        shortTitle: 'Structs, Enums & Option',
        title: 'Structs, Enums, Traits & Option / Result',
        summary:
          'Instead of class inheritance hierarchies and `NullPointerException`, Rust composes data cleanly with `struct`, `impl`, algebraic `enum`, and traits.',
        concepts: [
          {
            title: 'Structs & `impl` Blocks (Data + Methods)',
            detail:
              'Group state in a `struct` and attach methods in an `impl` block (this is how DSU, Fenwick Trees, Segment Trees, and Tries are written cleanly in Rust).',
            code: `#[derive(Debug, Clone)]
struct Edge {
    to: usize,
    weight: i64,
}

impl Edge {
    fn new(to: usize, weight: i64) -> Self {
        Self { to, weight }
    }
}`,
          },
          {
            title: 'No `null` — `Option<T>` & `Result<T, E>`',
            detail:
              'Missing values are explicit in the type system (`Some(val)` vs `None`), eliminating billion-dollar null pointer crashes.',
            code: `fn first_even(nums: &[i32]) -> Option<i32> {
    nums.iter().copied().find(|&x| x % 2 == 0)
}

if let Some(val) = first_even(&[3, 5, 8, 9]) {
    println!("Found even: {}", val);
}`,
          },
          {
            title: 'Exact Primitive Widths & ASCII Bytes',
            detail:
              'Choose `i64` for contest sums/products (`10⁵ × 10⁵` overflows `i32`!) and use `s.as_bytes()` for O(1) ASCII character indexing.',
            code: `// i32 max ~ 2.14e9 | i64 max ~ 9.22e18 | usize = 64-bit index
let prod: i64 = (a as i64) * (b as i64);
let bytes = s.as_bytes(); // O(1) ASCII indexing: (bytes[i] - b'a') as usize`,
          },
        ],
        pitfall:
          'Pitfall: Rust `String` is UTF-8 so `s[i]` will not compile! For competitive programming ASCII strings, convert once with `let b = s.as_bytes();` to get instant O(1) indexing.',
        check: {
          question: 'How does Rust represent a search function that might not find any matching element?',
          options: [
            { id: 'a', text: 'By returning `Option<usize>` (`Some(index)` or `None`), forcing the caller to handle the missing case safely.', correct: true },
            { id: 'b', text: 'By returning a raw `null` pointer.', correct: false },
          ],
          explanation: 'Pattern matching on `Option<T>` (`if let Some(x) = ...` or `.unwrap_or(...)`) makes null bugs impossible.',
        },
      },
      {
        id: 'collections-io',
        num: '1.4',
        storyLabId: 'rust-collections',
        episodeTitle: 'Episode 4 · The 100,000-Packet Telemetry Storm',
        storyHook:
          'Emergency alerts are flooding Mission Control! Flip Rust’s `BinaryHeap` polarity with `Reverse(...)` to handle P1 Critical alerts first, then race `println!` against `BufWriter`.',
        shortTitle: 'Collections & Fast I/O',
        title: 'Standard Collections, Min-Heaps & Fast I/O',
        summary:
          'Every competitive programming container in `std::collections`, plus the buffered I/O template that handles 10⁶ tokens in milliseconds.',
        concepts: [
          {
            title: 'Vec, HashMap (`entry` API) & VecDeque',
            detail:
              'Use `HashMap::entry(k).or_insert(0)` for 1-pass frequency counting and `VecDeque` for O(1) BFS queues and Monotonic Deques.',
            code: `use std::collections::{HashMap, VecDeque};

let mut freq: HashMap<i32, usize> = HashMap::new();
for &x in &nums {
    *freq.entry(x).or_insert(0) += 1;
}
let mut q = VecDeque::new();
q.push_back(0);
while let Some(u) = q.pop_front() { /* BFS */ }`,
          },
          {
            title: 'Min-Heap via `BinaryHeap<Reverse<T>>`',
            detail:
              'Rust’s `BinaryHeap` is a MAX-Heap by default! Wrap items in `std::cmp::Reverse` to turn it into a Min-Heap for Dijkstra and Top-K.',
            code: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

let mut min_pq: BinaryHeap<Reverse<(i64, usize)>> = BinaryHeap::new();
min_pq.push(Reverse((0, src)));
while let Some(Reverse((dist, u))) = min_pq.pop() {
    // Always pops smallest distance first!
}`,
          },
          {
            title: 'Contest Fast I/O (`read_to_string` + `BufWriter`)',
            detail:
              'Calling `println!` inside a 10⁵ loop flushes stdout on every newline (TLE!). Lock stdout inside a `BufWriter` instead.',
            code: `use std::io::{self, Read, Write, BufWriter};

fn main() {
    let mut input = String::new();
    io::stdin().read_to_string(&mut input).unwrap();
    let mut it = input.split_whitespace();
    let n: usize = it.next().unwrap().parse().unwrap();

    let mut out = BufWriter::new(io::stdout().lock());
    writeln!(out, "N = {}", n).unwrap();
}`,
          },
        ],
        pitfall:
          'Pitfall: `BinaryHeap` pops the LARGEST element by default—forgetting `Reverse(...)` in Dijkstra will silently explore longest paths first!',
        check: {
          question: 'How do you create a Min-Heap in Rust for Dijkstra’s shortest path algorithm?',
          options: [
            { id: 'a', text: 'Wrap pushed tuples in `std::cmp::Reverse((dist, node))` inside `BinaryHeap`.', correct: true },
            { id: 'b', text: '`BinaryHeap` is already a Min-Heap by default.', correct: false },
          ],
          explanation: '`Reverse` flips `Ord` comparisons at zero runtime cost!',
        },
      },
    ],
    tracers: {
      ownership: {
        label: 'Ownership & Borrowing',
        lines: [
          'fn double_sum(nums: &[i32]) -> i64 {',
          '    nums.iter().map(|&x| (x as i64) * 2).sum()',
          '}',
          'fn main() {',
          '    let data = vec![10, 11];',
          '    let ans = double_sum(&data);',
          '    println!("ans={} len={}", ans, data.len());',
          '}',
        ],
        trace: [
          { line: 4, vars: { data: 'Vec [10, 11]' }, out: '', note: '`main()` allocates `data` on the Heap and becomes its sole Owner.' },
          { line: 5, vars: { data: 'Vec [10, 11]', '&data (borrow)': '&[10, 11]' }, out: '', note: 'Lend an immutable slice `&data` to `double_sum`—zero copying, ownership stays in `main()`.' },
          { line: 0, vars: { nums: '&[10, 11]' }, out: '', note: '`double_sum` receives read-only slice access to the buffer.' },
          { line: 1, vars: { nums: '&[10, 11]', return: 42 }, out: '', note: 'Cast to 64-bit `i64`, double each element, and return `20 + 22 = 42`.' },
          { line: 6, vars: { ans: 42, 'data.len()': 2 }, out: 'ans=42 len=2', note: 'Borrow ended—`data` is still valid in `main()` and drops cleanly at `}`!' },
        ],
      },
      loopMut: {
        label: 'Mutability & Range Loop',
        lines: [
          'let arr = vec![4, 7, 2, 9];',
          'let mut sum: i64 = 0;',
          'for i in 0..arr.len() {',
          '    sum += arr[i] as i64;',
          '}',
          'println!("Total = {}", sum);',
        ],
        trace: [
          { line: 0, vars: { arr: '[4, 7, 2, 9]' }, out: '', note: 'Immutable `Vec<i32>` stored contiguously in Heap memory.' },
          { line: 1, vars: { arr: '[4, 7, 2, 9]', sum: 0 }, out: '', note: '`let mut sum: i64 = 0` explicitly opts into 64-bit mutation.' },
          { line: 2, vars: { sum: 0, i: '0 (usize)' }, out: '', note: 'Half-open range `0..4` starts at `i = 0`.' },
          { line: 3, vars: { sum: 4, i: 0 }, out: '', note: 'Add `arr[0]` (4) → `sum = 4`.' },
          { line: 3, vars: { sum: 11, i: 1 }, out: '', note: 'Add `arr[1]` (7) → `sum = 11`.' },
          { line: 3, vars: { sum: 13, i: 2 }, out: '', note: 'Add `arr[2]` (2) → `sum = 13`.' },
          { line: 3, vars: { sum: 22, i: 3 }, out: '', note: 'Add `arr[3]` (9) → `sum = 22`.' },
          { line: 5, vars: { sum: 22 }, out: 'Total = 22', note: 'Loop exits safely after index 3 and prints `Total = 22`.' },
        ],
      },
    },
  },

  /* ==========================================================================
     JAVA LEARNING TRACK
     ========================================================================== */
  java: {
    id: 'java',
    storyArc: 'Mission: Architect — Smart City Blueprint Factory',
    trackTitle: 'Java Programming & OOP Fundamentals',
    trackSubtitle:
      'Step into the Smart City Blueprint Factory to experience WHY Java builds scalable systems around immutable strings, OOP blueprints, lambdas, and Collections.',
    modules: [
      {
        id: 'syntax',
        num: '1.1',
        storyLabId: 'java-syntax',
        episodeTitle: 'Episode 1 · The Immutable Billboard Traffic Jam',
        storyHook:
          'Your highway ticker updates 100,000 times a second. Append words below to watch `String +=` bury JVM memory in discarded billboards—then switch to `StringBuilder`!',
        shortTitle: 'Syntax & Primitives',
        title: 'Java Syntax, Primitives vs Objects & Control Flow',
        summary:
          'Every Java program executes inside a `class` via `public static void main`. Understanding primitives (`int`, `long`) vs reference objects (`String`, `Integer`) is essential for clean, fast Java code.',
        concepts: [
          {
            title: 'Primitives vs Wrapper Classes & `final`',
            detail:
              'Primitives (`int`, `long`, `double`, `boolean`) live directly on the stack with zero object overhead. Use `long` (64-bit) whenever products can exceed `2×10⁹`.',
            code: `final int LIMIT = 100;             // Immutable constant
int count = 0;                     // 32-bit primitive (4 bytes)
long totalSum = 0L;                // 64-bit primitive (up to 9.22e18!)
static final long MOD = 1_000_000_007L;`,
          },
          {
            title: 'Loops, Switch Expressions & Arrays',
            detail:
              'Java supports classic index loops, enhanced `for-each` loops for clean iteration, and modern arrow `switch` expressions.',
            code: `int[] arr = {4, 7, 2, 9};
long sum = 0;
for (int x : arr) {                // Enhanced for-each loop
    sum += x;
}
String tier = switch (arr.length) {
    case 0 -> "Empty";
    case 1, 2, 3, 4 -> "Small";
    default -> "Large";
};`,
          },
          {
            title: '`String` Immutability vs `StringBuilder`',
            detail:
              'Java `String` objects are immutable—concatenating inside a loop (`s += ch`) copies the entire string in O(N²)! Always use `StringBuilder` for O(N) string construction.',
            code: `// SLOW: String s = ""; for (...) s += 'a';  --> O(N^2) TLE!
// FAST: O(N) amortized mutable buffer
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 10000; i++) {
    sb.append(i).append(' ');
}
String result = sb.toString();`,
          },
        ],
        pitfall:
          'Pitfall: Never compare Java `String` or `Integer` objects with `==`! `==` checks memory address identity; always use `.equals()` (e.g., `s1.equals(s2)`).',
        check: {
          question: 'Why does building a 100,000-character string with `s = s + ch` inside a loop cause Time Limit Exceeded in Java?',
          options: [
            { id: 'a', text: 'Because `String` is immutable—each `+` allocates a brand-new character array and copies all previous characters, turning O(N) into O(N²). Use `StringBuilder`!', correct: true },
            { id: 'b', text: 'Because Java strings cannot hold more than 1,000 characters.', correct: false },
          ],
          explanation: '`StringBuilder` mutates an internal resizable `byte[]` buffer in O(1) amortized time per append.',
        },
      },
      {
        id: 'core-paradigm',
        num: '1.2',
        storyLabId: 'java-oop',
        episodeTitle: 'Episode 2 · One Blueprint, Many City Vehicles',
        storyHook:
          'Protect sensitive battery state with `private` Encapsulation, then dispatch `vehicle.move()` polymorphically across Electric Cars, Drones, and Metro Trains!',
        shortTitle: 'OOP (Classes & Interfaces)',
        title: 'Object-Oriented Programming (OOP) in Java',
        summary:
          'Java’s core architecture revolves around the 4 pillars of OOP: Encapsulation, Inheritance, Polymorphism, and Abstraction via Classes and Interfaces.',
        concepts: [
          {
            title: '1. Classes, Constructors & Encapsulation',
            detail:
              'Bundle data (`private` fields) and behavior (`public` methods) inside a class. Constructors initialize valid object state using `this`.',
            code: `class BankAccount {
    private long balance;          // Encapsulated (hidden state)

    public BankAccount(long initial) {
        this.balance = Math.max(0, initial);
    }
    public void deposit(long amt) { if (amt > 0) balance += amt; }
    public long getBalance() { return balance; }
}`,
          },
          {
            title: '2. Inheritance (`extends`) & Polymorphism (`@Override`)',
            detail:
              'Subclasses inherit fields/methods with `extends` and specialize behavior with `@Override`. Dynamic dispatch calls the subclass method at runtime!',
            code: `abstract class Shape {
    abstract double area();        // Contract every subclass must fulfill
}
class Circle extends Shape {
    private final double r;
    Circle(double r) { this.r = r; }
    @Override
    double area() { return Math.PI * r * r; }
}
Shape s = new Circle(5.0);         // Polymorphic reference!
System.out.println(s.area());      // Calls Circle.area() dynamically`,
          },
          {
            title: '3. Interfaces & Composition (`implements`)',
            detail:
              'A Java class can only `extends` ONE parent class, but can `implements` MULTIPLE interfaces (like `Comparable<T>` for custom sorting!).',
            code: `interface Scorable {
    int score();
}
class Task implements Scorable, Comparable<Task> {
    int priority;
    Task(int p) { this.priority = p; }
    @Override public int score() { return priority * 10; }
    @Override public int compareTo(Task o) {
        return Integer.compare(this.priority, o.priority);
    }
}`,
          },
        ],
        pitfall:
          'Pitfall: Never compare integers in `compareTo` using `return a - b;`—if `a = -2_000_000_000` and `b = 2_000_000_000`, `a - b` overflows! Always write `Integer.compare(a, b)` or `Long.compare(a, b)`.',
        check: {
          question: 'What is the key difference between `extends` (class inheritance) and `implements` (interface) in Java?',
          options: [
            { id: 'a', text: 'A class can `extends` only ONE superclass, but can `implements` MULTIPLE interfaces to promise different capabilities (like `Comparable` & `Runnable`).', correct: true },
            { id: 'b', text: 'Interfaces cannot declare method signatures.', correct: false },
          ],
          explanation: 'Preferring interfaces + composition keeps Java code modular and avoids diamond-inheritance problems.',
        },
      },
      {
        id: 'types-structs',
        num: '1.3',
        storyLabId: 'java-generics',
        episodeTitle: 'Episode 3 · The Smart Cargo Sorting Crane',
        storyHook:
          'Cargo containers arrive unsorted with deadlines, weights, and priorities. Switch Java Lambda Comparators below and watch the crane re-sort containers smoothly in real time!',
        shortTitle: 'Generics, Lambdas & Exceptions',
        title: 'Generics, Comparators, Records & Exceptions',
        summary:
          'Write clean, type-safe data structures and custom sorting rules using Java Generics, Lambda Comparators, modern `record` classes, and Exception handling.',
        concepts: [
          {
            title: 'Generics (`<T>`) & Modern Java `record`',
            detail:
              'Generics catch type mismatches at compile time. Java 16+ `record` gives you immutable pair/edge objects with auto-generated `equals`, `hashCode`, and `toString` in 1 line!',
            code: `record Edge(int to, long weight) {} // Auto constructor, equals & hashCode!

class Box<T> {
    private T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
}`,
          },
          {
            title: 'Custom Sorting with Lambda Comparators',
            detail:
              'Pass concise lambdas directly into `Arrays.sort`, `Collections.sort`, or `PriorityQueue`—essential for Greedy Intervals and Dijkstra!',
            code: `// Sort intervals by end time ascending
Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));

// Min-Heap ordered by distance (long[0])
PriorityQueue<long[]> pq = new PriorityQueue<>(
    Comparator.comparingLong(a -> a[0])
);`,
          },
          {
            title: 'Exception Handling (`try / catch / throws`)',
            detail:
              'Checked exceptions like `IOException` must be declared with `throws IOException` or caught inside a `try-catch` block.',
            code: `public static void main(String[] args) throws IOException {
    try {
        int val = Integer.parseInt("42");
        System.out.println(val);
    } catch (NumberFormatException e) {
        System.err.println("Invalid integer input");
    }
}`,
          },
        ],
        pitfall:
          'Pitfall: `Arrays.sort(int[])` uses Dual-Pivot QuickSort which can degrade to O(N²) on adversarial contest test cases! Shuffle `int[]` first or sort `Integer[]` / `ArrayList<Integer>` (Timsort, guaranteed O(N log N)).',
        check: {
          question: 'Why should you write `Comparator.comparingLong(a -> a[0])` or `Long.compare(a[0], b[0])` instead of `(int)(a[0] - b[0])`?',
          options: [
            { id: 'a', text: 'Because subtracting large `long` values and casting to `int` overflows and corrupts heap/sort ordering!', correct: true },
            { id: 'b', text: 'Because Java does not support subtraction on `long` values.', correct: false },
          ],
          explanation: '`Long.compare` and `Integer.compare` are overflow-proof and self-documenting.',
        },
      },
      {
        id: 'collections-io',
        num: '1.4',
        storyLabId: 'java-collections',
        episodeTitle: 'Episode 4 · Traffic Control & Fast I/O Race',
        storyHook:
          'Route packets through `ArrayDeque` as both a LIFO Stack and a FIFO BFS Queue, then race legacy `Scanner` against `BufferedReader + StringBuilder`!',
        shortTitle: 'Collections & Fast I/O',
        title: 'Java Collections Framework & Contest Fast I/O',
        summary:
          'Master the exact standard library classes (`ArrayList`, `HashMap`, `ArrayDeque`, `PriorityQueue`, `TreeMap`) and high-speed `BufferedReader` I/O.',
        concepts: [
          {
            title: 'Map & Set (`HashMap`, `TreeMap`, `HashSet`)',
            detail:
              'Use `freq.merge(x, 1, Integer::sum)` or `getOrDefault` for clean 1-line frequency maps, and `TreeMap` when you need sorted keys (`floorKey` / `ceilingKey`).',
            code: `Map<Integer, Integer> freq = new HashMap<>();
for (int x : nums) {
    freq.merge(x, 1, Integer::sum); // Clean O(1) increment!
}
TreeMap<Integer, Integer> sorted = new TreeMap<>();
Integer nextKey = sorted.ceilingKey(10); // O(log N) lower_bound!`,
          },
          {
            title: 'Stack, Queue & Heap (`ArrayDeque` & `PriorityQueue`)',
            detail:
              'Prefer `ArrayDeque` over legacy `Stack`/`LinkedList` (faster, zero synchronization overhead). `PriorityQueue` is a Min-Heap by default; pass `Collections.reverseOrder()` for a Max-Heap.',
            code: `Deque<Integer> stack = new ArrayDeque<>();
stack.push(10); int top = stack.pop();

Deque<Integer> queue = new ArrayDeque<>();
queue.offerLast(0); int u = queue.pollFirst(); // BFS Queue

PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());`,
          },
          {
            title: 'Contest Fast I/O (`BufferedReader` + `StringBuilder`)',
            detail:
              'Java `Scanner` is very slow on 10⁵+ integers (often TLE!). Combine `BufferedReader` + `StringTokenizer` for input and `StringBuilder` for output.',
            code: `BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
StringTokenizer st = new StringTokenizer(br.readLine());
int n = Integer.parseInt(st.nextToken());

StringBuilder out = new StringBuilder();
out.append(answer).append('\\n');
System.out.print(out);`,
          },
        ],
        pitfall:
          'Pitfall: Avoid `new Scanner(System.in)` and repeated `System.out.println(...)` inside large loops—switching to `BufferedReader` + `StringBuilder` gives a 5×–10× speedup!',
        check: {
          question: 'Which Java class is recommended for BOTH a Stack (LIFO) and a BFS Queue (FIFO) in modern Java?',
          options: [
            { id: 'a', text: '`ArrayDeque<Integer>` — backed by a fast circular array with O(1) operations at both ends.', correct: true },
            { id: 'b', text: 'Legacy synchronized `java.util.Stack`.', correct: false },
          ],
          explanation: '`ArrayDeque` outperforms both `Stack` (synchronized lock overhead) and `LinkedList` (pointer cache misses)!',
        },
      },
    ],
    tracers: {
      oopTrace: {
        label: 'OOP Class & Encapsulation',
        lines: [
          'class Counter {',
          '    private int count = 0;',
          '    public void add(int v) { this.count += v; }',
          '    public int get() { return this.count; }',
          '}',
          'Counter c = new Counter();',
          'c.add(5); c.add(7);',
          'System.out.println("Count = " + c.get());',
        ],
        trace: [
          { line: 5, vars: { c: 'Counter@0x4A { count: 0 }' }, out: '', note: '`new Counter()` allocates an object on the JVM Heap with encapsulated field `count = 0`.' },
          { line: 6, vars: { c: 'Counter@0x4A', 'call': 'c.add(5)' }, out: '', note: 'Invoke public method `c.add(5)` — callers mutate state only through methods.' },
          { line: 2, vars: { 'this.count': 5 }, out: '', note: 'Inside `add`, `this.count` updates from `0` to `5`, then on second call from `5` to `12`.' },
          { line: 3, vars: { 'this.count': 12, return: 12 }, out: '', note: '`c.get()` safely reads and returns the encapsulated value `12`.' },
          { line: 7, vars: { 'c.get()': 12 }, out: 'Count = 12', note: 'Prints `Count = 12` cleanly via stdout.' },
        ],
      },
      loopSum: {
        label: 'Primitive Array Loop',
        lines: [
          'int[] arr = {4, 7, 2, 9};',
          'long sum = 0L;',
          'for (int i = 0; i < arr.length; i++) {',
          '    sum += arr[i];',
          '}',
          'System.out.println("Total = " + sum);',
        ],
        trace: [
          { line: 0, vars: { arr: 'int[]{4, 7, 2, 9}' }, out: '', note: 'Allocate primitive `int[]` array on the JVM Heap (zero Integer boxing!).' },
          { line: 1, vars: { arr: '[4, 7, 2, 9]', sum: '0L' }, out: '', note: 'Initialize 64-bit `long sum = 0L` on the Stack.' },
          { line: 2, vars: { sum: 0, i: 0 }, out: '', note: 'Loop begins: `i = 0 < 4` is true.' },
          { line: 3, vars: { sum: 4, i: 0 }, out: '', note: 'Add `arr[0]` (4) → `sum = 4`.' },
          { line: 3, vars: { sum: 11, i: 1 }, out: '', note: 'Add `arr[1]` (7) → `sum = 11`.' },
          { line: 3, vars: { sum: 13, i: 2 }, out: '', note: 'Add `arr[2]` (2) → `sum = 13`.' },
          { line: 3, vars: { sum: 22, i: 3 }, out: '', note: 'Add `arr[3]` (9) → `sum = 22`.' },
          { line: 5, vars: { sum: 22 }, out: 'Total = 22', note: 'Prints `Total = 22`.' },
        ],
      },
    },
  },

  /* ==========================================================================
     PYTHON LEARNING TRACK
     ========================================================================== */
  python: {
    id: 'python',
    storyArc: 'Mission: Velocity — Express Automation Lab',
    trackTitle: 'Python Programming & CP Power-Ups',
    trackSubtitle:
      'Enter the Express Automation Lab to see how Pythonic pipelines, @lru_cache memoization, unlimited integers, and C-speed stdlib tools turn complex logic into crisp code.',
    modules: [
      {
        id: 'syntax',
        num: '1.1',
        storyLabId: 'python-syntax',
        episodeTitle: 'Episode 1 · The 1-Line Data Conveyor & Clone Trap',
        storyHook:
          'Snap filter, transform, and reverse stages onto the live conveyor belt to watch a Python list comprehension build itself—then trigger the infamous `[[0]*3]*3` clone bug!',
        shortTitle: 'Pythonic Syntax & Slicing',
        title: 'Pythonic Syntax, Slicing & Comprehensions',
        summary:
          'Python lets you express algorithms in half the lines using indentation blocks, tuple unpacking, slicing, and expressive comprehensions.',
        concepts: [
          {
            title: 'Dynamic Typing, Tuple Unpacking & F-Strings',
            detail:
              'Swap two variables in one line without a temp variable, unpack pairs directly in loops, and format output cleanly with f-strings.',
            code: `left, right = 0, len(nums) - 1
left, right = right, left       # 1-line swap!
MOD = 10**9 + 7                 # Arbitrary precision power
print(f"Range: [{left}, {right}]")`,
          },
          {
            title: 'Slicing, `enumerate` & `zip`',
            detail:
              'Negative indices count from the end (`arr[-1]`), `arr[::-1]` reverses a sequence, and `enumerate`/`zip` eliminate clumsy manual index counters.',
            code: `arr = [10, 20, 30, 40]
last = arr[-1]                  # 40
rev = arr[::-1]                 # [40, 30, 20, 10]

for idx, val in enumerate(arr): # Index + value cleanly
    pass
for w, v in zip(weights, vals): # Walk 2 lists in lockstep
    pass`,
          },
          {
            title: 'List, Dict & Set Comprehensions',
            detail:
              'Build transformed lists, adjacency lists, and filtered sets in one readable, C-speed expression.',
            code: `squares = [x * x for x in range(1, 6)]        # [1, 4, 9, 16, 25]
evens = [x for x in nums if x % 2 == 0]
adj = [[] for _ in range(n)]                  # Safe independent empty lists!
pos_map = {val: i for i, val in enumerate(nums)}`,
          },
        ],
        pitfall:
          'Pitfall: NEVER create a 2D grid or adjacency list with `adj = [[]] * n`! That copies the SAME list reference `n` times so appending to `adj[0]` mutates EVERY row! Always write `adj = [[] for _ in range(n)]`.',
        check: {
          question: 'Why is `grid = [[0] * 3] * 3` a dangerous bug in Python?',
          options: [
            { id: 'a', text: 'All 3 rows point to the EXACT SAME inner list object—changing `grid[0][0] = 9` also changes `grid[1][0]` and `grid[2][0]`! Use `[[0] * 3 for _ in range(3)]`.', correct: true },
            { id: 'b', text: 'Python does not allow nested lists.', correct: false },
          ],
          explanation: 'List comprehension `[... for _ in range(rows)]` creates a fresh independent list on every iteration.',
        },
      },
      {
        id: 'core-paradigm',
        num: '1.2',
        storyLabId: 'python-paradigm',
        episodeTitle: 'Episode 2 · Stopping the Recursive Call Explosion',
        storyHook:
          'Your recursive solver is redoing the exact same work dozens of times! Toggle `@lru_cache(maxsize=None)` below and watch exponential chaos collapse into instant cache hits!',
        shortTitle: 'Functions, Lambdas & OOP',
        title: 'Functions, Lambdas, Generators & Python OOP',
        summary:
          'Write clean reusable abstractions with type-hinted functions, `lambda` sort keys, memory-efficient generators, and concise `@dataclass` OOP models.',
        concepts: [
          {
            title: 'Functions, Type Hints & `lambda` Keys',
            detail:
              'Add optional type hints for clarity and pass `lambda` key functions to `sort()`, `min()`, and `max()`.',
            code: `def can_finish(piles: list[int], speed: int, h: int) -> bool:
    return sum((p + speed - 1) // speed for p in piles) <= h

# Sort intervals by end time, tie-break by start time
intervals.sort(key=lambda iv: (iv[1], iv[0]))`,
          },
          {
            title: 'Python OOP: Classes, `self` & `@dataclass`',
            detail:
              'Define classes cleanly with `__init__` and `self`, or use `@dataclass` to auto-generate `__init__`, `__repr__`, and comparisons.',
            code: `from dataclasses import dataclass

@dataclass(order=True)
class Task:
    priority: int
    name: str

class DSU:
    def __init__(self, n: int):
        self.parent = list(range(n))
    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x`,
          },
          {
            title: 'Generators (`yield`) & Memoization (`@lru_cache`)',
            detail:
              'Generators stream values lazily in O(1) memory, and `@lru_cache(None)` turns recursive DP functions into top-down memoized DP in 1 line!',
            code: `from functools import lru_cache

@lru_cache(maxsize=None)
def ways(i: int, rem: int) -> int:
    if rem == 0: return 1
    if i == len(coins) or rem < 0: return 0
    return ways(i, rem - coins[i]) + ways(i + 1, rem)`,
          },
        ],
        pitfall:
          'Pitfall: Never use a mutable default argument like `def dfs(u, path=[]):`—the same list persists across separate calls! Use `path=None` and initialize `if path is None: path = []`.',
        check: {
          question: 'What does `@lru_cache(maxsize=None)` do when placed above a recursive function in Python?',
          options: [
            { id: 'a', text: 'Automatically caches return values by input arguments so repeated overlapping subproblems run in O(1) (instant top-down DP!).', correct: true },
            { id: 'b', text: 'Runs the function on multiple CPU cores in parallel.', correct: false },
          ],
          explanation: 'Just watch Python’s default recursion depth limit (1,000) and raise it with `sys.setrecursionlimit(300000)` when needed!',
        },
      },
      {
        id: 'types-structs',
        num: '1.3',
        storyLabId: 'python-types',
        episodeTitle: 'Episode 3 · The Infinite Vault & Hash Gatekeeper',
        storyHook:
          'Multiply numbers past 64-bit limits to watch Python’s `int` expand effortlessly—then test why `set()` accepts an immutable `tuple` but rejects a mutable `list`!',
        shortTitle: 'Data Model & Zero Overflow',
        title: 'Python Data Model, Unlimited Ints & Mutability',
        summary:
          'Python `int` grows dynamically to unlimited precision (zero overflow!), while distinguishing mutable vs hashable immutable types unlocks sets & dictionaries.',
        concepts: [
          {
            title: 'Arbitrary-Precision `int` (Zero Overflow!)',
            detail:
              'Unlike 32-bit `i32`/`int`, Python integers automatically expand to arbitrary digits—`10**100` works seamlessly! Use `//` for exact integer division (not `/`).',
            code: `big = 10**30 + 7          # Never overflows!
mid = (left + right) // 2 # Exact floor integer division (not float /)
ans = pow(base, exp, MOD) # Built-in O(log exp) modular exponentiation!`,
          },
          {
            title: 'Hashable Keys (`tuple`, `str`, `int`) vs Mutable (`list`, `dict`)',
            detail:
              'Only immutable types can be keys in a `dict` or elements in a `set`. Convert a sorted character list or grid coordinates to a `tuple` to hash them!',
            code: `visited = set()
visited.add((row, col))           # Tuples are immutable & hashable!
key = tuple(sorted(word))         # Canonical anagram key for dict`,
          },
          {
            title: 'Reference Counting, GC & Recursion Limit',
            detail:
              'Python frees objects automatically via Reference Counting + Garbage Collector, and caps call stacks at 1,000 frames unless raised.',
            code: `import sys
sys.setrecursionlimit(300_000)    # Mandatory for deep Tree/Graph DFS!`,
          },
        ],
        pitfall:
          'Pitfall: Using `/` instead of `//` on huge integers converts them to 53-bit `float`, silently losing precision past `2⁵³ ≈ 9×10¹⁵`! Always use `//` for integer division.',
        check: {
          question: 'Why can you put `(r, c)` (a tuple) inside a Python `set()`, whereas `[r, c]` (a list) raises `TypeError: unhashable type`?',
          options: [
            { id: 'a', text: 'Because tuples are immutable so their hash never changes, while lists can be mutated after insertion.', correct: true },
            { id: 'b', text: 'Because sets only accept strings and tuples.', correct: false },
          ],
          explanation: 'Immutability guarantees hash stability inside hash tables (`dict` and `set`).',
        },
      },
      {
        id: 'collections-io',
        num: '1.4',
        storyLabId: 'python-collections',
        episodeTitle: 'Episode 4 · Escaping the `list.pop(0)` Traffic Jam',
        storyHook:
          'Watch why `list.pop(0)` forces every waiting item to shift left in O(N)—switch to `collections.deque.popleft()` for O(1) speed, and stream live tokens into `Counter`!',
        shortTitle: 'Stdlib & Fast I/O',
        title: 'CP Standard Library (`heapq`, `bisect`, `collections`) & Fast I/O',
        summary:
          'Python’s standard library ships C-accelerated implementations of deques, counters, heaps, and binary search—vital for passing strict contest time limits.',
        concepts: [
          {
            title: '`collections.deque`, `defaultdict` & `Counter`',
            detail:
              'Never call `list.pop(0)` in BFS (that’s O(N)!). Always use `deque.popleft()` for true O(1) queues, and `Counter` for instant frequency maps.',
            code: `from collections import deque, defaultdict, Counter

freq = Counter(nums)               # Instant O(N) frequency dict!
adj = defaultdict(list)            # Auto-creates empty list per node
q = deque([start])
while q:
    u = q.popleft()                # True O(1) FIFO pop!`,
          },
          {
            title: '`heapq` (Min/Max Heap) & `bisect` (Binary Search)',
            detail:
              '`heapq` is a Min-Heap (push `-x` for a Max-Heap!). `bisect_left` and `bisect_right` run C-speed O(log N) boundary binary search.',
            code: `import heapq
from bisect import bisect_left, bisect_right

pq = []
heapq.heappush(pq, (0, src))       # Min-Heap by distance
d, u = heapq.heappop(pq)

idx = bisect_left(sorted_arr, target) # First index with arr[i] >= target`,
          },
          {
            title: 'Fast Contest I/O (`sys.stdin.read`)',
            detail:
              'Repeated `input()` and `print()` calls are slow on 10⁵ lines. Read all tokens once and flush answers in a single `sys.stdout.write`.',
            code: `import sys

tokens = sys.stdin.read().split()
n = int(tokens[0])
out = [str(ans)]
sys.stdout.write("\\n".join(out) + "\\n")`,
          },
        ],
        pitfall:
          'Pitfall: Using `queue.pop(0)` on a regular Python `list` shifts every remaining element left in O(N), turning an O(V+E) BFS into O(V²)! Always use `collections.deque`.',
        check: {
          question: 'How do you simulate a Max-Heap in Python using the built-in `heapq` module?',
          options: [
            { id: 'a', text: 'Push negated values `-x` into the Min-Heap and negate again (`-heapq.heappop(h)`) when reading.', correct: true },
            { id: 'b', text: 'Pass `reverse=True` to `heapq.heappush()`.', correct: false },
          ],
          explanation: 'Negating numbers gives clean O(log N) Max-Heap behavior with zero wrapper class overhead.',
        },
      },
    ],
    tracers: {
      compSlice: {
        label: 'Comprehension & Slicing',
        lines: [
          'nums = [3, 6, 1, 8, 4]',
          'evens = [x for x in nums if x % 2 == 0]',
          'rev = evens[::-1]',
          'total = sum(rev)',
          'print(f"rev={rev} total={total}")',
        ],
        trace: [
          { line: 0, vars: { nums: '[3, 6, 1, 8, 4]' }, out: '', note: 'Create dynamic Python `list` object on the Heap.' },
          { line: 1, vars: { nums: '[3, 6, 1, 8, 4]', evens: '[6, 8, 4]' }, out: '', note: 'List comprehension filters even numbers in a single C-speed pass.' },
          { line: 2, vars: { evens: '[6, 8, 4]', rev: '[4, 8, 6]' }, out: '', note: 'Slice `[::-1]` creates a reversed copy cleanly.' },
          { line: 3, vars: { rev: '[4, 8, 6]', total: 18 }, out: '', note: 'Built-in `sum()` adds all items with arbitrary-precision `int`.' },
          { line: 4, vars: { rev: '[4, 8, 6]', total: 18 }, out: 'rev=[4, 8, 6] total=18', note: 'Formats and prints result via f-string!' },
        ],
      },
      counterTrace: {
        label: 'Counter & OOP Dataclass',
        lines: [
          'from collections import Counter',
          'words = ["go", "py", "go", "rs"]',
          'freq = Counter(words)',
          'top_word, count = freq.most_common(1)[0]',
          'print(f"Top: {top_word} ({count}x)")',
        ],
        trace: [
          { line: 1, vars: { words: '["go","py","go","rs"]' }, out: '', note: 'Input list of string tokens.' },
          { line: 2, vars: { freq: '{"go": 2, "py": 1, "rs": 1}' }, out: '', note: '`Counter` builds an O(N) hash frequency map in 1 line!' },
          { line: 3, vars: { top_word: '"go"', count: 2 }, out: '', note: 'Tuple unpacking extracts top key & count directly.' },
          { line: 4, vars: { top_word: '"go"', count: 2 }, out: 'Top: go (2x)', note: 'Outputs the most frequent token!' },
        ],
      },
    },
  },

  /* ==========================================================================
     C++20 LEARNING TRACK
     ========================================================================== */
  cpp: {
    id: 'cpp',
    storyArc: 'Mission: Velocity — Grandmaster Contest Engine',
    trackTitle: 'C++20 Competitive & Systems Fundamentals',
    trackSubtitle:
      'Master modern C++ (`const`, references `&`, `long long`, RAII, and the STL powerhouse) for sub-10ms contest submissions and systems interviews.',
    modules: [
      {
        id: 'syntax',
        num: '1.1',
        storyLabId: 'cpp-syntax',
        episodeTitle: 'Episode 1 · Fast I/O, `const` Safety & Range Loops',
        storyHook:
          'Untie `cin`/`cout` for 10x faster input parsing, lock constants with `const` / `constexpr`, and avoid `int` overflow with `long long` (`1LL`).',
        shortTitle: 'Syntax & Fast I/O',
        title: 'C++ Syntax, `const`, `long long` & Fast I/O',
        summary:
          'Modern C++ gives deterministic native speed. Pair `ios::sync_with_stdio(false)` with `long long` (`1LL * a * b`) and range-based `for` loops.',
        concepts: [
          {
            title: '`const`, `auto` & 64-Bit `long long`',
            detail:
              'Use `const` for read-only values, `long long` whenever products or prefix sums can exceed `2×10⁹`, and `1LL * a * b` to promote before multiplication.',
            code: `constexpr long long MOD = 1'000'000'007LL;
int a = 100'000, b = 100'000;
long long prod = 1LL * a * b; // Safe 64-bit promotion!`,
          },
          {
            title: 'Range-Based `for` & Structured Bindings',
            detail:
              'Iterate cleanly by `const auto&` to avoid copying structs/strings, and unpack `pair` or `tuple` elements directly with `auto [u, v]`.',
            code: `for (const auto& [u, w] : adj[node]) {
    dist[u] = min(dist[u], dist[node] + w);
}`,
          },
          {
            title: 'Contest Fast I/O Boilerplate',
            detail:
              'Default `cin`/`cout` flushes on every `endl` and syncs with C `stdio`. Untie them and always print `"\\n"` instead of `endl`.',
            code: `ios::sync_with_stdio(false);
cin.tie(nullptr);
cout << ans << '\\n'; // 10x faster than endl!`,
          },
        ],
        pitfall:
          'Pitfall: Calling `v.size() - 1` when `vector<int> v` is empty! `v.size()` returns unsigned `size_t`, so `0 - 1` wraps to `1.8×10¹⁹`! Use `ssize(v)` (C++20) or `(int)v.size()`.',
        check: {
          question: 'Why does `long long x = 100000 * 100000;` still overflow in C++?',
          options: [
            { id: 'a', text: 'Because both operands are 32-bit `int`, so `100000 * 100000` overflows in 32-bit BEFORE being assigned to `long long`! Write `1LL * 100000 * 100000`.', correct: true },
            { id: 'b', text: 'Because `long long` can only hold numbers up to 10⁶.', correct: false },
          ],
          explanation: 'Multiplying by `1LL` promotes the expression to 64-bit `long long` before the multiplication runs.',
        },
      },
      {
        id: 'paradigm',
        num: '1.2',
        storyLabId: 'cpp-memory',
        episodeTitle: 'Episode 2 · Pass-by-Reference (`&`) vs Expensive Copies',
        storyHook:
          'Passing a 10⁵-element `vector` by value inside recursion copies the entire array on every call (`O(N²)` TLE!). Pass by `const vector<int>&` for O(1) zero-copy!',
        shortTitle: 'References & Lambdas',
        title: 'References (`&`), RAII & Recursive Lambdas',
        summary:
          'Passing large containers by `const T&` avoids O(N) clones, and C++14/20 `auto` lambdas let you write clean local comparators and recursive DFS helpers.',
        concepts: [
          {
            title: 'Zero-Copy `const T&` & Mutable `T&`',
            detail:
              'Pass read-only arrays/strings as `const vector<int>&` and mutable accumulators as `vector<int>&` so recursive DFS never copies buffers.',
            code: `void dfs(int u, const vector<vector<int>>& adj, vector<bool>& vis) {
    vis[u] = true;
    for (int v : adj[u]) if (!vis[v]) dfs(v, adj, vis);
}`,
          },
          {
            title: 'Custom Comparators & Lambdas',
            detail:
              'Pass inline lambdas directly to `std::sort` or `std::lower_bound` without writing external static helper functions.',
            code: `sort(intervals.begin(), intervals.end(), [](const auto& a, const auto& b) {
    return a[1] < b[1]; // Sort by end time ascending
});`,
          },
          {
            title: 'RAII & Smart Pointers (`unique_ptr`)',
            detail:
              'Containers like `vector`, `string`, and `unique_ptr` automatically free their Heap memory at scope exit—zero `delete` or Garbage Collector pauses.',
            code: `auto node = make_unique<TrieNode>(); // Freed deterministically on scope exit!`,
          },
        ],
        pitfall:
          'Pitfall: Writing `int sum(vector<int> a)` inside a tight loop or recursion copies the whole vector every call, silently turning O(N) into O(N²) TLE!',
        check: {
          question: 'Why should you pass `const vector<int>& nums` instead of `vector<int> nums` to a helper function?',
          options: [
            { id: 'a', text: 'It passes a zero-cost read-only reference instead of allocating and copying all N elements on every function call.', correct: true },
            { id: 'b', text: 'Because C++ forbids passing `vector<int>` by value.', correct: false },
          ],
          explanation: '`const T&` gives O(1) call overhead while guaranteeing the function cannot accidentally mutate the caller’s vector.',
        },
      },
      {
        id: 'types-structs',
        num: '1.3',
        storyLabId: 'cpp-templates',
        episodeTitle: 'Episode 3 · `struct`, `optional` & Overflow-Safe Types',
        storyHook:
          'Model nodes, weighted edges, and optional results cleanly with `struct`, `array<int, 3>`, and `std::optional<int>` instead of magic `-1` sentinels.',
        shortTitle: 'Structs & Optional',
        title: 'Structs, `std::array`, `optional` & Bit Widths',
        summary:
          'Value-type `struct`s sit contiguously in `vector<Edge>` for maximum CPU cache locality, while `std::optional` makes missing results explicit.',
        concepts: [
          {
            title: 'Cache-Friendly `struct` & `std::array`',
            detail:
              'Fixed-size `array<int, 3>` and flat `struct`s avoid pointer chasing and Heap allocations inside `vector`.',
            code: `struct Edge { int to, w; };
vector<vector<Edge>> adj(n);
adj[u].push_back({v, weight});`,
          },
          {
            title: 'Explicit Absence with `std::optional`',
            detail:
              'Return `std::nullopt` instead of ambiguous sentinel values when `-1` could be a valid result.',
            code: `optional<int> findFirst(const vector<int>& a, int target) {
    auto it = lower_bound(a.begin(), a.end(), target);
    if (it == a.end() || *it != target) return nullopt;
    return (int)(it - a.begin());
}`,
          },
        ],
        pitfall:
          'Pitfall: Creating `new Node()` per tree/trie vertex in tight contest time limits fragments the Heap—prefer an arena `vector<Node>` indexed by `int`!',
        check: {
          question: 'Why is `vector<Edge>` (value structs) faster than `vector<Edge*>` (heap pointers) during graph traversals?',
          options: [
            { id: 'a', text: 'Because `vector<Edge>` packs all edge structs contiguously in RAM for CPU cache-line prefetching without pointer indirection.', correct: true },
            { id: 'b', text: 'Because `Edge*` pointers cannot store integers.', correct: false },
          ],
          explanation: 'Contiguous memory layout is one of C++’s biggest performance advantages in contests and systems engineering.',
        },
      },
      {
        id: 'collections-io',
        num: '1.4',
        storyLabId: 'cpp-stl',
        episodeTitle: 'Episode 4 · Mastering the C++ STL Powerhouse',
        storyHook:
          'Pair `vector`, `unordered_map`, `deque`, `priority_queue`, and `<algorithm>` (`lower_bound`, `sort`, `nth_element`) to solve almost any CP problem in 25 lines.',
        shortTitle: 'STL & Algorithms',
        title: 'STL Containers (`vector`, `map`, `priority_queue`, `lower_bound`)',
        summary:
          'Know every STL container’s time complexity and direction: `priority_queue<int>` is a Max-Heap by default; add `greater<>` for a Min-Heap.',
        concepts: [
          {
            title: '`vector`, `deque` & `unordered_map`',
            detail:
              '`vector` gives O(1) random access; `deque` gives O(1) `pop_front`/`pop_back` for Sliding Window Max; `unordered_map` gives O(1) avg hash lookup.',
            code: `deque<int> dq;                    // O(1) push/pop both ends
unordered_map<int, int> freq;     // Hash map
freq[x]++;`,
          },
          {
            title: '`priority_queue` (Max vs Min-Heap) & `set`',
            detail:
              'By default `priority_queue<int>` pops the LARGEST element. Pass `vector<int>, greater<int>` for Dijkstra’s Min-Heap!',
            code: `priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> minPq;
minPq.push({0, src});
auto [d, u] = minPq.top(); minPq.pop();`,
          },
          {
            title: '`<algorithm>`: `lower_bound`, `upper_bound` & `sort`',
            detail:
              '`lower_bound` finds the first element `>= x` in O(log N). Subtract `.begin()` to get the 0-based index.',
            code: `sort(a.begin(), a.end());
int idx = (int)(lower_bound(a.begin(), a.end(), target) - a.begin());`,
          },
        ],
        pitfall:
          'Pitfall: Calling `std::lower_bound(mySet.begin(), mySet.end(), x)` on a `std::set` runs in O(N) time! Always call the member method `mySet.lower_bound(x)` for O(log N).',
        check: {
          question: 'How do you turn C++’s default Max-Heap `priority_queue<int>` into a Min-Heap?',
          options: [
            { id: 'a', text: 'Declare `priority_queue<int, vector<int>, greater<int>> pq;` (or push `-x`).', correct: true },
            { id: 'b', text: 'Call `pq.sort()` after every insertion.', correct: false },
          ],
          explanation: 'Using `greater<int>` (or `greater<>`) flips the comparator so the smallest element sits at `pq.top()`.',
        },
      },
    ],
    tracers: {
      stlTrace: {
        label: 'Vector, Sort & Lower Bound',
        lines: [
          'vector<int> a = {9, 2, 7, 4};',
          'sort(a.begin(), a.end());',
          'auto it = lower_bound(a.begin(), a.end(), 5);',
          'int idx = (int)(it - a.begin());',
          'cout << "first>=5 at idx " << idx << "\\n";',
        ],
        trace: [
          { line: 0, vars: { a: '{9, 2, 7, 4}' }, out: '', note: 'Allocate contiguous `vector<int>` on the Heap with RAII cleanup.' },
          { line: 1, vars: { a: '{2, 4, 7, 9}' }, out: '', note: '`std::sort` sorts in-place in O(N log N) Introsort.' },
          { line: 2, vars: { a: '{2, 4, 7, 9}', '*it': 7 }, out: '', note: '`lower_bound` binary-searches the first element `>= 5` (`7`).' },
          { line: 3, vars: { idx: 2, 'a[2]': 7 }, out: '', note: 'Subtract `a.begin()` to convert iterator to 0-based index `2`.' },
          { line: 4, vars: { idx: 2 }, out: 'first>=5 at idx 2', note: 'Prints answer via fast `\\n`!' },
        ],
      },
      refTrace: {
        label: 'Const Ref & Min-Heap',
        lines: [
          'priority_queue<int, vector<int>, greater<>> pq;',
          'for (int x : {14, 5, 9}) pq.push(x);',
          'int smallest = pq.top(); pq.pop();',
          'cout << "popped=" << smallest << "\\n";',
        ],
        trace: [
          { line: 0, vars: { pq: 'empty min-heap' }, out: '', note: 'Initialize Min-Heap using `greater<>` comparator.' },
          { line: 1, vars: { pq: '[5, 14, 9]', top: 5 }, out: '', note: 'Pushed 14, 5, 9; smallest (`5`) bubbles to `pq.top()` in O(log N).' },
          { line: 2, vars: { pq: '[9, 14]', smallest: 5 }, out: '', note: 'Read `5` from top and pop it in O(log N).' },
          { line: 3, vars: { smallest: 5 }, out: 'popped=5', note: 'Outputs `popped=5`!' },
        ],
      },
    },
  },
};
