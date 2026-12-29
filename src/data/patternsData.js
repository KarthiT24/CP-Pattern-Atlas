import { DIFFERENCE_ARRAY_VARIANT, EXTRA_APPROACHES } from './advancedPatternsData';
import { MONOTONIC_DEQUE_VARIANT, NEW_EXPERT_APPROACHES } from './expertPatternsData';

export const THEMES = [
  {
    id: 'editorial-light',
    name: 'Solaris Editorial',
    badge: 'Warm Cream & Terracotta',
    mode: 'light',
    previewColors: ['#F6F1E7', '#D94E28', '#157356'],
  },
  {
    id: 'tokyo-cyber',
    name: 'Synthwave Cyber',
    badge: 'Ultraviolet & Magenta',
    mode: 'dark',
    previewColors: ['#0B0516', '#EC4899', '#06B6D4'],
  },
  {
    id: 'nordic-daylight',
    name: 'Nordic Aurora',
    badge: 'Glacier & Royal Cobalt',
    mode: 'light',
    previewColors: ['#EBF1F8', '#1D4ED8', '#0D9488'],
  },
  {
    id: 'forest-matcha',
    name: 'Monokai Espresso',
    badge: 'Dark Roast & Amber Gold',
    mode: 'dark',
    previewColors: ['#181512', '#D97706', '#8EC07C'],
  },
];

const CORE_APPROACHES = [
  {
    id: 'two-pointers',
    title: 'Two Pointers',
    category: 'Array & Range Patterns',
    badge: 'Core Foundation',
    shortDesc: 'Coordinate two indices across a sequence to prune O(N²) search spaces down to O(N) in O(1) space.',
    iconName: 'GitCompareArrows',
    overviewSummary:
      'Instead of using nested loops (i and j) that blindly test every possible pair in O(N²) time, Two Pointers uses structural properties of the data (like sorted order or in-place partitioning) so that each step eliminates an entire row or column of redundant states.',
    variants: [
      {
        id: 'opposite-ends',
        name: 'Opposite Ends (Converging)',
        subtitle: 'L starts at 0, R starts at N - 1, moving toward the center',
        tag: 'Most Common',
        timeComplexity: 'O(N) (or O(N log N) if sorting)',
        spaceComplexity: 'O(1) auxiliary space',
        eli10Analogy:
          'Imagine you have a row of books arranged from thinnest (on the far left) to thickest (on the far right), and you want two books whose combined thickness is exactly 25mm. You put your Left finger on the thinnest book (2mm) and your Right finger on the thickest book (20mm). Their sum is 22mm—too thin! Since your Right finger is ALREADY on the thickest book in the entire shelf, pairing that 2mm book with ANY other book will be even thinner! So you can confidently slide your Left finger one book to the right without checking any other pairs for that 2mm book!',
        confidenceCheck: {
          question: 'In a sorted array `[2, 5, 9, 14]`, L is at `2` and R is at `14` (sum = 16). If your target sum is `11`, which pointer should you move and why?',
          options: [
            { id: 'a', text: 'Move R left (R--)! Because 2 + 14 = 16 is too large, and 2 is already the smallest possible partner for 14, so 14 is too big!', correct: true },
            { id: 'b', text: 'Move L right (L++), which would make the sum even bigger (5 + 14 = 19).', correct: false },
          ],
          explanation: 'Spot on! Moving R left decreases the sum toward 11, eliminating 14 in one step!',
        },
        practiceProblems: [
          { title: 'Two Sum II - Input Array Is Sorted', platform: 'LeetCode 167', difficulty: 'Medium', url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' },
          { title: '3Sum', platform: 'LeetCode 15', difficulty: 'Medium', url: 'https://leetcode.com/problems/3sum/' },
          { title: 'Container With Most Water', platform: 'LeetCode 11', difficulty: 'Medium', url: 'https://leetcode.com/problems/container-with-most-water/' },
          { title: 'Sum of Two Values', platform: 'CSES 1640', difficulty: 'Easy', url: 'https://cses.fi/problemset/task/1640' },
        ],
        howItWorks: {
          headline: 'Start at both extremes and use monotonic feedback to eliminate N elements per step.',
          mentalModel:
            'Imagine searching for two numbers in a sorted array that sum to a Target. By placing Left (L) at the smallest element and Right (R) at the largest element, you stand at the saddle point of the search space: moving L right strictly increases the sum, and moving R left strictly decreases the sum.',
          invariant:
            'At any point (L, R), every pair (L, k) with k > R has already been proven too large, and every pair (k, R) with k < L has already been proven too small. Thus, incrementing L or decrementing R never skips a valid solution.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Brute Force (Nested Loops)',
              complexity: 'Time: O(N²) | Space: O(1)',
              description:
                'For each index i from 0 to N-1, scan every j from i+1 to N-1. If A[0] + A[N-1] is already too small, Brute Force still wastes time checking A[0] + A[N-2], A[0] + A[N-3], etc.',
              operationsFor100k: '~5,000,000,000 (5×10⁹ ops → TLE!)',
            },
            optimal: {
              title: 'Converging Two Pointers',
              complexity: 'Time: O(N) | Space: O(1)',
              description:
                'If A[L] + A[R] < Target, since A[R] is the largest remaining element, A[L] paired with ANY earlier element is also < Target. We immediately discard A[L] and do L++ in 1 step!',
              operationsFor100k: '~100,000 (10⁵ ops → 0.01s AC!)',
            },
          },
          workflowSteps: [
            {
              step: '1. Initialize at Extremes',
              detail: 'Set L = 0 (minimum value) and R = N - 1 (maximum value) on a sorted array or string.',
            },
            {
              step: '2. Evaluate Current Pair State',
              detail: 'Compute the metric at (L, R) — e.g., currentSum = arr[L] + arr[R], or area = min(H[L], H[R]) * (R - L).',
            },
            {
              step: '3. Prune One Extreme',
              detail: 'If sum < target, we need a larger value → L++. If sum > target, we need a smaller value → R--. In container problems, move the pointer that limits the bottleneck.',
            },
            {
              step: '4. Terminate When Pointers Cross',
              detail: 'Stop when L >= R (every valid pair has been either checked or mathematically ruled out).',
            },
          ],
        },
        whenToApply: {
          prerequisites: [
            {
              title: 'Sorted Order (or Sortable Input)',
              desc: 'The array is already sorted, OR you are allowed to sort it in O(N log N) without losing required original indices (or you store {value, original_index} pairs).',
            },
            {
              title: 'Monotonic Directional Decision',
              desc: 'Moving L++ must predictably push your metric in one direction (e.g., larger sum), while moving R-- pushes it in the opposite direction (e.g., smaller sum).',
            },
            {
              title: 'Symmetric or Pair/Triplet Relation',
              desc: 'You are comparing ends (Palindrome check), finding pairs/triplets (2Sum, 3Sum, 4Sum), or bounding a range from outside in (Trapping Rain Water, Container With Most Water).',
            },
          ],
          constraintSignals: [
            {
              constraint: 'N ≤ 10⁵ or 10⁶',
              meaning: 'O(N²) will Time Limit Exceed (TLE). You MUST use O(N) or O(N log N).',
              verdict: 'Strong Signal',
            },
            {
              constraint: 'N ≤ 2000 – 5000 (for 3Sum / Triplets)',
              meaning: 'O(N³) will TLE, but fixing i in an outer loop + O(N) Two Pointers gives O(N²) which passes easily!',
              verdict: 'Classic 3Sum Signal',
            },
            {
              constraint: 'O(1) Extra Space Required',
              meaning: 'A Hash Map (O(N) space) is forbidden or suboptimal; sorting + Two Pointers uses O(1) auxiliary memory.',
              verdict: 'Space Signal',
            },
          ],
          whenNotToApply: [
            {
              trap: 'Target depends on Contiguous Subarray Sum with Negative Numbers',
              whyItFails:
                'Converging pointers jump from both ends; they do not maintain a contiguous subarray. Even for two-pointer windowing, negative numbers break monotonicity.',
              insteadUse: 'Prefix Sum + Hash Map (or Ordered Set).',
            },
            {
              trap: 'Both L++ and R-- Change the Metric in the Same Unpredictable Way',
              whyItFails:
                'If the array is unsorted and cannot be sorted (e.g., subarray order is fixed and values oscillate wildly), you cannot decide whether to move L or R.',
              insteadUse: 'Hash Map, Monotonic Stack, or Divide & Conquer.',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Given a 1-indexed sorted array, find two numbers that add up to target..."',
            signalType: 'Direct Keyword',
            translation: 'Sorted + Pair Sum → Immediately place L = 0, R = n - 1.',
            example: 'Two Sum II / Pair with Target Sum',
          },
          {
            phrase: '"Find all unique triplets [a, b, c] such that a + b + c == 0..."',
            signalType: 'K-Sum Reduction',
            translation: 'Sort first! Fix index i, then run Opposite-Ends Two Pointers on [i + 1 ... n - 1] while skipping duplicates.',
            example: '3Sum / 3Sum Closest',
          },
          {
            phrase: '"Find two lines that together with the x-axis form a container holding the most water..."',
            signalType: 'Bottleneck Elimination',
            translation: 'Width shrinks every step (R - L), so the only way to beat current area is to discard the shorter height: if H[L] < H[R] then L++ else R--.',
            example: 'Container With Most Water / Trapping Rain Water',
          },
          {
            phrase: '"Minimize the maximum pair sum / Boats to save people with weight limit W..."',
            signalType: 'Greedy Pairing',
            translation: 'Sort weights. Pair the heaviest person (R) with the lightest possible person (L). If they fit together, L++ and R--; otherwise heaviest goes alone (R--).',
            example: 'Boats to Save People / Minimize Maximum Pair Sum',
          },
        ],
        templates: {
          cpp: `// Opposite-Ends Two Pointers Template (C++)
// Time: O(N) on sorted input | Space: O(1)
pair<int, int> solveOppositeEnds(const vector<int>& arr, int target) {
    int L = 0;
    int R = (int)arr.size() - 1;

    while (L < R) {
        long long currentSum = (long long)arr[L] + arr[R];

        if (currentSum == target) {
            return {L, R}; // Found target pair!
        }
        if (currentSum < target) {
            L++; // Sum too small -> move Left pointer right
        } else {
            R--; // Sum too large -> move Right pointer left
        }
    }
    return {-1, -1};
}`,
          rust: `// Opposite-Ends Two Pointers Template (Rust)
// Time: O(N) on sorted slice | Space: O(1)
fn solve_opposite_ends(arr: &[i32], target: i64) -> Option<(usize, usize)> {
    if arr.len() < 2 { return None; }
    let (mut l, mut r) = (0usize, arr.len() - 1);

    while l < r {
        let sum = arr[l] as i64 + arr[r] as i64;
        if sum == target {
            return Some((l, r)); // Found target pair!
        } else if sum < target {
            l += 1; // Sum too small -> move Left pointer right
        } else {
            r -= 1; // Sum too large -> move Right pointer left
        }
    }
    None
}`,
          python: `# Opposite-Ends Two Pointers Template (Python)
# Time: O(N) on sorted input | Space: O(1)
def solve_opposite_ends(arr: list[int], target: int) -> tuple[int, int]:
    L, R = 0, len(arr) - 1

    while L < R:
        current_sum = arr[L] + arr[R]

        if current_sum == target:
            return (L, R)
        elif current_sum < target:
            L += 1  # Need larger sum
        else:
            R -= 1  # Need smaller sum

    return (-1, -1)`,
          java: `// Opposite-Ends Two Pointers Template (Java)
public int[] solveOppositeEnds(int[] arr, int target) {
    int L = 0, R = arr.length - 1;

    while (L < R) {
        long currentSum = (long) arr[L] + arr[R];

        if (currentSum == target) {
            return new int[]{L, R};
        } else if (currentSum < target) {
            L++;
        } else {
            R--;
        }
    }
    return new int[]{-1, -1};
}`,
        },
      },
      {
        id: 'fast-and-slow',
        name: 'Fast & Slow (Tortoise & Hare)',
        subtitle: 'Both start at 0, moving in the same direction at different speeds (1x vs 2x)',
        tag: 'Cycles & Midpoints',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1) auxiliary space',
        eli10Analogy:
          'Imagine two kids running on a track: Tortoise takes 1 step per second, and Hare takes 2 steps per second. If the track is a straight road, when Hare hits the finish line, Tortoise is guaranteed to be standing at the exact halfway mark! And if the track secretly loops in a circle, Hare will eventually come up from behind and tap Tortoise on the shoulder—proving there is a loop without needing any breadcrumbs!',
        confidenceCheck: {
          question: 'Why is Fast (+2 steps) guaranteed to land on the exact same node as Slow (+1 step) inside a cycle without jumping over Slow?',
          options: [
            { id: 'a', text: 'Because Fast gains +2 while Slow moves +1, so the gap between them shrinks by exactly 1 node per step (4 -> 3 -> 2 -> 1 -> 0)!', correct: true },
            { id: 'b', text: 'Because cycles always have an even number of nodes.', correct: false },
          ],
          explanation: 'Shrinking the gap by 1 node every step means the distance can never skip from 1 to -1—it MUST hit 0!',
        },
        practiceProblems: [
          { title: 'Linked List Cycle II', platform: 'LeetCode 142', difficulty: 'Medium', url: 'https://leetcode.com/problems/linked-list-cycle-ii/' },
          { title: 'Find the Duplicate Number', platform: 'LeetCode 287', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-the-duplicate-number/' },
          { title: 'Middle of the Linked List', platform: 'LeetCode 876', difficulty: 'Easy', url: 'https://leetcode.com/problems/middle-of-the-linked-list/' },
          { title: 'Happy Number', platform: 'LeetCode 202', difficulty: 'Easy', url: 'https://leetcode.com/problems/happy-number/' },
        ],
        howItWorks: {
          headline: 'Move two pointers at different speeds (1 step vs 2 steps) to detect cycles or find proportional positions in one pass.',
          mentalModel:
            'Picture two runners on a track: Slow runs at 1x speed, Fast runs at 2x speed. On a straight track, when Fast hits the finish line (N), Slow is guaranteed to be at the exact midpoint (N/2). On a circular track, Fast will inevitably lap Slow from behind, closing the gap by 1 step every iteration.',
          invariant:
            'After k steps, slow is at position k and fast is at position 2k. The distance between them increases by +1 per step. If a cycle of length C exists, (2k - k) = k will eventually become a multiple of C, forcing them to land on the exact same node.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Hash Set / Visited Array',
              complexity: 'Time: O(N) | Space: O(N)',
              description:
                'Storing every visited node in a HashSet detects cycles easily, but consumes O(N) memory—which fails strict O(1) memory constraints or implicit functional graphs.',
              operationsFor100k: 'O(N) space (~8MB+ heap overhead)',
            },
            optimal: {
              title: "Floyd's Tortoise & Hare (Fast & Slow)",
              complexity: 'Time: O(N) | Space: O(1)',
              description:
                'Uses just two pointer variables. Detects a cycle in O(1) space, and resetting one pointer to head while moving both at 1x speed finds the exact cycle entry node!',
              operationsFor100k: '2 pointer variables (0 extra heap memory!)',
            },
          },
          workflowSteps: [
            {
              step: '1. Initialize Both at Start',
              detail: 'Set slow = head (or index 0) and fast = head (or index 0).',
            },
            {
              step: '2. Advance at 1x and 2x Speeds',
              detail: 'While fast and fast.next exist: advance slow = slow.next (1 step) and fast = fast.next.next (2 steps).',
            },
            {
              step: '3. Check Meeting or Termination',
              detail: 'If fast reaches null, there is NO cycle and slow sits at the exact middle! If slow == fast, a cycle is confirmed.',
            },
            {
              step: '4. Locate Cycle Entrance (Phase 2)',
              detail: 'Reset slow = head, keep fast at meeting point, and advance BOTH by 1 step until slow == fast.',
            },
          ],
        },
        whenToApply: {
          prerequisites: [
            {
              title: 'Sequential Traversal or Functional Graph (x -> f(x))',
              desc: 'Each state has a deterministic single "next" state: a Linked List (node.next), an array where values are indices (nums[i]), or a number transformation.',
            },
            {
              title: 'O(1) Extra Memory Requirement',
              desc: 'The problem forbids modifying the input array/list and requires O(1) extra space (ruling out visited[] arrays or HashSets).',
            },
          ],
          constraintSignals: [
            {
              constraint: 'Linked List with unknown length N',
              meaning: 'Finding the middle, 1/3rd point, or K-th from end in a single pass without pre-counting length.',
              verdict: 'Single-Pass Signal',
            },
            {
              constraint: '"Read-only array of size N+1 with values in [1..N]" + "O(1) extra space"',
              meaning: 'Pigeonhole principle guarantees a duplicate, which forms a cycle in the index-value graph i -> nums[i].',
              verdict: "Floyd's Cycle Signal",
            },
          ],
          whenNotToApply: [
            {
              trap: 'Graph Nodes Have Multiple Outgoing Edges',
              whyItFails:
                'Fast & Slow only works when each state has at most ONE deterministic next state (out-degree ≤ 1). In general graphs, use DFS/BFS.',
              insteadUse: 'DFS with 3-color visited states or Topological Sort.',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Determine if a linked list has a cycle / Find the node where the cycle begins..."',
            signalType: 'Classic Cycle',
            translation: 'Run slow (+1) and fast (+2). Once slow == fast, reset one pointer to head and step both by +1.',
            example: 'Linked List Cycle I & II',
          },
          {
            phrase: '"Find the duplicate number in an array of N+1 integers in [1, N] without modifying the array and using O(1) space..."',
            signalType: 'Array as Linked List',
            translation: 'Treat index -> nums[index] as a directed edge. The duplicate value has in-degree ≥ 2, making it the cycle entrance!',
            example: 'Find the Duplicate Number (LeetCode 287)',
          },
          {
            phrase: '"Repeatedly replace a number by the sum of the squares of its digits; check if it reaches 1 or loops..."',
            signalType: 'Implicit State Cycle',
            translation: 'Treat f(x) as .next! Run slow = f(slow) and fast = f(f(fast)) until fast == 1 or slow == fast.',
            example: 'Happy Number',
          },
        ],
        templates: {
          cpp: `// Floyd's Tortoise & Hare (Fast & Slow) Template (C++)
ListNode* detectCycleEntrance(ListNode* head) {
    ListNode *slow = head, *fast = head;

    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;          // 1x speed
        fast = fast->next->next;    // 2x speed

        if (slow == fast) {
            slow = head;            // Phase 2: Find entrance
            while (slow != fast) {
                slow = slow->next;
                fast = fast->next;
            }
            return slow;
        }
    }
    return nullptr;
}`,
          rust: `// Floyd's Tortoise & Hare (Fast & Slow) on Functional Graph / Duplicate Array (Rust)
// Time: O(N) | Space: O(1)
fn find_cycle_entrance(next_node: &[usize]) -> usize {
    let mut slow = next_node[0];
    let mut fast = next_node[next_node[0]];

    // Phase 1: Advance 1x vs 2x until they collide inside the cycle
    while slow != fast {
        slow = next_node[slow];
        fast = next_node[next_node[fast]];
    }

    // Phase 2: Reset slow to start and step both 1x to find entrance
    slow = 0;
    while slow != fast {
        slow = next_node[slow];
        fast = next_node[fast];
    }
    slow
}`,
          python: `# Floyd's Tortoise & Hare (Fast & Slow) Template (Python)
def detect_cycle_entrance(head):
    slow = fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

        if slow == fast:
            slow = head
            while slow != fast:
                slow = slow.next
                fast = fast.next
            return slow
    return None`,
          java: `// Floyd's Tortoise & Hare (Fast & Slow) Template (Java)
public ListNode detectCycleEntrance(ListNode head) {
    ListNode slow = head, fast = head;

    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;

        if (slow == fast) {
            slow = head;
            while (slow != fast) {
                slow = slow.next;
                fast = fast.next;
            }
            return slow;
        }
    }
    return null;
}`,
        },
      },
      {
        id: 'read-write',
        name: 'Same-Direction (Read / Write)',
        subtitle: 'Read pointer scans every element; Write pointer builds the valid prefix in-place',
        tag: 'In-Place Array Ops',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1) in-place',
        eli10Analogy:
          'Imagine sorting through a row of apples on a table where some are bruised: your Right hand (`Read`) walks down the whole row inspecting every single apple. Whenever `Read` finds a good apple, it hands it to your Left hand (`Write`), which places it neatly at the front of the table and moves 1 spot forward! Bad apples are simply skipped by `Write` and overwritten by future good apples!',
        confidenceCheck: {
          question: 'Why does the `Write` pointer never overwrite an element before the `Read` pointer has a chance to inspect it?',
          options: [
            { id: 'a', text: 'Because `Read` advances on EVERY step, while `Write` only advances on valid elements—so `Write` is always ≤ `Read`!', correct: true },
            { id: 'b', text: 'Because `Write` starts at the end of the array.', correct: false },
          ],
          explanation: 'Since Write ≤ Read at all times, any slot Write overwrites has already been inspected by Read!',
        },
        practiceProblems: [
          { title: 'Remove Duplicates from Sorted Array II', platform: 'LeetCode 80', difficulty: 'Medium', url: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/' },
          { title: 'Move Zeroes', platform: 'LeetCode 283', difficulty: 'Easy', url: 'https://leetcode.com/problems/move-zeroes/' },
          { title: 'Sort Colors (Dutch National Flag)', platform: 'LeetCode 75', difficulty: 'Medium', url: 'https://leetcode.com/problems/sort-colors/' },
        ],
        howItWorks: {
          headline: 'Partition or compact an array in a single pass using a scanner (Read) and a builder (Write).',
          mentalModel:
            'Think of Read as a quality inspector walking down a conveyor belt checking every item, and Write as a packer placing only approved items neatly at the front of the same belt. Because Read is always ≥ Write, Write never overwrites an uninspected element!',
          invariant:
            'At every step, the prefix arr[0 ... write - 1] contains the exact valid, compacted output discovered so far, while arr[write ... read - 1] holds discarded or redundant elements.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Repeated .erase() / Shifting Elements',
              complexity: 'Time: O(N²) | Space: O(1)',
              description:
                'Deleting an element in the middle of an array shifts all subsequent elements left by 1 (O(N) work). Doing this for every duplicate or zero results in O(N²) total shifts.',
              operationsFor100k: '~5×10⁹ shifts → TLE!',
            },
            optimal: {
              title: 'Read / Write Two Pointers',
              complexity: 'Time: O(N) | Space: O(1)',
              description:
                'Each element is read once by Read and written at most once by Write. Zero cascading shifts!',
              operationsFor100k: '100,000 reads + ≤100,000 writes → Instant AC!',
            },
          },
          workflowSteps: [
            {
              step: '1. Set Write at First Modifiable Slot',
              detail: 'Initialize write = 0 (or write = k when keeping at most k duplicates in a sorted array).',
            },
            {
              step: '2. Scan Forward with Read',
              detail: 'Loop read from 0 (or k) to N - 1, inspecting arr[read] at each index.',
            },
            {
              step: '3. Copy & Advance Write Only When Valid',
              detail: 'If arr[read] meets the keep condition (e.g., arr[read] != arr[write - k]), set arr[write] = arr[read] and increment write++.',
            },
            {
              step: '4. Return Write as New Length',
              detail: 'When read finishes, write equals the exact count of valid elements in the prefix arr[0 ... write - 1].',
            },
          ],
        },
        whenToApply: {
          prerequisites: [
            {
              title: 'In-Place Modification Required (O(1) Extra Space)',
              desc: 'The problem explicitly states "Do not allocate extra space for another array; modify the input array in-place with O(1) extra memory."',
            },
            {
              title: 'Relative Order Must Be Preserved',
              desc: 'Unlike swapping with the end of the array (which scrambles order), Read/Write preserves the exact original relative order of kept elements.',
            },
          ],
          constraintSignals: [
            {
              constraint: '"Modify nums in-place" + "Return new length k"',
              meaning: 'Dead giveaway for Read/Write pointers where the judge only inspects the first k elements of nums.',
              verdict: '100% Match Signal',
            },
          ],
          whenNotToApply: [
            {
              trap: 'You Need to Insert More Elements Than Currently Exist Without Buffer',
              whyItFails:
                'If Write ever moves faster than Read (e.g., duplicating zeros in-place from left to right), Write will overwrite elements before Read inspects them!',
              insteadUse: 'Run Read/Write backward from the end of the array (Right-to-Left).',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Remove duplicates from sorted array in-place such that each element appears at most k times..."',
            signalType: 'In-Place Deduplication',
            translation: 'Compare arr[read] against arr[write - k]. If different, arr[write++] = arr[read].',
            example: 'Remove Duplicates from Sorted Array I & II',
          },
          {
            phrase: '"Move all 0s to the end of the array while maintaining the relative order of non-zero elements..."',
            signalType: 'Stable Compaction',
            translation: 'Whenever arr[read] != 0, swap(arr[write], arr[read]) and increment write++.',
            example: 'Move Zeroes / Remove Element',
          },
        ],
        templates: {
          cpp: `// Same-Direction (Read / Write) Two Pointers Template (C++)
int removeDuplicatesAllowK(vector<int>& nums, int k = 1) {
    if ((int)nums.size() <= k) return nums.size();

    int write = k;
    for (int read = k; read < (int)nums.size(); read++) {
        if (nums[read] != nums[write - k]) {
            nums[write] = nums[read];
            write++;
        }
    }
    return write;
}`,
          rust: `// Same-Direction (Read / Write) Two Pointers Template (Rust)
// Modifies slice in-place in O(N) time & O(1) extra space
fn remove_duplicates_allow_k(nums: &mut [i32], k: usize) -> usize {
    if nums.len() <= k { return nums.len(); }

    let mut write = k;
    for read in k..nums.len() {
        if nums[read] != nums[write - k] {
            nums[write] = nums[read];
            write += 1;
        }
    }
    write
}`,
          python: `# Same-Direction (Read / Write) Two Pointers Template (Python)
def remove_duplicates_allow_k(nums: list[int], k: int = 1) -> int:
    if len(nums) <= k:
        return len(nums)

    write = k
    for read in range(k, len(nums)):
        if nums[read] != nums[write - k]:
            nums[write] = nums[read]
            write += 1
    return write`,
          java: `// Same-Direction (Read / Write) Two Pointers Template (Java)
public int removeDuplicatesAllowK(int[] nums, int k) {
    if (nums.length <= k) return nums.length;

    int write = k;
    for (int read = k; read < nums.length; read++) {
        if (nums[read] != nums[write - k]) {
            nums[write] = nums[read];
            write++;
        }
    }
    return write;
}`,
        },
      },
    ],
  },
  {
    id: 'sliding-window',
    title: 'Sliding Window',
    category: 'Array & Range Patterns',
    badge: 'Subarray Master',
    shortDesc: 'Maintain a dynamic or fixed contiguous range [L..R] to avoid recomputing overlapping subarray states.',
    iconName: 'PanelsTopLeft',
    overviewSummary:
      'Sliding Window is a specialized form of same-direction Two Pointers where instead of caring only about the two endpoint elements arr[L] and arr[R], you maintain an aggregate state (sum, frequency map, distinct count) over the ENTIRE contiguous range [L ... R].',
    variants: [
      {
        id: 'variable-window',
        name: 'Variable-Size (Caterpillar Window)',
        subtitle: 'Expand R to grow the window; shrink L in a while-loop when a constraint is violated',
        tag: 'High Frequency',
        timeComplexity: 'O(N) amortized (≤ 2N ops)',
        spaceComplexity: 'O(1) or O(K) for frequency map',
        eli10Analogy:
          'Picture an inchworm (caterpillar) crawling right along a ruler: its front head (`R`) stretches right to eat more numbers. Whenever the worm’s stomach (`windowSum`) gets too full (exceeds the budget), its back tail (`L`) pulls forward to drop numbers from the back until its stomach is comfortable again! Notice that neither the head nor the tail ever moves backward!',
        confidenceCheck: {
          question: 'Wait—Variable Sliding Window has a `while` loop inside a `for` loop! Why is its time complexity O(N) instead of O(N²)?',
          options: [
            { id: 'a', text: 'Because `L` never resets to 0! Across the ENTIRE program, `R` moves right N times and `L` moves right at most N times (N + N = 2N = O(N))!', correct: true },
            { id: 'b', text: 'Because the while loop never runs.', correct: false },
          ],
          explanation: 'Each element enters the window once (via R++) and leaves the window at most once (via L++). Total operations ≤ 2N!',
        },
        practiceProblems: [
          { title: 'Longest Substring Without Repeating Characters', platform: 'LeetCode 3', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
          { title: 'Minimum Size Subarray Sum', platform: 'LeetCode 209', difficulty: 'Medium', url: 'https://leetcode.com/problems/minimum-size-subarray-sum/' },
          { title: 'Max Consecutive Ones III', platform: 'LeetCode 1004', difficulty: 'Medium', url: 'https://leetcode.com/problems/max-consecutive-ones-iii/' },
          { title: 'Minimum Window Substring', platform: 'LeetCode 76', difficulty: 'Hard', url: 'https://leetcode.com/problems/minimum-window-substring/' },
        ],
        howItWorks: {
          headline: 'Grow right (R++) to explore; shrink left (L++) to restore validity—never moving either pointer backward.',
          mentalModel:
            'Think of a caterpillar crawling forward along a branch: its head (R) stretches right to grab new leaves, and whenever its body [L..R] becomes too heavy or breaks a rule, its tail (L) pulls forward until the body is valid again.',
          invariant:
            'After the inner while-loop finishes on step R, the window [L ... R] is the optimal valid window ending specifically at index R. Because both L and R only move right (at most N times each), total work across the entire algorithm is strictly ≤ 2N operations = O(N)!',
          bruteForceComparison: {
            bruteForce: {
              title: 'Check All Subarrays [i..j]',
              complexity: 'Time: O(N²) or O(N³) | Space: O(1)',
              description:
                'Recomputes the sum or character counts from scratch for every (i, j) pair. Even when [i..j] is already invalid, it keeps expanding or restarts from i+1.',
              operationsFor100k: '~5×10⁹ ops → TLE!',
            },
            optimal: {
              title: 'Dynamic Sliding Window',
              complexity: 'Time: O(N) | Space: O(1)',
              description:
                'Updates the window state incrementally in O(1) when adding arr[R] and removing arr[L]. Each element is added once and removed at most once.',
              operationsFor100k: '≤ 200,000 ops (2N) → 0.01s AC!',
            },
          },
          workflowSteps: [
            {
              step: '1. Expand Window by Including R',
              detail: 'In a for-loop R = 0 to N - 1, add arr[R] into your running window state (e.g., windowSum += arr[R] or freq[s[R]]++).',
            },
            {
              step: '2. Shrink Window from L While Invalid',
              detail: 'Use a while (window is invalid) loop: remove arr[L] from window state and advance L++.',
            },
            {
              step: '3. Update Best Answer',
              detail: 'For "Longest valid window", update ans = max(ans, R - L + 1) AFTER the shrink loop. For "Shortest valid window", update ans = min(ans, R - L + 1) INSIDE the shrink loop while valid!',
            },
          ],
        },
        whenToApply: {
          prerequisites: [
            {
              title: 'Contiguous Subarray / Substring',
              desc: 'The problem asks about a contiguous slice of elements (subarray or substring), NOT a subsequence.',
            },
            {
              title: 'Monotonic Window Property',
              desc: 'Expanding the window (R++) makes the condition monotonically "more full" (e.g., larger sum, more distinct chars), and shrinking (L++) makes it "less full" (requires non-negative numbers for sums!).',
            },
          ],
          constraintSignals: [
            {
              constraint: '"Longest / Shortest Subarray or Substring" + N ≤ 10⁵',
              meaning: 'The #1 pattern in competitive programming for contiguous range optimization in O(N).',
              verdict: 'Primary Signal',
            },
          ],
          whenNotToApply: [
            {
              trap: 'Subarray Sum with Negative Numbers',
              whyItFails:
                'If the array contains negative numbers (e.g., [3, -4, 5]), shrinking L might INCREASE the sum and expanding R might DECREASE the sum, breaking the monotonic caterpillar property!',
              insteadUse: 'Prefix Sums + Hash Map (for exact sum K) or Prefix Sums + Monotonic Deque.',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Find the length of the longest substring without repeating characters..."',
            signalType: 'Longest Valid Window',
            translation: 'Expand R, add s[R] to frequency counter. While count[s[R]] > 1, decrement count[s[L]] and L++. Update maxLen = max(maxLen, R - L + 1).',
            example: 'Longest Substring Without Repeating Characters',
          },
          {
            phrase: '"Minimal length of a contiguous subarray of which the sum is ≥ target (all positive integers)..."',
            signalType: 'Shortest Valid Window',
            translation: 'Expand R adding nums[R]. While sum >= target: record minLen = min(minLen, R - L + 1), subtract nums[L], and L++.',
            example: 'Minimum Size Subarray Sum',
          },
          {
            phrase: '"Longest subarray of 1s after flipping at most K zeroes..."',
            signalType: 'Budget / Tolerance Window',
            translation: 'Translate to: "Longest window containing at most K zeroes." Expand R; if nums[R] == 0, zeros++. While zeros > K, shrink L.',
            example: 'Max Consecutive Ones III',
          },
        ],
        templates: {
          cpp: `// Variable-Size Sliding Window Template (C++)
int longestSubarrayWithinLimit(const vector<int>& nums, long long maxAllowedSum) {
    int L = 0, maxLen = 0;
    long long windowSum = 0;

    for (int R = 0; R < (int)nums.size(); R++) {
        windowSum += nums[R]; // 1. Expand right

        while (windowSum > maxAllowedSum && L <= R) {
            windowSum -= nums[L]; // 2. Shrink left while invalid
            L++;
        }

        maxLen = max(maxLen, R - L + 1); // 3. Window [L..R] is valid!
    }
    return maxLen;
}`,
          rust: `// Variable-Size Sliding Window Template (Rust)
// Time: O(N) amortized | Space: O(1)
fn longest_subarray_within_limit(nums: &[i32], max_allowed_sum: i64) -> usize {
    let (mut l, mut max_len) = (0usize, 0usize);
    let mut window_sum: i64 = 0;

    for r in 0..nums.len() {
        window_sum += nums[r] as i64; // 1. Expand right

        while window_sum > max_allowed_sum && l <= r {
            window_sum -= nums[l] as i64; // 2. Shrink left while invalid
            l += 1;
        }

        if l <= r {
            max_len = max_len.max(r - l + 1); // 3. Window [l..=r] is valid!
        }
    }
    max_len
}`,
          python: `# Variable-Size Sliding Window Template (Python)
def longest_subarray_within_limit(nums: list[int], max_allowed_sum: int) -> int:
    L = 0
    window_sum = 0
    max_len = 0

    for R in range(len(nums)):
        window_sum += nums[R]

        while window_sum > max_allowed_sum and L <= R:
            window_sum -= nums[L]
            L += 1

        max_len = max(max_len, R - L + 1)

    return max_len`,
          java: `// Variable-Size Sliding Window Template (Java)
public int longestSubarrayWithinLimit(int[] nums, long maxAllowedSum) {
    int L = 0, maxLen = 0;
    long windowSum = 0;

    for (int R = 0; R < nums.length; R++) {
        windowSum += nums[R];

        while (windowSum > maxAllowedSum && L <= R) {
            windowSum -= nums[L];
            L++;
        }

        maxLen = Math.max(maxLen, R - L + 1);
    }
    return maxLen;
}`,
        },
      },
      {
        id: 'fixed-window',
        name: 'Fixed-Size Window (Length K)',
        subtitle: 'Window length is locked to K; slide forward by adding arr[R] and subtracting arr[R - K]',
        tag: 'Easiest O(N)',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        eli10Analogy:
          'Imagine a 3-car train moving one station forward: you don’t need to re-weigh all 3 cars from scratch! You simply add the weight of the new front car entering the station (`+ arr[R]`) and subtract the weight of the old rear car that just left (`- arr[R - 3]`)!',
        confidenceCheck: {
          question: 'When a Fixed Window of size `K = 3` slides from `[0..2]` to `[1..3]`, what is the O(1) update formula for `windowSum`?',
          options: [
            { id: 'a', text: 'windowSum = windowSum + arr[3] - arr[0] (Add entering arr[R], subtract exiting arr[R - K])', correct: true },
            { id: 'b', text: 'Re-run a loop from 1 to 3 and add all elements from scratch.', correct: false },
          ],
          explanation: '1 addition + 1 subtraction works whether K is 3 or 50,000!',
        },
        practiceProblems: [
          { title: 'Maximum Average Subarray I', platform: 'LeetCode 643', difficulty: 'Easy', url: 'https://leetcode.com/problems/maximum-average-subarray-i/' },
          { title: 'Find All Anagrams in a String', platform: 'LeetCode 438', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-all-anagrams-in-a-string/' },
          { title: 'Permutation in String', platform: 'LeetCode 567', difficulty: 'Medium', url: 'https://leetcode.com/problems/permutation-in-string/' },
        ],
        howItWorks: {
          headline: 'Once the window reaches size K, every step right simply adds the entering element and drops the exiting element.',
          mentalModel:
            'Imagine a train of exactly K cars moving along a track. As the train moves 1 meter forward, only the front car enters a new section and the rear car leaves the old section—the K - 1 cars in the middle stay completely unchanged!',
          invariant:
            'For any index R ≥ K - 1, the window spans [R - K + 1 ... R] of exact length K, updated in O(1) time via: newSum = oldSum + arr[R] - arr[R - K].',
          bruteForceComparison: {
            bruteForce: {
              title: 'Re-summing K Elements Each Step',
              complexity: 'Time: O(N × K) | Space: O(1)',
              description:
                'For each starting position i, loops K times to sum arr[i ... i+K-1]. When K = N/2, this degenerates into O(N²)!',
              operationsFor100k: '~2.5×10⁹ ops when K = 50,000 → TLE!',
            },
            optimal: {
              title: 'Fixed-Size Sliding Window',
              complexity: 'Time: O(N) | Space: O(1)',
              description:
                '1 addition + 1 subtraction per step regardless of whether K is 3 or 50,000.',
              operationsFor100k: '100,000 ops → Instant AC!',
            },
          },
          workflowSteps: [
            {
              step: '1. Add Incoming Element R',
              detail: 'Add arr[R] as R moves from 0 to N - 1.',
            },
            {
              step: '2. Evict Element Leaving the Window',
              detail: 'If R >= K, subtract/remove arr[R - K] from the window state.',
            },
            {
              step: '3. Record Answer When Window Size == K',
              detail: 'Whenever R >= K - 1, the window has exact size K—update max/min/count.',
            },
          ],
        },
        whenToApply: {
          prerequisites: [
            {
              title: 'Explicit or Implicit Subarray Length K',
              desc: 'The problem explicitly specifies a fixed window length K, or you can deduce it (like the length |P| of a pattern string in anagram search).',
            },
          ],
          constraintSignals: [
            {
              constraint: '"Subarray of size K" + 1 ≤ K ≤ N ≤ 10⁵',
              meaning: 'Whenever K is fixed and contiguous, Fixed Sliding Window is guaranteed O(N).',
              verdict: '100% Match Signal',
            },
          ],
          whenNotToApply: [
            {
              trap: 'Window Metric Cannot Be Incrementally Removed (e.g., Window Max/Min without a Deque)',
              whyItFails:
                'Sums and XORs are invertible (you can subtract arr[R-K]), but max/min cannot be undone with a single variable when the maximum leaves the window.',
              insteadUse: 'Fixed Window + Monotonic Deque (Sliding Window Maximum).',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Find the maximum average / sum of any contiguous subarray of length K..."',
            signalType: 'Explicit Size K',
            translation: 'Maintain running sum; add arr[R], and if R >= K subtract arr[R - K].',
            example: 'Maximum Average Subarray I',
          },
          {
            phrase: '"Find all start indices of P’s anagrams in string S..."',
            signalType: 'Implicit Fixed Length |P|',
            translation: 'An anagram of P must have exact length K = P.length()! Slide a fixed window of size |P| over S.',
            example: 'Find All Anagrams in a String',
          },
        ],
        templates: {
          cpp: `// Fixed-Size Sliding Window Template (C++)
long long maxSubarraySumOfSizeK(const vector<int>& arr, int K) {
    long long windowSum = 0, maxSum = LLONG_MIN;

    for (int R = 0; R < (int)arr.size(); R++) {
        windowSum += arr[R];
        if (R >= K) windowSum -= arr[R - K];
        if (R >= K - 1) maxSum = max(maxSum, windowSum);
    }
    return maxSum;
}`,
          rust: `// Fixed-Size Sliding Window Template (Rust)
// Time: O(N) | Space: O(1)
fn max_subarray_sum_of_size_k(arr: &[i32], k: usize) -> i64 {
    let mut window_sum: i64 = 0;
    let mut max_sum = i64::MIN;

    for r in 0..arr.len() {
        window_sum += arr[r] as i64;
        if r >= k { window_sum -= arr[r - k] as i64; }
        if r + 1 >= k { max_sum = max_sum.max(window_sum); }
    }
    max_sum
}`,
          python: `# Fixed-Size Sliding Window Template (Python)
def max_subarray_sum_of_size_k(arr: list[int], k: int) -> int:
    window_sum = 0
    max_sum = float('-inf')

    for R in range(len(arr)):
        window_sum += arr[R]
        if R >= k:
            window_sum -= arr[R - k]
        if R >= k - 1:
            max_sum = max(max_sum, window_sum)
    return max_sum`,
          java: `// Fixed-Size Sliding Window Template (Java)
public long maxSubarraySumOfSizeK(int[] arr, int K) {
    long windowSum = 0, maxSum = Long.MIN_VALUE;

    for (int R = 0; R < arr.length; R++) {
        windowSum += arr[R];
        if (R >= K) windowSum -= arr[R - K];
        if (R >= K - 1) maxSum = Math.max(maxSum, windowSum);
    }
    return maxSum;
}`,
        },
      },
      MONOTONIC_DEQUE_VARIANT,
    ],
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    category: 'Search & Greedy',
    badge: 'Logarithmic Pruner',
    shortDesc: 'Halve the search space each step across sorted arrays or monotonic decision boundaries in O(log N).',
    iconName: 'Split',
    overviewSummary:
      'Binary Search is NOT just for finding an element in a sorted array! Any time a boolean predicate check(x) transitions monotonically from False to True (F, F, F, T, T, T)—including searching over the range of possible ANSWERS—you can binary search the exact boundary.',
    variants: [
      {
        id: 'boundary-binary-search',
        name: 'Monotonic Boundary (First ≥ Target)',
        subtitle: 'Find the exact transition point where predicate(x) flips from False to True',
        tag: 'lower_bound Pattern',
        timeComplexity: 'O(log N)',
        spaceComplexity: 'O(1)',
        eli10Analogy:
          'Imagine playing "Higher or Lower" for a secret number between 1 and 1,000,000. If your first guess is 500,000 and the host says "Too low!", you just eliminated 500,000 numbers in ONE question! By always guessing the exact middle of the remaining range, you can pinpoint 1 number out of 1,000,000 in at most 20 questions!',
        confidenceCheck: {
          question: 'When searching for the FIRST index where `arr[i] >= target`, if `arr[mid] >= target` is TRUE, what do you do?',
          options: [
            { id: 'a', text: 'Save `ans = mid` as our best candidate so far, then search the left half (`R = mid - 1`) to see if an even earlier True exists!', correct: true },
            { id: 'b', text: 'Search the right half (`L = mid + 1`).', correct: false },
          ],
          explanation: 'Saving `ans = mid` and setting `R = mid - 1` avoids tricky off-by-one infinite loops every single time!',
        },
        practiceProblems: [
          { title: 'Find First and Last Position of Element in Sorted Array', platform: 'LeetCode 34', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/' },
          { title: 'Find Minimum in Rotated Sorted Array', platform: 'LeetCode 153', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
          { title: 'First Bad Version', platform: 'LeetCode 278', difficulty: 'Easy', url: 'https://leetcode.com/problems/first-bad-version/' },
        ],
        howItWorks: {
          headline: 'View the array as a boolean sequence [F, F, F, T, T, T] and find the first True in log₂(N) probes.',
          mentalModel:
            'Instead of memorizing 5 different while-loop conditions (< vs <=, mid-1 vs mid), frame every Binary Search as finding the FIRST index where a condition (like arr[i] >= target) becomes True. When mid is True, record ans = mid and search left (R = mid - 1) to see if an even earlier True exists!',
          invariant:
            'At every step, the true transition boundary either lies inside the active range [L ... R] or has already been saved in `ans`. Halving the interval length each iteration guarantees termination in ≤ ⌈log₂ N⌉ steps.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Linear Scan (O(N))',
              complexity: 'Time: O(N) per query | Space: O(1)',
              description:
                'Scanning from index 0 until arr[i] >= target takes up to N steps per query. With Q = 10⁵ queries on N = 10⁵ elements, O(Q × N) = 10¹⁰ operations!',
              operationsFor100k: '100,000 steps per query (10¹⁰ for 10⁵ queries → TLE!)',
            },
            optimal: {
              title: 'Monotonic Boundary Binary Search',
              complexity: 'Time: O(log N) per query | Space: O(1)',
              description:
                'Cuts 100,000 elements down to 50,000 → 25,000 → ... → 1 in just 17 comparisons!',
              operationsFor100k: '≤ 17 comparisons per query → Instant AC!',
            },
          },
          workflowSteps: [
            {
              step: '1. Define Monotonic Predicate',
              detail: 'Formulate a condition that is False on the left and True on the right, e.g., arr[mid] >= target.',
            },
            {
              step: '2. Probe the Midpoint Overflow-Safely',
              detail: 'Compute mid = L + (R - L) / 2 so L + R never overflows 32-bit integers.',
            },
            {
              step: '3. Record & Narrow Half the Range',
              detail: 'If arr[mid] >= target is True: save ans = mid and look left (R = mid - 1). Otherwise: mid and everything left of it are False, so look right (L = mid + 1).',
            },
          ],
        },
        whenToApply: {
          prerequisites: [
            {
              title: 'Sorted Array or Monotonic Partition',
              desc: 'The array is sorted, rotated-sorted (where arr[mid] <= arr[N-1] forms a monotonic F..FT..T partition), or represents prefix sums of positive numbers.',
            },
          ],
          constraintSignals: [
            {
              constraint: 'N ≤ 10⁵ with Q ≤ 10⁵ Queries, or N ≤ 10⁹ Virtual Range',
              meaning: 'Whenever per-query time must be O(log N) or the search range is huge, Binary Search is mandatory.',
              verdict: 'Logarithmic Signal',
            },
          ],
          whenNotToApply: [
            {
              trap: 'Unsorted Data Where Sorting Takes Longer Than a Single O(N) Linear Scan',
              whyItFails:
                'If you only need to answer 1 query on an unsorted array, sorting takes O(N log N) whereas a plain linear scan is O(N). Only sort + Binary Search if there are multiple queries!',
              insteadUse: 'Single O(N) Linear Scan.',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Given a sorted array, find the first and last position of target in O(log N)..."',
            signalType: 'First ≥ X and First > X',
            translation: 'First position = first index where arr[i] >= target. Last position = (first index where arr[i] > target) - 1.',
            example: 'Find First and Last Position of Element',
          },
          {
            phrase: '"A sorted array was rotated between 1 and N times; find the minimum element..."',
            signalType: 'Rotated Partition',
            translation: 'Use predicate: arr[mid] <= arr[N - 1]. On a rotated array like [4,5,6,1,2], this predicate is [F, F, F, T, T]—the first True is the minimum!',
            example: 'Find Minimum in Rotated Sorted Array',
          },
        ],
        templates: {
          cpp: `// Universal Boundary Binary Search (First index where arr[i] >= target)
int firstGreaterOrEqual(const vector<int>& arr, int target) {
    int L = 0, R = (int)arr.size() - 1;
    int ans = arr.size(); // Default if all elements < target

    while (L <= R) {
        int mid = L + (R - L) / 2;

        if (arr[mid] >= target) {
            ans = mid;      // mid is valid! Save it & try to find an earlier one
            R = mid - 1;
        } else {
            L = mid + 1;    // mid is too small; discard [L..mid]
        }
    }
    return ans;
}`,
          rust: `// Universal Boundary Binary Search: First index where arr[i] >= target (Rust)
// Tip: Rust slices also have built-in arr.partition_point(|&x| x < target)!
fn first_greater_or_equal(arr: &[i32], target: i32) -> usize {
    let (mut l, mut r) = (0usize, arr.len()); // Half-open [l, r) avoids usize underflow!

    while l < r {
        let mid = l + (r - l) / 2;
        if arr[mid] >= target {
            r = mid;     // mid is valid; search left for earlier True
        } else {
            l = mid + 1; // mid is too small; discard [l..=mid]
        }
    }
    l
}`,
          python: `# Universal Boundary Binary Search (First index where arr[i] >= target)
def first_greater_or_equal(arr: list[int], target: int) -> int:
    L, R = 0, len(arr) - 1
    ans = len(arr)

    while L <= R:
        mid = (L + R) // 2
        if arr[mid] >= target:
            ans = mid      # Valid candidate; search left for earlier index
            R = mid - 1
        else:
            L = mid + 1    # Too small; search right
    return ans`,
          java: `// Universal Boundary Binary Search (Java)
public int firstGreaterOrEqual(int[] arr, int target) {
    int L = 0, R = arr.length - 1;
    int ans = arr.length;

    while (L <= R) {
        int mid = L + (R - L) / 2;
        if (arr[mid] >= target) {
            ans = mid;
            R = mid - 1;
        } else {
            L = mid + 1;
        }
    }
    return ans;
}`,
        },
      },
      {
        id: 'bs-on-answer',
        name: 'Binary Search on Answer (Minimax)',
        subtitle: 'Binary search over the range of possible ANSWERS [low..high] using a greedy O(N) check(mid)',
        tag: 'Contest Favorite',
        timeComplexity: 'O(N log(MaxAnswer))',
        spaceComplexity: 'O(1)',
        eli10Analogy:
          'Suppose you need to pack 100 books into 4 boxes and want the smallest box size that works. Calculating the exact box size with a formula is hard—but if someone hands you a box of size 50kg and asks "Can all 100 books fit into 4 of these?", you can easily test it in 10 seconds! And if 50kg works, then 51kg, 60kg, and 100kg will also work! So you just play "Higher or Lower" (Binary Search) on the box size!',
        confidenceCheck: {
          question: 'What is the #1 phrase in a competitive programming problem statement that screams "Use Binary Search on Answer"?',
          options: [
            { id: 'a', text: '"Minimize the maximum..." or "Maximize the minimum..." (or "Minimum speed/capacity to finish within D days")!', correct: true },
            { id: 'b', text: '"Reverse a linked list in-place."', correct: false },
          ],
          explanation: 'Whenever you see "Minimize the maximum" or "Maximize the minimum", immediately write a `canAchieve(mid)` function and binary search the answer!',
        },
        practiceProblems: [
          { title: 'Koko Eating Bananas', platform: 'LeetCode 875', difficulty: 'Medium', url: 'https://leetcode.com/problems/koko-eating-bananas/' },
          { title: 'Split Array Largest Sum', platform: 'LeetCode 410', difficulty: 'Hard', url: 'https://leetcode.com/problems/split-array-largest-sum/' },
          { title: 'Capacity To Ship Packages Within D Days', platform: 'LeetCode 1011', difficulty: 'Medium', url: 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/' },
          { title: 'Factory Machines', platform: 'CSES 1620', difficulty: 'Medium', url: 'https://cses.fi/problemset/task/1620' },
        ],
        howItWorks: {
          headline: 'When finding the optimal answer directly is hard, guess an answer X and check if X is feasible in O(N)!',
          mentalModel:
            'Suppose you need the minimum eating speed K to finish all banana piles within H hours. Computing K directly is tricky, but if someone asks "Can you finish in H hours at speed K = 5?", you can easily check in O(N) by summing ⌈pile / 5⌉! Since larger speeds always make finishing easier (monotonic!), we Binary Search over speed K ∈ [1, max(piles)].',
          invariant:
            'If feasibility check `canFinish(mid)` is True, then every speed > mid is also trivially True. If `canFinish(mid)` is False, then every speed < mid is also False.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Linear Search Over Answer Space',
              complexity: 'Time: O(N × MaxVal) | Space: O(1)',
              description:
                'Testing K = 1, K = 2, K = 3 ... up to MaxVal = 10⁹ takes 10⁹ × N operations, which is hopelessly slow.',
              operationsFor100k: '10⁹ × 10⁵ = 10¹⁴ ops → Guaranteed TLE!',
            },
            optimal: {
              title: 'Binary Search on Answer Space',
              complexity: 'Time: O(N × log₂(MaxVal)) | Space: O(1)',
              description:
                'Even when MaxVal = 10⁹, log₂(10⁹) ≈ 30! So we only run the O(N) greedy check 30 times total.',
              operationsFor100k: '30 × 100,000 = 3×10⁶ ops → 0.03s AC!',
            },
          },
          workflowSteps: [
            {
              step: '1. Bound the Answer Space [L, R]',
              detail: 'Identify the minimum possible answer L (e.g., 1 or max(arr)) and maximum possible answer R (e.g., max(arr) or sum(arr)).',
            },
            {
              step: '2. Write the O(N) Greedy Feasibility Function',
              detail: 'Write `fn can_achieve(mid: i64) -> bool` (using 64-bit `i64` / `long`) that simulates the process assuming `mid` is our budget/speed/capacity.',
            },
            {
              step: '3. Binary Search the Feasibility Boundary',
              detail: 'For "Minimum feasible X": if canAchieve(mid) is True, save ans = mid and try smaller (R = mid - 1); else try larger (L = mid + 1).',
            },
          ],
        },
        whenToApply: {
          prerequisites: [
            {
              title: 'Monotonic Feasibility Function',
              desc: 'If the problem is solvable with capacity/speed/limit X, it must also be solvable with X + 1 (or vice versa for maximizing the minimum).',
            },
            {
              title: 'Fast Verification (O(N) Greedy Check)',
              desc: 'Given a fixed candidate value `mid`, you can verify whether `mid` satisfies the problem constraints in O(N) time.',
            },
          ],
          constraintSignals: [
            {
              constraint: 'Values up to 10⁹ or 10¹⁴ + N ≤ 10⁵',
              meaning: 'Dynamic Programming on values up to 10⁹ is impossible, signaling O(N log(Range)) Binary Search on Answer.',
              verdict: 'Huge Value Signal',
            },
          ],
          whenNotToApply: [
            {
              trap: 'Feasibility is Not Monotonic (e.g., Exact Sum or Oscillating Cost)',
              whyItFails:
                'If X = 5 works, X = 6 fails, and X = 7 works, you cannot discard half the search space based on `canAchieve(mid)`.',
              insteadUse: 'Dynamic Programming or Meet-in-the-Middle.',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Minimize the maximum..." or "Maximize the minimum..."',
            signalType: 'The Golden Minimax Phrase',
            translation: '99% of the time in competitive programming, "Minimize the maximum X" or "Maximize the minimum X" is Binary Search on Answer!',
            example: 'Split Array Largest Sum / Aggressive Cows / Magnetic Force Between Balls',
          },
          {
            phrase: '"Find the minimum speed / capacity / time required to finish all tasks within H hours / D days..."',
            signalType: 'Rate / Capacity Threshold',
            translation: 'Binary search over the rate/capacity [1 .. maxNeed] and greedily sum up time/days needed in check(mid).',
            example: 'Koko Eating Bananas / Capacity To Ship Packages',
          },
        ],
        templates: {
          cpp: `// Binary Search on Answer Template (C++)
bool canAchieve(const vector<int>& piles, long long H, long long speed) {
    long long hoursNeeded = 0;
    for (int x : piles) {
        hoursNeeded += (x + speed - 1) / speed; // Ceiling division ⌈x / speed⌉
        if (hoursNeeded > H) return false;
    }
    return true;
}

long long solveMinSpeed(const vector<int>& piles, long long H) {
    long long L = 1;
    long long R = *max_element(piles.begin(), piles.end());
    long long ans = R;

    while (L <= R) {
        long long mid = L + (R - L) / 2;
        if (canAchieve(piles, H, mid)) {
            ans = mid;      // Speed 'mid' works! Try an even smaller speed
            R = mid - 1;
        } else {
            L = mid + 1;    // Too slow! Need higher speed
        }
    }
    return ans;
}`,
          rust: `// Binary Search on Answer Template (Rust)
fn can_achieve(piles: &[i64], h: i64, speed: i64) -> bool {
    let mut hours_needed = 0i64;
    for &x in piles {
        hours_needed += (x + speed - 1) / speed; // Ceiling division
        if hours_needed > h { return false; }
    }
    true
}

fn solve_min_speed(piles: &[i64], h: i64) -> i64 {
    let mut l = 1i64;
    let mut r = *piles.iter().max().unwrap_or(&1);
    let mut ans = r;

    while l <= r {
        let mid = l + (r - l) / 2;
        if can_achieve(piles, h, mid) {
            ans = mid;    // Speed works! Try even smaller
            r = mid - 1;
        } else {
            l = mid + 1;  // Too slow! Need higher speed
        }
    }
    ans
}`,
          python: `# Binary Search on Answer Template (Python)
def solve_min_speed(piles: list[int], H: int) -> int:
    def can_achieve(speed: int) -> bool:
        hours_needed = sum((x + speed - 1) // speed for x in piles)
        return hours_needed <= H

    L, R = 1, max(piles)
    ans = R

    while L <= R:
        mid = (L + R) // 2
        if can_achieve(mid):
            ans = mid      # Feasible! Try smaller speed
            R = mid - 1
        else:
            L = mid + 1    # Infeasible! Increase speed
    return ans`,
          java: `// Binary Search on Answer Template (Java)
public long solveMinSpeed(int[] piles, long H) {
    long L = 1, R = 0;
    for (int x : piles) R = Math.max(R, x);
    long ans = R;

    while (L <= R) {
        long mid = L + (R - L) / 2;
        if (canAchieve(piles, H, mid)) {
            ans = mid;
            R = mid - 1;
        } else {
            L = mid + 1;
        }
    }
    return ans;
}

private boolean canAchieve(int[] piles, long H, long speed) {
    long hours = 0;
    for (int x : piles) {
        hours += (x + speed - 1) / speed;
        if (hours > H) return false;
    }
    return true;
}`,
        },
      },
    ],
  },
  {
    id: 'prefix-sums',
    title: 'Prefix Sums & Diff Arrays',
    category: 'Array & Range Patterns',
    badge: 'Range Query & Negatives',
    shortDesc: 'Precompute cumulative sums to answer [L..R] queries in O(1), handle negative subarray sums, and batch-update ranges.',
    iconName: 'Sigma',
    overviewSummary:
      'Prefix Sums turn O(N) range sum calculations into O(1) subtraction: sum(L..R) = P[R + 1] - P[L]. Combined with a Hash Map, Prefix Sums solve contiguous subarray sum problems even when negative numbers break Sliding Window! And its twin, the Difference Array, applies O(1) range additions.',
    variants: [
      {
        id: 'prefix-sum-hashmap',
        name: 'Prefix Sum + Hash Map (Subarray Sum = K)',
        subtitle: 'Use P[R] - P[L] == K  ⇔  P[L] == P[R] - K to handle negative numbers in O(N)',
        tag: 'Handles Negatives!',
        timeComplexity: 'O(N) build & query',
        spaceComplexity: 'O(N) for prefix array / map',
        eli10Analogy:
          'Imagine looking at your car’s odometer on a road trip: at 1:00 PM it read 100 miles, and at 2:00 PM it reads 145 miles. How far did you drive between 1:00 and 2:00? Exactly 145 - 100 = 45 miles! Even if you drove backward for a few miles (negative numbers!), subtracting two odometer readings always gives the exact distance between those two moments in 1 step!',
        confidenceCheck: {
          question: 'If your running prefix sum at index `R` is `curSum = 15` and you want a subarray with sum `K = 7`, what earlier prefix sum value do you look up in your Hash Map?',
          options: [
            { id: 'a', text: 'Look up `curSum - K = 15 - 7 = 8`! Any earlier prefix with sum 8 leaves a subarray of sum 15 - 8 = 7!', correct: true },
            { id: 'b', text: 'Look up 15 + 7 = 22.', correct: false },
          ],
          explanation: 'Because `curSum - earlierPrefix == K` rearranges to `earlierPrefix == curSum - K`!',
        },
        practiceProblems: [
          { title: 'Subarray Sum Equals K', platform: 'LeetCode 560', difficulty: 'Medium', url: 'https://leetcode.com/problems/subarray-sum-equals-k/' },
          { title: 'Subarray Sums Divisible by K', platform: 'LeetCode 974', difficulty: 'Medium', url: 'https://leetcode.com/problems/subarray-sums-divisible-by-k/' },
          { title: 'Contiguous Array (Equal 0s and 1s)', platform: 'LeetCode 525', difficulty: 'Medium', url: 'https://leetcode.com/problems/contiguous-array/' },
          { title: 'Static Range Sum Queries', platform: 'CSES 1646', difficulty: 'Easy', url: 'https://cses.fi/problemset/task/1646' },
        ],
        howItWorks: {
          headline: 'Any subarray sum [L..R] is just the difference of two prefix sums: P[R+1] - P[L].',
          mentalModel:
            'If your odometer reads 120 miles at town L and 170 miles at town R, you know you drove exactly 170 - 120 = 50 miles between them without re-measuring every mile! Similarly, to find how many subarrays ending at R have sum K, we just ask a Hash Map: "How many earlier prefixes had sum equal to (currentPrefixSum - K)?"',
          invariant:
            'At index R with cumulative sum `curSum`, every earlier index L where `prefixSum[L] == curSum - K` corresponds to a valid contiguous subarray `[L+1 ... R]` whose elements sum to exactly `K`.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Nested Loop Over All [L..R]',
              complexity: 'Time: O(N²) | Space: O(1)',
              description:
                'Testing every starting index L and ending index R takes N(N+1)/2 steps. Sliding Window cannot be used if the array has negative numbers!',
              operationsFor100k: '~5×10⁹ ops → TLE!',
            },
            optimal: {
              title: 'Prefix Sum + Frequency Hash Map',
              complexity: 'Time: O(N) | Space: O(N)',
              description:
                '1 pass through the array! Lookup `seenPrefixes[curSum - K]` in O(1) average time, then record `seenPrefixes[curSum]++`.',
              operationsFor100k: '100,000 hash lookups → 0.03s AC!',
            },
          },
          workflowSteps: [
            {
              step: '1. Seed Map with Base Case {0: 1}',
              detail: 'Initialize `freq[0] = 1` (or `firstIndex[0] = -1`) to account for subarrays that start at index 0.',
            },
            {
              step: '2. Accumulate Running Prefix Sum',
              detail: 'Add `curSum += arr[R]` as R scans from 0 to N - 1.',
            },
            {
              step: '3. Query Complement (curSum - K)',
              detail: 'Check if `curSum - K` exists in the map. If so, add `freq[curSum - K]` to your answer!',
            },
            {
              step: '4. Record Current Prefix Sum',
              detail: 'Increment `freq[curSum]++` in the map for future indices to match against.',
            },
          ],
        },
        whenToApply: {
          prerequisites: [
            {
              title: 'Contiguous Subarray Sums WITH Negative Numbers',
              desc: 'Whenever an array contains both positive and negative numbers and asks for subarrays summing to K (where Sliding Window fails!).',
            },
            {
              title: 'Invertible Range Operation (+, ^ XOR)',
              desc: 'Prefix arrays work for any operation with an inverse: Addition (inverse is Subtraction) and XOR (inverse is XOR itself!).',
            },
          ],
          constraintSignals: [
            {
              constraint: '"Subarray sum equals K" + "-1000 ≤ nums[i] ≤ 1000"',
              meaning: 'Negative values rule out Two Pointers / Sliding Window. Immediately reach for Prefix Sum + Hash Map!',
              verdict: 'Negative Values Signal',
            },
          ],
          whenNotToApply: [
            {
              trap: 'Values Are Point-Updated Frequently Between Range Queries',
              whyItFails:
                'Updating a single element arr[i] forces O(N) updates to all subsequent prefix sums P[i+1 ... N].',
              insteadUse: 'Fenwick Tree (Binary Indexed Tree) or Segment Tree for O(log N) updates & queries.',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Find the total number of subarrays whose sum equals K (array may contain negative numbers)..."',
            signalType: 'Exact Subarray Sum',
            translation: 'Maintain running curSum and HashMap<sum, count> initialized with {0: 1}. Add map[curSum - K] at each step.',
            example: 'Subarray Sum Equals K',
          },
          {
            phrase: '"Find the longest subarray with an equal number of 0s and 1s..."',
            signalType: '0/1 to -1/+1 Transformation',
            translation: 'Replace every 0 with -1! Now "equal 0s and 1s" means "subarray sum == 0". Store the first index of each prefix sum in a HashMap.',
            example: 'Contiguous Array',
          },
          {
            phrase: '"Number of subarrays whose sum is divisible by K..."',
            signalType: 'Modulo Equivalence',
            translation: '(P[R] - P[L]) % K == 0  ⇔  P[R] % K == P[L] % K! Count prefix sum remainders modulo K.',
            example: 'Subarray Sums Divisible by K',
          },
        ],
        templates: {
          cpp: `// Prefix Sum + Hash Map Template (C++)
long long subarraySumEqualsK(const vector<int>& nums, long long K) {
    unordered_map<long long, int> prefixCount;
    prefixCount[0] = 1; // Base case: empty prefix has sum 0

    long long curSum = 0, totalSubarrays = 0;
    for (int x : nums) {
        curSum += x;
        if (prefixCount.count(curSum - K)) {
            totalSubarrays += prefixCount[curSum - K];
        }
        prefixCount[curSum]++;
    }
    return totalSubarrays;
}`,
          rust: `// Prefix Sum + HashMap Template (Rust)
// Time: O(N) | Space: O(N) — Handles negative numbers cleanly!
use std::collections::HashMap;

fn subarray_sum_equals_k(nums: &[i32], k: i64) -> i64 {
    let mut prefix_count: HashMap<i64, i64> = HashMap::new();
    prefix_count.insert(0, 1); // Base case: empty prefix has sum 0

    let (mut cur_sum, mut total) = (0i64, 0i64);
    for &x in nums {
        cur_sum += x as i64;
        if let Some(&cnt) = prefix_count.get(&(cur_sum - k)) {
            total += cnt;
        }
        *prefix_count.entry(cur_sum).or_insert(0) += 1;
    }
    total
}`,
          python: `# Prefix Sum + Hash Map Template (Python)
from collections import defaultdict

def subarray_sum_equals_k(nums: list[int], k: int) -> int:
    prefix_count = defaultdict(int)
    prefix_count[0] = 1  # Base case: empty prefix

    cur_sum = 0
    total = 0
    for x in nums:
        cur_sum += x
        total += prefix_count[cur_sum - k]
        prefix_count[cur_sum] += 1

    return total`,
          java: `// Prefix Sum + Hash Map Template (Java)
public long subarraySumEqualsK(int[] nums, long K) {
    Map<Long, Integer> prefixCount = new HashMap<>();
    prefixCount.put(0L, 1);

    long curSum = 0, total = 0;
    for (int x : nums) {
        curSum += x;
        total += prefixCount.getOrDefault(curSum - K, 0);
        prefixCount.put(curSum, prefixCount.getOrDefault(curSum, 0) + 1);
    }
    return total;
}`,
        },
      },
      DIFFERENCE_ARRAY_VARIANT,
    ],
  },
  {
    id: 'monotonic-stack',
    title: 'Monotonic Stack',
    category: 'Array & Range Patterns',
    badge: 'Next Greater / Histogram',
    shortDesc: 'Maintain a strictly sorted stack of indices to find Next Greater/Smaller elements for all indices in O(N).',
    iconName: 'Layers',
    overviewSummary:
      'Whenever a problem asks for the nearest element to the left or right that is larger or smaller than arr[i], a Monotonic Stack eliminates "dominated" elements as soon as a stronger candidate arrives—solving all N queries in a single O(N) pass.',
    variants: [
      {
        id: 'next-greater',
        name: 'Next Greater / Smaller Element',
        subtitle: 'Pop smaller elements when a larger element arrives; each index is pushed once and popped at most once',
        tag: 'Amortized O(N)',
        timeComplexity: 'O(N) total (≤ 2N stack ops)',
        spaceComplexity: 'O(N) stack space',
        eli10Analogy:
          'Imagine a waiting room of days hoping to see a warmer day in the future: Monday (73°F) sits on a chair. Tuesday (74°F) walks in—74°F is warmer than 73°F, so Monday gets its answer ("1 day wait!") and leaves the waiting room! Whenever a hot day walks in, everyone in the waiting room who is colder gets their answer immediately and leaves!',
        confidenceCheck: {
          question: 'When finding the NEXT GREATER element to the right, in what order are the values waiting inside the stack?',
          options: [
            { id: 'a', text: 'Monotonically DECREASING (from bottom to top), because as soon as a larger element arrives, it pops all smaller elements off the top!', correct: true },
            { id: 'b', text: 'Random unsorted order.', correct: false },
          ],
          explanation: 'Any time a new element is larger than `stack.top()`, the smaller top elements are resolved and popped—leaving the stack strictly decreasing!',
        },
        practiceProblems: [
          { title: 'Daily Temperatures', platform: 'LeetCode 739', difficulty: 'Medium', url: 'https://leetcode.com/problems/daily-temperatures/' },
          { title: 'Largest Rectangle in Histogram', platform: 'LeetCode 84', difficulty: 'Hard', url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/' },
          { title: 'Next Greater Element I & II', platform: 'LeetCode 503', difficulty: 'Medium', url: 'https://leetcode.com/problems/next-greater-element-ii/' },
          { title: 'Nearest Smaller Values', platform: 'CSES 1645', difficulty: 'Easy', url: 'https://cses.fi/problemset/task/1645' },
        ],
        howItWorks: {
          headline: 'Keep a stack of unresolved indices in monotonic order; when a new element breaks the order, it resolves them!',
          mentalModel:
            'Imagine people standing in a line looking right: if a tall person (height 80) stands behind shorter people (heights 60, 65), nobody further left will ever care about 60 or 65 again because 80 blocks them! A Monotonic Decreasing Stack holds indices waiting for their first taller neighbor; when `arr[i]` is taller than `arr[stack.top()]`, `arr[i]` is the exact Next Greater Element for `stack.top()`, so we pop and resolve it!',
          invariant:
            'The indices stored inside the stack always have strictly decreasing (for Next Greater) or strictly increasing (for Next Smaller) values. Because each of the N indices is pushed onto the stack once and popped at most once, the inner while-loop runs at most N times across the entire algorithm!',
          bruteForceComparison: {
            bruteForce: {
              title: 'Scan Right From Every Index i',
              complexity: 'Time: O(N²) | Space: O(1)',
              description:
                'For each day i, scan j = i+1, i+2... until finding a warmer temperature. On a decreasing array [90, 89, 88...], this scans to the end every time!',
              operationsFor100k: '~5×10⁹ comparisons → TLE!',
            },
            optimal: {
              title: 'Monotonic Stack (Single Pass)',
              complexity: 'Time: O(N) | Space: O(N)',
              description:
                'N pushes + at most N pops = ≤ 2N operations total, even in the worst case.',
              operationsFor100k: '≤ 200,000 stack ops → 0.01s AC!',
            },
          },
          workflowSteps: [
            {
              step: '1. Store Indices (Not Just Values) in Stack',
              detail: 'Always push index `i` onto the stack so you can compute distances like `i - prevIdx` and access `arr[st.top()]`.',
            },
            {
              step: '2. Pop & Resolve While Monotonicity Broken',
              detail: 'For Next Greater: `while (!st.empty() && arr[i] > arr[st.top()])`, pop `idx = st.top()`, set `ans[idx] = arr[i]` (or distance `i - idx`).',
            },
            {
              step: '3. Push Current Index i',
              detail: 'After popping all smaller elements, push `i` onto the stack to wait for its own Next Greater element.',
            },
          ],
        },
        whenToApply: {
          prerequisites: [
            {
              title: 'Nearest Larger / Smaller Neighbor Query',
              desc: 'You need the first element to the right (or left) that is strictly greater or smaller than `arr[i]`.',
            },
            {
              title: 'Range Where arr[i] is the Minimum or Maximum',
              desc: 'In Histogram / Subarray Minimum problems, you need to know how far left and right a bar `arr[i]` can extend before hitting a shorter bar.',
            },
          ],
          constraintSignals: [
            {
              constraint: '"First warmer day / Next greater element / Largest rectangle" + N ≤ 10⁵',
              meaning: 'Direct signature of an O(N) Monotonic Stack.',
              verdict: '100% Match Signal',
            },
          ],
          whenNotToApply: [
            {
              trap: 'You Need the Largest Element anywhere to the Right (Not the NEAREST Larger)',
              whyItFails:
                'If you just want `max(arr[i+1 ... N-1])`, you don’t need a stack—just maintain a running suffix maximum from right to left in O(1) space!',
              insteadUse: 'Simple Right-to-Left Suffix Max variable.',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"How many days you have to wait after the i-th day to get a warmer temperature..."',
            signalType: 'Next Greater Distance',
            translation: 'Monotonic Decreasing Stack of indices. When T[i] > T[st.top()], ans[st.top()] = i - st.top(); pop!',
            example: 'Daily Temperatures / Online Stock Span',
          },
          {
            phrase: '"Find the area of the largest rectangle in the histogram..."',
            signalType: 'Previous & Next Smaller Boundary',
            translation: 'Use a Monotonic Increasing Stack. When a bar `h[i]` is shorter than `h[st.top()]`, `i` is the right boundary and the new `st.top()` is the left boundary for `h[popped]`!',
            example: 'Largest Rectangle in Histogram / Maximal Rectangle',
          },
          {
            phrase: '"Find the sum of min(b) over all contiguous subarrays b of arr..."',
            signalType: 'Contribution Technique + Monotonic Stack',
            translation: 'Find Previous Smaller (L) and Next Smaller (R) for each index i. Then arr[i] is the minimum in (i - L) * (R - i) subarrays!',
            example: 'Sum of Subarray Minimums',
          },
        ],
        templates: {
          cpp: `// Monotonic Stack Template: Next Greater Element Index / Distance (C++)
vector<int> nextGreaterDistance(const vector<int>& arr) {
    int n = arr.size();
    vector<int> dist(n, 0);
    stack<int> st; // Stores indices in monotonic decreasing order of arr[idx]

    for (int i = 0; i < n; i++) {
        while (!st.empty() && arr[i] > arr[st.top()]) {
            int resolvedIdx = st.top();
            st.pop();
            dist[resolvedIdx] = i - resolvedIdx;
        }
        st.push(i);
    }
    return dist;
}`,
          rust: `// Monotonic Stack Template: Next Greater Element Distance (Rust)
// Time: O(N) | Space: O(N)
fn next_greater_distance(arr: &[i32]) -> Vec<usize> {
    let n = arr.len();
    let mut dist = vec![0usize; n];
    let mut stack: Vec<usize> = Vec::new(); // Indices with decreasing arr[idx]

    for i in 0..n {
        while let Some(&top) = stack.last() {
            if arr[i] > arr[top] {
                stack.pop();
                dist[top] = i - top;
            } else {
                break;
            }
        }
        stack.push(i);
    }
    dist
}`,
          python: `# Monotonic Stack Template: Next Greater Element Distance (Python)
def next_greater_distance(arr: list[int]) -> list[int]:
    n = len(arr)
    dist = [0] * n
    stack = []

    for i, val in enumerate(arr):
        while stack and val > arr[stack[-1]]:
            resolved_idx = stack.pop()
            dist[resolved_idx] = i - resolved_idx
        stack.append(i)

    return dist`,
          java: `// Monotonic Stack Template: Next Greater Element Distance (Java)
public int[] nextGreaterDistance(int[] arr) {
    int n = arr.length;
    int[] dist = new int[n];
    Deque<Integer> stack = new ArrayDeque<>();

    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && arr[i] > arr[stack.peek()]) {
            int resolvedIdx = stack.pop();
            dist[resolvedIdx] = i - resolvedIdx;
        }
        stack.push(i);
    }
    return dist;
}`,
        },
      },
    ],
  },
];

export const APPROACHES = [...CORE_APPROACHES, ...EXTRA_APPROACHES, ...NEW_EXPERT_APPROACHES];

// Master "Spot the Pattern" interactive scenarios across all 16 approach families
export const PATTERN_QUIZ_PROBLEMS = [
  {
    id: 'q1',
    title: 'Problem #1: Boats to Save People',
    statement:
      'You are given an array people where people[i] is the weight of the i-th person, and an infinite number of boats where each boat can carry a maximum weight of limit. Each boat carries at most two people at the same time. Return the minimum number of boats to carry every given person. (1 ≤ N ≤ 5×10⁴)',
    clueHighlights: ['at most two people', 'maximum weight of limit', '1 ≤ N ≤ 5×10⁴'],
    correctOptionId: 'opposite-ends',
    options: [
      { id: 'opposite-ends', label: 'Two Pointers: Opposite Ends (Sort + Pair Heaviest with Lightest)' },
      { id: 'variable-window', label: 'Sliding Window: Variable Size (Subarray Sum ≤ limit)' },
      { id: 'bs-on-answer', label: 'Binary Search on Answer' },
      { id: 'read-write', label: 'Two Pointers: Read / Write In-Place' },
    ],
    explanation:
      'Clue 1: "At most two people" means we are forming PAIRS, not contiguous subarrays. Clue 2: By sorting the array first, we greedily check if the heaviest remaining person (R) can share a boat with the lightest remaining person (L). If people[L] + people[R] <= limit, both board (L++, R--); otherwise the heaviest person must take a boat alone (R--).',
  },
  {
    id: 'q2',
    title: 'Problem #2: Max Consecutive Ones III',
    statement:
      'Given a binary array nums and an integer k, return the maximum number of consecutive 1s in the array if you can flip at most k 0s. (1 ≤ nums.length ≤ 10⁵)',
    clueHighlights: ['maximum number of consecutive 1s', 'flip at most k 0s', '1 ≤ nums.length ≤ 10⁵'],
    correctOptionId: 'variable-window',
    options: [
      { id: 'opposite-ends', label: 'Two Pointers: Opposite Ends (L = 0, R = N - 1)' },
      { id: 'variable-window', label: 'Sliding Window: Variable Size (Expand R, shrink L when zeroes > k)' },
      { id: 'prefix-sum-hashmap', label: 'Prefix Sum + Hash Map' },
      { id: 'read-write', label: 'Two Pointers: Read / Write In-Place' },
    ],
    explanation:
      'Clue 1: "Maximum number of consecutive 1s" asks for the LONGEST CONTIGUOUS SUBARRAY. Clue 2: "Flip at most k 0s" translates directly into a monotonic window invariant: maintain a window [L..R] containing at most k zeros. Expand R each step, and while zeroCount > k, increment L.',
  },
  {
    id: 'q3',
    title: 'Problem #3: Koko Eating Bananas / Factory Machines',
    statement:
      'There are N piles of bananas. The guards will return in H hours. Find the MINIMUM integer eating speed K (bananas per hour) such that Koko can eat all the bananas within H hours. (1 ≤ N ≤ 10⁴, 1 ≤ piles[i] ≤ 10⁹)',
    clueHighlights: ['MINIMUM integer eating speed K', 'within H hours', '1 ≤ piles[i] ≤ 10⁹'],
    correctOptionId: 'bs-on-answer',
    options: [
      { id: 'bs-on-answer', label: 'Binary Search on Answer (Search speed K in [1 .. 10⁹] with O(N) check)' },
      { id: 'variable-window', label: 'Sliding Window: Variable Size' },
      { id: 'opposite-ends', label: 'Two Pointers: Opposite Ends' },
      { id: 'next-greater', label: 'Monotonic Stack' },
    ],
    explanation:
      'Clue 1: "Minimum speed K to finish within H hours" is a classic monotonic threshold—if speed K works, any speed > K also works! Clue 2: `piles[i] ≤ 10⁹` rules out O(MaxPile) linear search, while log₂(10⁹) ≈ 30 iterations of an O(N) check runs in 3×10⁵ ops!',
  },
  {
    id: 'q4',
    title: 'Problem #4: Subarray Sum Equals K (With Negative Numbers)',
    statement:
      'Given an array of integers nums and an integer k, return the total number of contiguous subarrays whose sum equals to k. Constraints: 1 ≤ nums.length ≤ 2×10⁴, -1000 ≤ nums[i] ≤ 1000.',
    clueHighlights: ['contiguous subarrays whose sum equals to k', '-1000 ≤ nums[i] ≤ 1000'],
    correctOptionId: 'prefix-sum-hashmap',
    options: [
      { id: 'variable-window', label: 'Sliding Window: Variable Size (Expand R, shrink L when sum > k)' },
      { id: 'prefix-sum-hashmap', label: 'Prefix Sum + Hash Map (Count earlier prefixes equal to curSum - k)' },
      { id: 'opposite-ends', label: 'Two Pointers: Opposite Ends' },
      { id: 'boundary-binary-search', label: 'Binary Search on Prefix Sums' },
    ],
    explanation:
      'Trap Alert! Because `-1000 ≤ nums[i] ≤ 1000` includes NEGATIVE numbers, Sliding Window FAILS (shrinking L might increase the sum!). Instead, use `curSum` and a Hash Map recording how many times each prefix sum has occurred: `ans += count[curSum - k]`.',
  },
  {
    id: 'q5',
    title: 'Problem #5: Daily Temperatures',
    statement:
      'Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after the i-th day to get a warmer temperature. (1 ≤ N ≤ 10⁵)',
    clueHighlights: ['number of days you have to wait', 'after the i-th day', 'warmer temperature'],
    correctOptionId: 'next-greater',
    options: [
      { id: 'next-greater', label: 'Monotonic Decreasing Stack (Resolve waiting indices when T[i] > T[top])' },
      { id: 'fixed-window', label: 'Sliding Window: Fixed Size' },
      { id: 'read-write', label: 'Two Pointers: Read / Write' },
      { id: 'boundary-binary-search', label: 'Binary Search' },
    ],
    explanation:
      'Clue: "First day after the i-th day with a warmer temperature" is literally asking for the NEXT GREATER ELEMENT to the right for every index i! Maintain a stack of unresolved indices with decreasing temperatures; whenever T[i] > T[stack.top()], pop and record `i - top`.',
  },
  {
    id: 'q6',
    title: 'Problem #6: Corporate Flight Bookings (Batch Range Additions)',
    statement:
      'There are n flights labeled from 1 to n. You are given an array of flight bookings where bookings[i] = [first, last, seats] represents a booking for flights first through last (inclusive) with seats reserved for each flight in the range. Return an array of length n where answer[i] is the total number of seats reserved for flight i. (1 ≤ n, bookings.length ≤ 2×10⁴)',
    clueHighlights: ['flights first through last (inclusive)', 'seats reserved for each flight in the range'],
    correctOptionId: 'difference-array',
    options: [
      { id: 'difference-array', label: 'Difference Array (diff[first] += seats, diff[last + 1] -= seats, then Prefix Sum)' },
      { id: 'variable-window', label: 'Sliding Window: Variable Size' },
      { id: 'bs-on-answer', label: 'Binary Search on Answer' },
      { id: 'opposite-ends', label: 'Two Pointers: Opposite Ends' },
    ],
    explanation:
      'Clue: Adding `seats` to every flight in range `[first .. last]` for 20,000 bookings is a classic Offline Range Update! Use a Difference Array to apply each booking in O(1) time, then take a single Prefix Sum at the end!',
  },
  {
    id: 'q7',
    title: 'Problem #7: Rotting Oranges (Minimum Minutes in a Grid)',
    statement:
      'You are given an m x n grid where each cell can have an empty cell, a fresh orange, or a rotten orange. Every minute, any fresh orange that is 4-directionally adjacent to a rotten orange becomes rotten. Return the minimum number of minutes that must elapse until no cell has a fresh orange.',
    clueHighlights: ['Every minute', '4-directionally adjacent', 'minimum number of minutes'],
    correctOptionId: 'bfs-shortest-path',
    options: [
      { id: 'bfs-shortest-path', label: 'Multi-Source BFS (Push all initial rotten oranges into a Queue and expand layer-by-layer)' },
      { id: 'subsets-backtracking', label: 'Backtracking (Try all paths recursively)' },
      { id: 'dp-1d-knapsack', label: '1D Dynamic Programming' },
      { id: 'dsu-union-find', label: 'Disjoint Set Union' },
    ],
    explanation:
      'Clue: "Every minute, adjacent cells become rotten" + "minimum minutes" is an unweighted level-by-level expansion on a grid—the exact definition of Multi-Source Breadth-First Search (BFS)!',
  },
  {
    id: 'q8',
    title: 'Problem #8: House Robber (Non-Adjacent Maximum Sum)',
    statement:
      'You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, but adjacent houses have security systems connected that will alert the police if two adjacent houses were broken into on the same night. Return the maximum amount of money you can rob tonight without alerting the police. (1 ≤ N ≤ 100)',
    clueHighlights: ['two adjacent houses', 'maximum amount of money you can rob'],
    correctOptionId: 'dp-1d-knapsack',
    options: [
      { id: 'dp-1d-knapsack', label: '1D Dynamic Programming: dp[i] = max(dp[i - 1], nums[i] + dp[i - 2])' },
      { id: 'interval-scheduling', label: 'Greedy: Always pick the house with the most money first' },
      { id: 'variable-window', label: 'Sliding Window' },
      { id: 'xor-and-bitmasks', label: 'Bitwise XOR' },
    ],
    explanation:
      'Why Greedy fails: In `[10, 15, 10]`, picking `15` blocks both `10`s (giving 15 instead of `10 + 10 = 20`)! Because each decision affects future neighbors and subproblems overlap, `dp[i] = max(skip house i, rob house i)` solves it in O(N)!',
  },
  {
    id: 'q9',
    title: 'Problem #9: Network Delay Time (Weighted Directed Graph)',
    statement:
      'You are given a network of N nodes (1 ≤ N ≤ 10⁵) and weighted directed edges (u, v, w) where w ≥ 0 is the travel time in milliseconds from u to v. Find the minimum time for a signal sent from node K to reach every node.',
    clueHighlights: ['weighted directed edges', 'w ≥ 0', 'minimum time for a signal'],
    correctOptionId: 'dijkstra-shortest-path',
    options: [
      { id: 'dijkstra-shortest-path', label: "Dijkstra's Algorithm (Min-Heap Priority Queue relaxing smallest distance first)" },
      { id: 'bfs-shortest-path', label: 'Plain Unweighted BFS (FIFO Queue)' },
      { id: 'dsu-union-find', label: 'Union-Find (DSU)' },
      { id: 'opposite-ends', label: 'Two Pointers' },
    ],
    explanation:
      'Clue: Weighted edges with non-negative weights (`w ≥ 0`) + shortest time = Dijkstra! Plain BFS only counts hops (ignoring weights), whereas Dijkstra’s Min-Heap runs in O((V + E) log V)!',
  },
  {
    id: 'q10',
    title: 'Problem #10: Find Median from Data Stream',
    statement:
      'Design a data structure that receives up to 10⁵ integers one-by-one via addNum(x) and must return the current MEDIAN of all numbers received so far via findMedian() in O(1) time.',
    clueHighlights: ['one-by-one via addNum(x)', 'current MEDIAN', 'O(1) time'],
    correctOptionId: 'two-heaps-median',
    options: [
      { id: 'two-heaps-median', label: 'Two Heaps (Lower-Half Max-Heap + Upper-Half Min-Heap)' },
      { id: 'fixed-window', label: 'Fixed-Size Sliding Window' },
      { id: 'prefix-sum-hashmap', label: 'Prefix Sum Array' },
      { id: 'kmp-pattern-matching', label: 'KMP String Matching' },
    ],
    explanation:
      'Clue: Dynamic median on an incoming stream! Splitting elements into a Lower Max-Heap and Upper Min-Heap exposes the exact middle element(s) at the tops of both heaps in O(1)!',
  },
  {
    id: 'q11',
    title: 'Problem #11: Dynamic Range Minimum Queries',
    statement:
      'Given an array of N ≤ 2×10⁵ integers, process Q ≤ 2×10⁵ live queries of two types: (1) Update arr[k] = u, and (2) Return the MINIMUM value in range [a .. b].',
    clueHighlights: ['Update arr[k] = u', 'MINIMUM value in range [a .. b]', 'Q ≤ 2×10⁵'],
    correctOptionId: 'segment-tree',
    options: [
      { id: 'segment-tree', label: 'Segment Tree (O(log N) Point Update + O(log N) Range Min Query)' },
      { id: 'prefix-sum-hashmap', label: 'Static Prefix Sum Array' },
      { id: 'fenwick-tree-bit', label: 'Standard Fenwick Tree (BIT)' },
      { id: 'variable-window', label: 'Sliding Window' },
    ],
    explanation:
      'Trap Alert! Because `min()` has no inverse (you cannot subtract `min(1..b) - min(1..a-1)`), both Prefix Sums and standard Fenwick Trees fail—use a Segment Tree for O(log N) live updates & Range Min!',
  },
  {
    id: 'q12',
    title: 'Problem #12: Movie Festival (Max Non-Overlapping Events)',
    statement:
      'In a movie festival N ≤ 2×10⁵ movies will be shown. You know the starting and ending time of each movie. What is the maximum number of full movies you can watch entirely?',
    clueHighlights: ['starting and ending time', 'maximum number of full movies'],
    correctOptionId: 'interval-scheduling',
    options: [
      { id: 'interval-scheduling', label: 'Greedy Interval Scheduling (Sort by END time ascending, pick next start >= lastEnd)' },
      { id: 'subsets-backtracking', label: 'Backtracking all subsets of movies' },
      { id: 'dsu-union-find', label: 'Union-Find (DSU)' },
      { id: 'trie-prefix-tree', label: 'Trie (Prefix Tree)' },
    ],
    explanation:
      'Every movie has equal weight (1 movie). Sorting by END time ascending and greedily picking the earliest-finishing compatible movie maximizes remaining time in O(N log N)!',
  },
  {
    id: 'q13',
    title: 'Problem #13: Return All Subsets / Combinations (N ≤ 16)',
    statement:
      'Given an array of N distinct integers (1 ≤ N ≤ 16), return ALL possible subsets whose elements sum to a given target T.',
    clueHighlights: ['1 ≤ N ≤ 16', 'return ALL possible subsets'],
    correctOptionId: 'subsets-backtracking',
    options: [
      { id: 'subsets-backtracking', label: 'Recursion & Backtracking (Choose → Explore → Unchoose)' },
      { id: 'boundary-binary-search', label: 'Binary Search' },
      { id: 'monotonic-deque', label: 'Monotonic Deque' },
      { id: 'dijkstra-shortest-path', label: 'Dijkstra Shortest Path' },
    ],
    explanation:
      'Clue 1: Tiny constraint `N ≤ 16` (`2¹⁶ = 65,536`). Clue 2: Must output ALL actual subsets, not just a count → Backtracking!',
  },
  {
    id: 'q14',
    title: 'Problem #14: Search Autocomplete Dictionary',
    statement:
      'Maintain a dictionary of up to 10⁵ lowercase words. Support inserting new words and instantaneously checking whether ANY word starts with a given prefix string P of length L ≤ 50.',
    clueHighlights: ['starts with a given prefix string P', 'length L ≤ 50'],
    correctOptionId: 'trie-prefix-tree',
    options: [
      { id: 'trie-prefix-tree', label: 'Trie / Prefix Tree (O(L) character-edge traversal)' },
      { id: 'complement-lookup', label: 'Hash Set of full words' },
      { id: 'dp-2d-knapsack-lcs', label: '2D Knapsack DP' },
      { id: 'merge-sort-inversions', label: 'Merge Sort' },
    ],
    explanation:
      'Hash Sets only test exact whole-word matches. A Trie follows `P[0] → P[1] → ... → P[L-1]` in just O(L) steps regardless of how many words are stored!',
  },
  {
    id: 'q15',
    title: 'Problem #15: Sliding Window Maximum (Window Size K)',
    statement:
      'Given an array of N ≤ 10⁵ integers and a window size K, return the MAXIMUM element inside every contiguous window of length K in strict O(N) time.',
    clueHighlights: ['MAXIMUM element inside every contiguous window of length K', 'strict O(N) time'],
    correctOptionId: 'monotonic-deque',
    options: [
      { id: 'monotonic-deque', label: 'Monotonic Deque (Pop expired front indices & smaller back indices)' },
      { id: 'fixed-window', label: 'Simple Fixed Window Sum (+arr[R] - arr[R-K])' },
      { id: 'top-k-heap', label: 'Re-scanning every window in O(N × K)' },
      { id: 'xor-and-bitmasks', label: 'Bitwise XOR' },
    ],
    explanation:
      'You cannot "subtract" a departing maximum! A Monotonic Decreasing Deque keeps the window champion at `dq.front()` in strict O(N) time!',
  },
  {
    id: 'q16',
    title: 'Problem #16: Compute a^b mod (10⁹ + 7) for Huge b ≤ 10¹⁸',
    statement:
      'Given Q = 10⁵ queries of integers a and b (0 ≤ a, b ≤ 10¹⁸), compute a raised to the power b modulo 1,000,000,007.',
    clueHighlights: ['b ≤ 10¹⁸', 'a raised to the power b modulo 1,000,000,007'],
    correctOptionId: 'math-sieve-modpow',
    options: [
      { id: 'math-sieve-modpow', label: 'Binary Exponentiation (Square & Multiply in O(log b) ≈ 60 ops!)' },
      { id: 'dp-1d-knapsack', label: '1D Dynamic Programming loop up to b' },
      { id: 'bfs-shortest-path', label: 'Graph BFS' },
      { id: 'next-greater', label: 'Monotonic Stack' },
    ],
    explanation:
      'Looping `b = 10¹⁸` times takes 300 years! Squaring the base (`base = base * base % MOD`) and halving `b >>= 1` finishes in at most 60 operations per query!',
  },
];

// Comprehensive Comparison Matrix across all 16 approach families
export const COMPARISON_MATRIX = [
  {
    approach: 'Two Pointers (Converging)',
    bestFor: 'Pairs / triplets with target sum, container area, palindrome check',
    requiresSorted: 'Yes (usually sort first)',
    handlesNegatives: 'Yes (once sorted)',
    giveawayPhrase: '"Find two/three elements that sum to...", "In-place deduplication"',
  },
  {
    approach: 'Sliding Window',
    bestFor: 'Longest / shortest contiguous subarray or fixed-length K subarray',
    requiresSorted: 'NEVER sort (destroys contiguous order)',
    handlesNegatives: 'Fixed: Yes | Variable Sum: NO!',
    giveawayPhrase: '"Longest/Shortest contiguous subarray/substring with at most..."',
  },
  {
    approach: 'Binary Search (Boundary & Answer)',
    bestFor: 'First element ≥ X in sorted array, or Minimax / rate threshold optimization',
    requiresSorted: 'Sorted array OR monotonic check(mid)',
    handlesNegatives: 'Yes (if predicate is monotonic)',
    giveawayPhrase: '"Minimize the maximum...", "Minimum speed/capacity to finish in H hours"',
  },
  {
    approach: 'Prefix Sums & Diff Arrays',
    bestFor: 'O(1) range sum queries, subarray sum = K with negatives, O(1) range updates',
    requiresSorted: 'No',
    handlesNegatives: 'YES! (Go-to when Sliding Window fails)',
    giveawayPhrase: '"Subarrays with sum == K (with negatives)", "Add X to range [L..R]"',
  },
  {
    approach: 'Hashing & Frequency Maps',
    bestFor: 'O(1) complement lookup in unsorted arrays, anagram grouping, deduplication',
    requiresSorted: 'No (preserves original indices)',
    handlesNegatives: 'Yes',
    giveawayPhrase: '"Unsorted array Two Sum", "Group anagrams", "Longest consecutive in O(N)"',
  },
  {
    approach: 'Monotonic Stack',
    bestFor: 'Nearest greater/smaller element to left/right, largest histogram rectangle',
    requiresSorted: 'No (stack maintains monotonic order)',
    handlesNegatives: 'Yes',
    giveawayPhrase: '"First warmer day / Next greater element / Largest rectangle"',
  },
  {
    approach: 'Greedy & Intervals',
    bestFor: 'Maximum non-overlapping meetings, interval merging, local-best choices',
    requiresSorted: 'Yes (Sort by End Time or Start Time)',
    handlesNegatives: 'Yes',
    giveawayPhrase: '"Max non-overlapping intervals", "Merge overlapping intervals"',
  },
  {
    approach: 'Recursion & Backtracking',
    bestFor: 'Generating all subsets, permutations, combinations, or valid Sudoku/N-Queens',
    requiresSorted: 'Optional (helps skip duplicates)',
    handlesNegatives: 'Yes',
    giveawayPhrase: '"Return ALL possible subsets / combinations" + Small N ≤ 20',
  },
  {
    approach: 'Graphs: BFS / DFS / DSU / Dijkstra',
    bestFor: 'Grid shortest path (BFS), connected components (DFS/DSU), weighted paths (Dijkstra)',
    requiresSorted: 'No',
    handlesNegatives: 'BFS/DSU: N/A | Dijkstra: Non-negative edge weights only!',
    giveawayPhrase: '"Minimum steps in grid", "Course prerequisites", "Connected components"',
  },
  {
    approach: 'Dynamic Programming (DP)',
    bestFor: 'Counting ways (mod 10⁹+7) or min/max cost when Greedy fails & subproblems overlap',
    requiresSorted: 'Usually No',
    handlesNegatives: 'Yes',
    giveawayPhrase: '"Number of ways modulo 10⁹+7", "Minimum coins / Max non-adjacent sum"',
  },
  {
    approach: 'Bit Manipulation & Number Theory',
    bestFor: 'Unique element in O(1) space (XOR), Sieve primes, O(log b) modPow, GCD/nCr',
    requiresSorted: 'No',
    handlesNegatives: 'Use unsigned / modular normalization `(x % M + M) % M`',
    giveawayPhrase: '"Every element twice except one", "a^b mod 10⁹+7", "Primes up to N"',
  },
  {
    approach: 'Heaps & Priority Queues',
    bestFor: 'Top-K elements, Merge K sorted lists, dynamic running median (Two Heaps)',
    requiresSorted: 'No (Heap maintains partial order in O(log K))',
    handlesNegatives: 'Yes',
    giveawayPhrase: '"K-th largest/frequent", "Merge K sorted", "Median from data stream"',
  },
  {
    approach: 'Sorting & Divide and Conquer',
    bestFor: 'Counting inversions (i < j, a[i] > a[j]), reverse pairs, custom sort order',
    requiresSorted: 'Sorts halves recursively during merge',
    handlesNegatives: 'Yes',
    giveawayPhrase: '"Count pairs i < j with A[i] > A[j]", "Arrange numbers into largest string"',
  },
  {
    approach: 'Segment Tree & Fenwick (BIT)',
    bestFor: 'Live interleaved array updates AND range sum / min / max queries in O(log N)',
    requiresSorted: 'No (preserves original array index positions)',
    handlesNegatives: 'Yes',
    giveawayPhrase: '"Update arr[k] = u AND query sum/min over [L..R]" (Q ≤ 2×10⁵)',
  },
  {
    approach: 'String Algorithms (Trie & KMP)',
    bestFor: 'O(L) prefix autocomplete / Max-XOR (Trie), O(N+M) exact substring search (KMP)',
    requiresSorted: 'No',
    handlesNegatives: 'N/A (Characters or 31-bit integers)',
    giveawayPhrase: '"startsWith(prefix)", "Max XOR pair", "Find all occurrences of P in T"',
  },
];
