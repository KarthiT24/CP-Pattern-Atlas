// Approaches 5 through 12 + Difference Array variant + Expert sub-patterns
import {
  DFS_TREES_CYCLES_VARIANT,
  DIJKSTRA_VARIANT,
  DP_2D_KNAPSACK_LCS_VARIANT,
  NUMBER_THEORY_VARIANT,
} from './expertPatternsData';

export const DIFFERENCE_ARRAY_VARIANT = {
  id: 'difference-array',
  name: 'Difference Array (O(1) Range Updates)',
  subtitle: 'Apply +val to an entire range [L..R] in O(1) time via diff[L] += val and diff[R+1] -= val',
  tag: 'Range Updates',
  timeComplexity: 'O(1) per update, O(N) final prefix reconstruction',
  spaceComplexity: 'O(N)',
  eli10Analogy:
    'Imagine a bus driver counting how many passengers are on the bus at each stop from Stop 0 to Stop N. Instead of adding +1 to every single stop between Stop 2 and Stop 6 when a group boards, the driver just writes "+5 got on at Stop 2" and "-5 got off at Stop 7"! At the end of the day, a single running total (Prefix Sum) reveals the exact passenger count at every stop!',
  confidenceCheck: {
    question: 'To add +10 to every element in index range [2 .. 5] using a Difference Array, which two indices do you update?',
    options: [
      { id: 'a', text: 'diff[2] += 10 and diff[6] -= 10 (at R + 1)', correct: true },
      { id: 'b', text: 'Loop from 2 to 5 and add 10 to each index', correct: false },
    ],
    explanation: 'Adding +10 at index 2 starts carrying +10 forward in the prefix sum, and subtracting -10 at index 6 (R + 1) cancels it out right after index 5!',
  },
  practiceProblems: [
    { title: 'Corporate Flight Bookings', platform: 'LeetCode 1109', difficulty: 'Medium', url: 'https://leetcode.com/problems/corporate-flight-bookings/' },
    { title: 'Car Pooling', platform: 'LeetCode 1094', difficulty: 'Medium', url: 'https://leetcode.com/problems/car-pooling/' },
    { title: 'Zero Array Transformation I', platform: 'LeetCode 3355', difficulty: 'Medium', url: 'https://leetcode.com/problems/zero-array-transformation-i/' },
  ],
  howItWorks: {
    headline: 'Difference Array is the exact inverse of Prefix Sum: turn O(N) range additions into 2 point updates!',
    mentalModel:
      'When you take the Prefix Sum of an array, adding +V at index L automatically adds +V to every index ≥ L. To stop that +V from affecting indices after R, we simply place -V at index R + 1! After processing all Q range updates in O(1) each, one O(N) prefix sum pass gives the final array.',
    invariant:
      'After any number of range updates `[L, R, +val]`, the value at index `i` equals the prefix sum `diff[0] + diff[1] + ... + diff[i]`.',
    bruteForceComparison: {
      bruteForce: {
        title: 'Looping L to R on Every Update',
        complexity: 'Time: O(Q × N) | Space: O(1)',
        description: 'With Q = 10⁵ range updates over an array of size N = 10⁵, looping from L to R takes 10¹⁰ operations.',
        operationsFor100k: '10¹⁰ ops → TLE!',
      },
      optimal: {
        title: 'Difference Array + 1 Final Prefix Pass',
        complexity: 'Time: O(Q + N) | Space: O(N)',
        description: 'Each of the Q updates touches only 2 indices: diff[L] and diff[R + 1]. Then 1 loop of size N builds the answer.',
        operationsFor100k: '200,000 + 100,000 ops → 0.01s AC!',
      },
    },
    workflowSteps: [
      { step: '1. Create diff[N + 1] Initialized to 0', detail: 'Allocate an extra slot N + 1 so R + 1 never goes out of bounds when R == N - 1.' },
      { step: '2. Process Each Update [L, R, val] in O(1)', detail: 'Set diff[L] += val and diff[R + 1] -= val.' },
      { step: '3. Reconstruct Final Array via Prefix Sum', detail: 'Loop i from 1 to N - 1: diff[i] += diff[i - 1]. Now diff[0..N-1] holds all updated values!' },
    ],
  },
  whenToApply: {
    prerequisites: [
      { title: 'Offline Batch Range Updates', desc: 'All range updates [L, R, +val] happen BEFORE you need to read the final values (or only at the very end).' },
    ],
    constraintSignals: [
      { constraint: 'Q ≤ 10⁵ Range Additions [L..R] + N ≤ 10⁵', meaning: 'Signature of Difference Arrays (or Line Sweep when coordinates are up to 10⁹).', verdict: '100% Match Signal' },
    ],
    whenNotToApply: [
      {
        trap: 'Interleaved Range Updates AND Range Queries',
        whyItFails: 'Recomputing the prefix sum takes O(N) per query. If updates and queries are mixed together, use a Fenwick Tree or Segment Tree with Lazy Propagation.',
        insteadUse: 'Segment Tree with Lazy Propagation (O(log N) per update & query).',
      },
    ],
  },
  cluesToLookOutFor: [
    {
      phrase: '"There are N flights, and bookings[i] = [first, last, seats] adds seats to every flight from first to last..."',
      signalType: 'Batch Range Addition',
      translation: 'Apply diff[first] += seats and diff[last + 1] -= seats, then compute the prefix sum.',
      example: 'Corporate Flight Bookings / Range Addition',
    },
    {
      phrase: '"Given intervals [startTime, endTime] of meetings/passengers, find the maximum overlap at any point..."',
      signalType: 'Line Sweep / Difference Array',
      translation: 'Treat each interval as +1 at startTime and -1 at endTime. The maximum running prefix sum is the peak overlap!',
      example: 'Car Pooling / Meeting Rooms II / My Calendar III',
    },
  ],
  templates: {
    cpp: `// Difference Array Template (C++)
// Time: O(Q + N) | Space: O(N)
vector<long long> applyRangeUpdates(int n, const vector<array<int, 3>>& updates) {
    vector<long long> diff(n + 1, 0);

    for (const auto& up : updates) {
        int L = up[0], R = up[1], val = up[2];
        diff[L] += val;
        diff[R + 1] -= val; // Cancel effect after index R
    }

    // Reconstruct final values via Prefix Sum
    for (int i = 1; i < n; i++) {
        diff[i] += diff[i - 1];
    }
    diff.pop_back(); // Remove extra sentinel slot n
    return diff;
}`,
    rust: `// Difference Array Template (Rust)
// Time: O(Q + N) | Space: O(N)
fn apply_range_updates(n: usize, updates: &[(usize, usize, i64)]) -> Vec<i64> {
    let mut diff = vec![0i64; n + 1];

    for &(l, r, val) in updates {
        diff[l] += val;
        diff[r + 1] -= val; // Cancel effect right after index r
    }

    // Reconstruct final values via single Prefix Sum pass
    for i in 1..n {
        diff[i] += diff[i - 1];
    }
    diff.truncate(n);
    diff
}`,
    python: `# Difference Array Template (Python)
def apply_range_updates(n: int, updates: list[tuple[int, int, int]]) -> list[int]:
    diff = [0] * (n + 1)

    for L, R, val in updates:
        diff[L] += val
        diff[R + 1] -= val

    for i in range(1, n):
        diff[i] += diff[i - 1]

    return diff[:n]`,
    java: `// Difference Array Template (Java)
public long[] applyRangeUpdates(int n, int[][] updates) {
    long[] diff = new long[n + 1];

    for (int[] up : updates) {
        diff[up[0]] += up[2];
        diff[up[1] + 1] -= up[2];
    }

    long[] result = new long[n];
    long running = 0;
    for (int i = 0; i < n; i++) {
        running += diff[i];
        result[i] = running;
    }
    return result;
}`,
  },
};

export const EXTRA_APPROACHES = [
  {
    id: 'hashing-maps',
    title: 'Hashing & Frequency Maps',
    category: 'Array & Range Patterns',
    badge: 'O(1) Instant Lookup',
    shortDesc: 'Trade O(N) memory for O(1) instant key lookup, complement matching, and frequency bucket grouping.',
    iconName: 'Hash',
    overviewSummary:
      'When an array is UNSORTED and you cannot change the order of elements (or sorting takes too long), a Hash Map or Hash Set acts as an instant O(1) memory bank—answering "Have I seen the complement X before?" in a single operation.',
    variants: [
      {
        id: 'complement-lookup',
        name: 'Complement Lookup & Frequency Counter',
        subtitle: 'Scan left-to-right; for each x, check if (Target - x) is already in our Hash Map in O(1)',
        tag: 'Unsorted O(N)',
        timeComplexity: 'O(N) average',
        spaceComplexity: 'O(N) hash table',
        eli10Analogy:
          'Imagine looking for two puzzle pieces that add up to 10. Instead of comparing the piece in your hand (say, 3) with every other piece in the box one-by-one, you have a magical cubby wall labeled 0 to 10. You hold a 3, instantly look inside Cubby #7 (because 10 - 3 = 7), and if a piece is sitting there, you win immediately! Otherwise, you drop your 3 into Cubby #3 and grab the next piece.',
        confidenceCheck: {
          question: 'Why do we use a Hash Map for classic Two Sum instead of Two Pointers when the array is unsorted and we must return the ORIGINAL indices?',
          options: [
            { id: 'a', text: 'Sorting changes all the indices! A Hash Map remembers `{value: original_index}` in O(1) time without disturbing the array order.', correct: true },
            { id: 'b', text: 'Because Two Pointers takes O(N³) time.', correct: false },
          ],
          explanation: 'Exactly! Hash Map gives O(N) time without sorting, preserving original positions effortlessly.',
        },
        practiceProblems: [
          { title: 'Two Sum', platform: 'LeetCode 1', difficulty: 'Easy', url: 'https://leetcode.com/problems/two-sum/' },
          { title: 'Longest Consecutive Sequence', platform: 'LeetCode 128', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-consecutive-sequence/' },
          { title: 'Group Anagrams', platform: 'LeetCode 49', difficulty: 'Medium', url: 'https://leetcode.com/problems/group-anagrams/' },
        ],
        howItWorks: {
          headline: 'Ask the Hash Map about the past in O(1), then insert the present for the future.',
          mentalModel:
            'Instead of looking forward with an inner loop `for (j = i+1 ... N)`, we look BACKWARD in O(1) using a Hash Map that stores everything we have already walked past!',
          invariant:
            'At index `i`, the Hash Map contains the exact values and indices of `arr[0 ... i - 1]`. Checking `map.count(target - arr[i])` tests all `i` previous pairs in 1 operation.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Scan All Pairs in Unsorted Array',
              complexity: 'Time: O(N²) | Space: O(1)',
              description: 'For each element, searches the rest of the array linearly.',
              operationsFor100k: '~5×10⁹ ops → TLE!',
            },
            optimal: {
              title: 'Single-Pass Hash Map Lookup',
              complexity: 'Time: O(N) | Space: O(N)',
              description: '1 hash lookup + 1 hash insert per element.',
              operationsFor100k: '100,000 lookups → 0.02s AC!',
            },
          },
          workflowSteps: [
            { step: '1. Compute Needed Complement', detail: 'For current element x = arr[i], compute needed = target - x.' },
            { step: '2. Query Hash Map First', detail: 'If `needed` is already in `seen`, return `{seen[needed], i}` immediately (prevents using the same element twice!).' },
            { step: '3. Insert Current Element', detail: 'Set `seen[x] = i` (or `freq[x]++`) and advance to i + 1.' },
          ],
        },
        whenToApply: {
          prerequisites: [
            { title: 'Unsorted Input Where Indices or Order Matter', desc: 'You need O(1) value lookup without sorting.' },
            { title: 'Counting Frequencies or Grouping by Canonical Key', desc: 'Counting duplicates, finding majority elements, or grouping anagrams by their sorted string / 26-letter count.' },
          ],
          constraintSignals: [
            { constraint: 'Unsorted Array + N ≤ 10⁵ + O(N) Time Required', meaning: 'Even O(N log N) sorting might be forbidden (like Longest Consecutive Sequence requiring strict O(N)).', verdict: 'Hash Set Signal' },
          ],
          whenNotToApply: [
            {
              trap: 'You Need Range Queries (e.g., "Count elements between L and R")',
              whyItFails: 'Unordered Hash Maps scramble order—they can only answer exact equality (`==`), never `<` or `>`.',
              insteadUse: 'Sorting + Binary Search, or Ordered Map (`BTreeMap` in Rust / `TreeMap` in Java).',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Given an unsorted array, find the length of the longest consecutive elements sequence in O(N) time..."',
            signalType: 'Sequence Start Detection in HashSet',
            translation: 'Put all numbers in a HashSet. Only start counting x, x+1, x+2... if (x - 1) is NOT in the set! Each number is visited at most twice.',
            example: 'Longest Consecutive Sequence',
          },
          {
            phrase: '"Group strings that are anagrams of each other..."',
            signalType: 'Canonical Signature Key',
            translation: 'Sort each word (e.g., "eat" -> "aet") and use the sorted word as the HashMap key: `groups.entry(sorted_word).or_default().push(word)`.',
            example: 'Group Anagrams',
          },
        ],
        templates: {
          cpp: `// One-Pass Complement Hash Map Template (C++)
pair<int, int> twoSumUnsorted(const vector<int>& nums, int target) {
    unordered_map<int, int> seenIndex;
    for (int i = 0; i < (int)nums.size(); i++) {
        int needed = target - nums[i];
        if (seenIndex.count(needed)) {
            return {seenIndex[needed], i};
        }
        seenIndex[nums[i]] = i;
    }
    return {-1, -1};
}`,
          rust: `// One-Pass Complement HashMap Template (Rust)
// Time: O(N) avg | Space: O(N)
use std::collections::HashMap;

fn two_sum_unsorted(nums: &[i32], target: i32) -> Option<(usize, usize)> {
    let mut seen_index: HashMap<i32, usize> = HashMap::new();
    for (i, &x) in nums.iter().enumerate() {
        let needed = target - x;
        if let Some(&prev_idx) = seen_index.get(&needed) {
            return Some((prev_idx, i));
        }
        seen_index.insert(x, i);
    }
    None
}`,
          python: `# One-Pass Complement Hash Map Template (Python)
def two_sum_unsorted(nums: list[int], target: int) -> tuple[int, int]:
    seen_index = {}
    for i, x in enumerate(nums):
        needed = target - x
        if needed in seen_index:
            return (seen_index[needed], i)
        seen_index[x] = i
    return (-1, -1)`,
          java: `// One-Pass Complement Hash Map Template (Java)
public int[] twoSumUnsorted(int[] nums, int target) {
    Map<Integer, Integer> seenIndex = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int needed = target - nums[i];
        if (seenIndex.containsKey(needed)) {
            return new int[]{seenIndex.get(needed), i};
        }
        seenIndex.put(nums[i], i);
    }
    return new int[]{-1, -1};
}`,
        },
      },
    ],
  },
  {
    id: 'greedy-intervals',
    title: 'Greedy & Intervals',
    category: 'Search & Greedy',
    badge: 'Local Best → Global Best',
    shortDesc: 'Sort by a strategic key (like end time or start time) and make the locally optimal choice at every step.',
    iconName: 'Zap',
    overviewSummary:
      'A Greedy algorithm builds a solution piece by piece, always picking the option that looks best right now without looking back. In interval problems, sorting by End Time (for maximum non-overlapping events) or Start Time (for merging intervals) unlocks an effortless O(N log N) solution.',
    variants: [
      {
        id: 'interval-scheduling',
        name: 'Interval Scheduling & Merging',
        subtitle: 'Sort intervals by End Time to maximize non-overlapping events, or by Start Time to merge overlaps',
        tag: 'Sort + Scan',
        timeComplexity: 'O(N log N) (dominated by sorting)',
        spaceComplexity: 'O(1) or O(N)',
        eli10Analogy:
          'Suppose you are at a music festival and want to watch as many full concerts as possible in one day. Which concert should you pick first? Not the shortest one, and not the one that starts earliest (which might last 10 hours!)—you should ALWAYS pick the concert that ENDS EARLIEST! Why? Because finishing as early as possible leaves you the maximum amount of free time for the rest of the day!',
        confidenceCheck: {
          question: 'To attend the MAXIMUM number of non-overlapping meetings in one room, how should you sort the meetings?',
          options: [
            { id: 'a', text: 'Sort by END time ascending (finish as early as possible to free up the room!)', correct: true },
            { id: 'b', text: 'Sort by meeting duration descending', correct: false },
          ],
          explanation: 'Finishing earliest never hurts future choices—it leaves the maximum remaining timeline available!',
        },
        practiceProblems: [
          { title: 'Non-overlapping Intervals', platform: 'LeetCode 435', difficulty: 'Medium', url: 'https://leetcode.com/problems/non-overlapping-intervals/' },
          { title: 'Merge Intervals', platform: 'LeetCode 56', difficulty: 'Medium', url: 'https://leetcode.com/problems/merge-intervals/' },
          { title: 'Movie Festival', platform: 'CSES 1629', difficulty: 'Easy', url: 'https://cses.fi/problemset/task/1629' },
        ],
        howItWorks: {
          headline: 'Sort intervals so that one boundary is monotonic, then maintain a single `lastEnd` tracker.',
          mentalModel:
            'Once intervals `[start, end]` are sorted by `end` ascending, the very first interval is guaranteed to be part of an optimal schedule because no other interval finishes earlier. We take it, set `lastEnd = end`, and then greedily take the next interval whose `start >= lastEnd`.',
          invariant:
            'After selecting k intervals greedily by earliest end time, our `lastEnd` is ≤ the end time of ANY other valid set of k non-overlapping intervals.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Try All Subsets of Intervals',
              complexity: 'Time: O(2ᴺ) or O(N² DP)',
              description: 'Recursively trying to include or exclude each interval.',
              operationsFor100k: 'Exponential / 10¹⁰ ops → TLE!',
            },
            optimal: {
              title: 'Sort by End Time + Linear Greedy Scan',
              complexity: 'Time: O(N log N) | Space: O(1)',
              description: 'One sort + one loop comparing `interval.start >= lastEnd`.',
              operationsFor100k: '~1.7×10⁶ ops → 0.02s AC!',
            },
          },
          workflowSteps: [
            { step: '1. Choose the Right Sort Key', detail: 'Sort by END time ascending to count max non-overlapping intervals; sort by START time ascending to merge overlapping intervals.' },
            { step: '2. Track `lastEnd` Boundary', detail: 'Initialize `lastEnd = intervals[0].end` and `count = 1`.' },
            { step: '3. Compare Next Interval Start with `lastEnd`', detail: 'If `curr.start >= lastEnd`, no overlap! Increment `count++` and update `lastEnd = curr.end`.' },
          ],
        },
        whenToApply: {
          prerequisites: [
            { title: 'Unweighted Intervals (All Events Worth 1 Point)', desc: 'Every interval has equal reward. (If intervals have different weights/profits, you must use DP + Binary Search!)' },
          ],
          constraintSignals: [
            { constraint: 'N ≤ 10⁵ Intervals [start, end]', meaning: 'Sort + O(N) Greedy scan is the standard approach.', verdict: 'Interval Signal' },
          ],
          whenNotToApply: [
            {
              trap: 'Intervals Have Different Profits/Weights (Weighted Job Scheduling)',
              whyItFails: 'An early-ending meeting worth $1 should not block a slightly longer meeting worth $1,000,000!',
              insteadUse: 'Dynamic Programming + Binary Search (LeetCode 1235).',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Return the minimum number of intervals you need to remove to make the rest non-overlapping..."',
            signalType: 'Earliest End-Time Greedy',
            translation: 'Min removals = Total N - Max non-overlapping intervals kept! Sort by end time and count max kept.',
            example: 'Non-overlapping Intervals / Minimum Arrows to Burst Balloons',
          },
          {
            phrase: '"Given an array of intervals, merge all overlapping intervals..."',
            signalType: 'Sort by Start Time + Extend End',
            translation: 'Sort by start time. If `curr.start <= merged.back().end`, set `merged.back().end = max(merged.back().end, curr.end)`.',
            example: 'Merge Intervals / Insert Interval',
          },
        ],
        templates: {
          cpp: `// Greedy Interval Scheduling: Max Non-Overlapping Intervals (C++)
int maxNonOverlapping(vector<pair<int, int>>& intervals) {
    if (intervals.empty()) return 0;
    // Sort by END time ascending
    sort(intervals.begin(), intervals.end(), [](const auto& a, const auto& b) {
        return a.second < b.second;
    });

    int count = 1;
    int lastEnd = intervals[0].second;

    for (size_t i = 1; i < intervals.size(); i++) {
        if (intervals[i].first >= lastEnd) {
            count++;
            lastEnd = intervals[i].second;
        }
    }
    return count;
}`,
          rust: `// Greedy Interval Scheduling: Max Non-Overlapping Intervals (Rust)
// Time: O(N log N) | Space: O(1) extra
fn max_non_overlapping(intervals: &mut [(i32, i32)]) -> usize {
    if intervals.is_empty() { return 0; }
    // Sort by END time ascending
    intervals.sort_unstable_by_key(|&(_, end)| end);

    let mut count = 1usize;
    let mut last_end = intervals[0].1;

    for &(start, end) in &intervals[1..] {
        if start >= last_end {
            count += 1;
            last_end = end;
        }
    }
    count
}`,
          python: `# Greedy Interval Scheduling: Max Non-Overlapping Intervals (Python)
def max_non_overlapping(intervals: list[list[int]]) -> int:
    if not intervals:
        return 0
    # Sort by END time ascending
    intervals.sort(key=lambda x: x[1])

    count = 1
    last_end = intervals[0][1]

    for start, end in intervals[1:]:
        if start >= last_end:
            count += 1
            last_end = end
    return count`,
          java: `// Greedy Interval Scheduling (Java)
public int maxNonOverlapping(int[][] intervals) {
    if (intervals.length == 0) return 0;
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));

    int count = 1, lastEnd = intervals[0][1];
    for (int i = 1; i < intervals.length; i++) {
        if (intervals[i][0] >= lastEnd) {
            count++;
            lastEnd = intervals[i][1];
        }
    }
    return count;
}`,
        },
      },
    ],
  },
  {
    id: 'recursion-backtracking',
    title: 'Recursion & Backtracking',
    category: 'DP, Recursion & Math',
    badge: 'Exhaustive Search Tree',
    shortDesc: 'Explore all valid combinations, subsets, and permutations by making a choice, recursing, and undoing the choice.',
    iconName: 'GitFork',
    overviewSummary:
      'Backtracking is "controlled trial and error." Imagine walking through a maze: at every fork in the road, you pick a path and walk forward. If you hit a dead end (or find a treasure), you take one step back to the fork (undo your last move) and try the next path!',
    variants: [
      {
        id: 'subsets-backtracking',
        name: 'Choose / Explore / Unchoose (Subsets & Combinations)',
        subtitle: 'At each element index i, branch into two universes: INCLUDE arr[i] vs. SKIP arr[i]',
        tag: 'Decision Tree',
        timeComplexity: 'O(2ᴺ) for subsets, O(N!) for permutations',
        spaceComplexity: 'O(N) recursion stack depth',
        eli10Analogy:
          'Imagine ordering a pizza with 3 optional toppings: [Cheese, Peppers, Olives]. The waiter asks you 3 simple Yes/No questions in order: "Want Cheese? (Yes/No) → Want Peppers? (Yes/No) → Want Olives? (Yes/No)." Because each of the 3 questions doubles the branches, there are 2 × 2 × 2 = 8 possible pizzas! Backtracking simply walks down the "Yes" branch first, records the pizza, then erases the last topping and tries the "No" branch!',
        confidenceCheck: {
          question: 'In Backtracking, why MUST we call `currentPath.pop_back()` right after the recursive call `dfs(i + 1)` returns?',
          options: [
            { id: 'a', text: 'To UNDO our "Include arr[i]" choice on the shared list before we explore the "Skip arr[i]" branch!', correct: true },
            { id: 'b', text: 'To delete the original input array.', correct: false },
          ],
          explanation: 'Choose → Explore → Unchoose! Undoing the move restores the state back to how it was at the fork in the road.',
        },
        practiceProblems: [
          { title: 'Subsets', platform: 'LeetCode 78', difficulty: 'Medium', url: 'https://leetcode.com/problems/subsets/' },
          { title: 'Combination Sum', platform: 'LeetCode 39', difficulty: 'Medium', url: 'https://leetcode.com/problems/combination-sum/' },
          { title: 'Permutations', platform: 'LeetCode 46', difficulty: 'Medium', url: 'https://leetcode.com/problems/permutations/' },
          { title: 'N-Queens', platform: 'LeetCode 51', difficulty: 'Hard', url: 'https://leetcode.com/problems/n-queens/' },
        ],
        howItWorks: {
          headline: 'Every Backtracking solution follows the 3-line heartbeat: Choose → Recurse → Unchoose.',
          mentalModel:
            'Instead of creating thousands of array copies, we maintain ONE shared `current` list (`Vec` / `list` / `ArrayList`). Before recursing down a branch, we `push(nums[i])`. The moment that recursive call finishes, we `pop()` so `current` is clean for the sibling branch!',
          invariant:
            'Before and after `backtrack(idx)` executes, the `current` vector has the exact same elements—leaving no side effects for parent calls.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Unpruned Blind Generation',
              complexity: 'Time: O(2ᴺ) checking invalid paths to the bottom',
              description: 'Generates full combinations even when the first 2 numbers already exceed the target sum.',
              operationsFor100k: 'Explores dead branches unnecessarily',
            },
            optimal: {
              title: 'Backtracking with Early Pruning',
              complexity: 'Time: Pruned State Tree | Space: O(N) stack',
              description: 'Checks validity BEFORE recursing (e.g., if `remSum < 0` or queen is attacked, prune the entire subtree immediately!).',
              operationsFor100k: 'Cuts 95%+ of dead branches early!',
            },
          },
          workflowSteps: [
            { step: '1. Base Case (Leaf Node Reached)', detail: 'If `idx == nums.size()` (or `remTarget == 0`), add a copy of `current` to `allResults` and `return`.' },
            { step: '2. Branch 1: CHOOSE nums[idx]', detail: '`current.push(nums[idx])`, then call `backtrack(idx + 1)`.' },
            { step: '3. UNCHOOSE (Backtrack!) & Branch 2: SKIP', detail: '`current.pop()`, then call `backtrack(idx + 1)` without `nums[idx]`.' },
          ],
        },
        whenToApply: {
          prerequisites: [
            { title: 'Problem Asks for ALL Valid Configurations (Not Just a Count)', desc: '"Return all possible subsets / combinations / permutations / valid boards."' },
          ],
          constraintSignals: [
            { constraint: 'Tiny Input Size: N ≤ 15 or N ≤ 20', meaning: 'Because 2²⁰ ≈ 10⁶ and 10! ≈ 3.6×10⁶, a tiny constraint N ≤ 20 is the #1 signal for Backtracking or Bitmask!', verdict: 'Small N Signal' },
          ],
          whenNotToApply: [
            {
              trap: 'Problem Only Asks "How MANY ways..." with N = 1,000',
              whyItFails: 'Listing all combinations takes O(2ᴺ) which explodes for N > 25. Counting ways without listing them is a job for Dynamic Programming!',
              insteadUse: 'Dynamic Programming (Memoization / Tabulation).',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Return all possible subsets (the power set) / all unique combinations that sum to target..."',
            signalType: 'Exhaustive Enumeration + N ≤ 20',
            translation: 'Use `backtrack(index, currentList)` with Choose → Explore → Unchoose.',
            example: 'Subsets / Combination Sum / Palindrome Partitioning',
          },
        ],
        templates: {
          cpp: `// Universal Backtracking Template: Generate All Subsets (C++)
void dfs(int idx, const vector<int>& nums, vector<int>& current, vector<vector<int>>& ans) {
    if (idx == (int)nums.size()) {
        ans.push_back(current); // Base case: leaf reached
        return;
    }

    // 1. CHOOSE nums[idx]
    current.push_back(nums[idx]);
    dfs(idx + 1, nums, current, ans);

    // 2. UNCHOOSE (Backtrack!) & SKIP nums[idx]
    current.pop_back();
    dfs(idx + 1, nums, current, ans);
}`,
          rust: `// Universal Backtracking Template: Generate All Subsets (Rust)
// Choose -> Explore -> Unchoose
fn dfs(idx: usize, nums: &[i32], current: &mut Vec<i32>, ans: &mut Vec<Vec<i32>>) {
    if idx == nums.len() {
        ans.push(current.clone()); // Base case: save snapshot copy
        return;
    }

    // 1. CHOOSE nums[idx]
    current.push(nums[idx]);
    dfs(idx + 1, nums, current, ans);

    // 2. UNCHOOSE (Backtrack!) & SKIP nums[idx]
    current.pop();
    dfs(idx + 1, nums, current, ans);
}`,
          python: `# Universal Backtracking Template: Generate All Subsets (Python)
def generate_subsets(nums: list[int]) -> list[list[int]]:
    ans = []
    current = []

    def dfs(idx: int):
        if idx == len(nums):
            ans.append(current[:])  # Save snapshot copy
            return

        # 1. Choose nums[idx]
        current.append(nums[idx])
        dfs(idx + 1)

        # 2. Unchoose & Skip nums[idx]
        current.pop()
        dfs(idx + 1)

    dfs(0)
    return ans`,
          java: `// Universal Backtracking Template (Java)
public void dfs(int idx, int[] nums, List<Integer> current, List<List<Integer>> ans) {
    if (idx == nums.length) {
        ans.add(new ArrayList<>(current));
        return;
    }
    current.add(nums[idx]);       // Choose
    dfs(idx + 1, nums, current, ans);
    current.remove(current.size() - 1); // Unchoose (Backtrack)
    dfs(idx + 1, nums, current, ans);
}`,
        },
      },
    ],
  },
  {
    id: 'graphs-bfs-dfs',
    title: 'Trees & Graphs (BFS / DFS)',
    category: 'Graphs & Trees',
    badge: 'Level-by-Level vs Deep Dive',
    shortDesc: 'Traverse networks, grids, and trees using a Queue (BFS for shortest path) or Stack/Recursion (DFS for connectivity).',
    iconName: 'Network',
    overviewSummary:
      'Graphs model anything connected: road maps, social networks, 2D grids, and prerequisite chains. You only need two master traversal engines: BFS (Breadth-First Search) expands outward like ripples in a pond to find the shortest path in unweighted graphs; DFS (Depth-First Search) plunges deep down one path before backtracking.',
    variants: [
      {
        id: 'bfs-shortest-path',
        name: 'BFS (Queue) & Topological Sort',
        subtitle: 'Explore nodes layer-by-layer (distance 0, 1, 2...) using a FIFO Queue to guarantee shortest unweighted paths',
        tag: 'Shortest Unweighted Path',
        timeComplexity: 'O(V + E) (Vertices + Edges)',
        spaceComplexity: 'O(V) Queue & Visited array',
        eli10Analogy:
          'Imagine dropping a pebble into a pond: the ripple reaches everything 1 foot away first, then 2 feet away, then 3 feet away! That is BFS (Breadth-First Search). Because it checks all neighbors at distance 1 before ANY neighbor at distance 2, the very first time the ripple touches your destination, it is 100% guaranteed to be the shortest path!',
        confidenceCheck: {
          question: 'You want the minimum number of steps to escape a 2D grid maze where every step costs 1 second. Should you use BFS or DFS?',
          options: [
            { id: 'a', text: 'BFS (Queue)! Because BFS explores level-by-level (distance 1, 2, 3...), the first time it hits the exit is guaranteed to be the shortest path!', correct: true },
            { id: 'b', text: 'DFS, because recursion always finds the shortest path first.', correct: false },
          ],
          explanation: 'DFS might wander down a 1,000-step winding corridor before finding a 3-step shortcut. BFS always finds the 3-step shortcut first!',
        },
        practiceProblems: [
          { title: 'Number of Islands', platform: 'LeetCode 200', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-islands/' },
          { title: 'Rotting Oranges (Multi-Source BFS)', platform: 'LeetCode 994', difficulty: 'Medium', url: 'https://leetcode.com/problems/rotting-oranges/' },
          { title: 'Course Schedule (Topological Sort)', platform: 'LeetCode 207', difficulty: 'Medium', url: 'https://leetcode.com/problems/course-schedule/' },
          { title: 'Labyrinth', platform: 'CSES 1193', difficulty: 'Medium', url: 'https://cses.fi/problemset/task/1193' },
        ],
        howItWorks: {
          headline: 'Push start node(s) into a FIFO Queue, mark visited immediately upon pushing, and expand layer by layer.',
          mentalModel:
            'A Queue works like a grocery checkout line (First-In, First-Out). Distance-0 nodes stand at the front; as each one leaves the line, it invites its unvisited Distance-1 neighbors to join the back of the line.',
          invariant:
            'At any moment during BFS, the Queue contains nodes of at most two consecutive distance levels `d` and `d + 1`, with all level `d` nodes ahead of level `d + 1` nodes.',
          bruteForceComparison: {
            bruteForce: {
              title: 'DFS Trying Every Possible Path',
              complexity: 'Time: O(4^(R×C)) on a grid without visited pruning',
              description: 'Re-exploring grid cells at suboptimal distances.',
              operationsFor100k: 'Exponential → TLE!',
            },
            optimal: {
              title: 'BFS with Visited Check on Push',
              complexity: 'Time: O(V + E) | Space: O(V)',
              description: 'Each node enters the Queue at most ONCE, and each edge is inspected at most once.',
              operationsFor100k: 'Linear in nodes + edges → Instant AC!',
            },
          },
          workflowSteps: [
            { step: '1. Push Start Node(s) & Mark Visited', detail: 'Push source (or all sources for Multi-Source BFS like Rotting Oranges) into `queue` and set `dist[src] = 0`.' },
            { step: '2. Pop Front of Queue', detail: 'While `!q.empty()`, pop `u = q.front()`.' },
            { step: '3. Push Unvisited Neighbors', detail: 'For each neighbor `v` of `u`: if `dist[v] == -1`, set `dist[v] = dist[u] + 1` and `q.push(v)`.' },
          ],
        },
        whenToApply: {
          prerequisites: [
            { title: 'Unweighted Edges (All Steps Cost 1)', desc: 'Every move or edge has equal weight (1 step, 1 minute, 1 word transformation).' },
          ],
          constraintSignals: [
            { constraint: '"Minimum steps / Shortest path in grid / Level order"', meaning: 'Whenever edges have weight 1, use BFS (not Dijkstra, which adds a log V heap factor!).', verdict: 'BFS Signal' },
          ],
          whenNotToApply: [
            {
              trap: 'Edges Have Different Positive Weights (e.g., Road lengths 5km, 12km, 1km)',
              whyItFails: 'A path with 2 edges of weight 100 (cost 200) is worse than 5 edges of weight 1 (cost 5). Plain BFS counts edges, not edge weights!',
              insteadUse: "Dijkstra's Algorithm (Priority Queue) or 0-1 BFS (Deque for weights 0 and 1).",
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Every minute, any fresh orange adjacent to a rotten orange becomes rotten. Return minimum minutes..."',
            signalType: 'Multi-Source BFS',
            translation: 'Push ALL initially rotten oranges into the Queue at t = 0 before starting the BFS loop!',
            example: 'Rotting Oranges / 01 Matrix / Walls and Gates',
          },
          {
            phrase: '"To take course A you must first take course B. Return true if you can finish all courses..."',
            signalType: "Kahn's Topological Sort (BFS + Indegree)",
            translation: 'Count `indegree[v]` for each node. Push all nodes with `indegree == 0` into Queue; when popping `u`, decrement `indegree[v]--` and push if it hits 0!',
            example: 'Course Schedule I & II / Alien Dictionary',
          },
        ],
        templates: {
          cpp: `// Shortest Path BFS Template (C++)
// Time: O(V + E) | Space: O(V)
vector<int> bfsShortestPath(int n, const vector<vector<int>>& adj, int startNode) {
    vector<int> dist(n, -1);
    queue<int> q;

    dist[startNode] = 0; // Mark visited BEFORE or AT push time!
    q.push(startNode);

    while (!q.empty()) {
        int u = q.front();
        q.pop();

        for (int v : adj[u]) {
            if (dist[v] == -1) { // Not visited yet
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    return dist;
}`,
          rust: `// Shortest Path BFS Template (Rust)
// Time: O(V + E) | Space: O(V)
use std::collections::VecDeque;

fn bfs_shortest_path(n: usize, adj: &[Vec<usize>], start: usize) -> Vec<i32> {
    let mut dist = vec![-1i32; n];
    let mut q = VecDeque::new();

    dist[start] = 0; // Mark visited right when pushing!
    q.push_back(start);

    while let Some(u) = q.pop_front() {
        for &v in &adj[u] {
            if dist[v] == -1 {
                dist[v] = dist[u] + 1;
                q.push_back(v);
            }
        }
    }
    dist
}`,
          python: `# Shortest Path BFS Template (Python)
from collections import deque

def bfs_shortest_path(n: int, adj: list[list[int]], start_node: int) -> list[int]:
    dist = [-1] * n
    dist[start_node] = 0
    q = deque([start_node])

    while q:
        u = q.popleft()
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                q.append(v)
    return dist`,
          java: `// Shortest Path BFS Template (Java)
public int[] bfsShortestPath(int n, List<List<Integer>> adj, int startNode) {
    int[] dist = new int[n];
    Arrays.fill(dist, -1);
    Queue<Integer> q = new ArrayDeque<>();

    dist[startNode] = 0;
    q.offer(startNode);

    while (!q.isEmpty()) {
        int u = q.poll();
        for (int v : adj.get(u)) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.offer(v);
            }
        }
    }
    return dist;
}`,
        },
      },
      DFS_TREES_CYCLES_VARIANT,
    ],
  },
  {
    id: 'dijkstra-union-find',
    title: 'Dijkstra & Union-Find (DSU)',
    category: 'Graphs & Trees',
    badge: 'Weighted Paths & Components',
    shortDesc: 'Find shortest paths in weighted graphs with Dijkstra, or merge connected components in O(α(N)) with Disjoint Set Union.',
    iconName: 'Share2',
    overviewSummary:
      'When graph edges have different positive weights (like road distances or flight prices), replace the FIFO Queue of BFS with a Min-Heap Priority Queue—that is Dijkstra’s Algorithm! And when edges are added dynamically and you need to check if two nodes are in the same connected group, Disjoint Set Union (Union-Find) answers in near-constant O(1) time.',
    variants: [
      {
        id: 'dsu-union-find',
        name: 'Disjoint Set Union (Union-Find) & Dijkstra',
        subtitle: 'Group elements into connected components with Path Compression in O(1), or relax weighted edges via Min-Heap',
        tag: 'Dynamic Connectivity',
        timeComplexity: 'DSU: O(α(N)) ≈ O(1) | Dijkstra: O(E log V)',
        spaceComplexity: 'O(V)',
        eli10Analogy:
          'Imagine 10 people at a party forming friend groups. In Union-Find (DSU), every group picks one "Group Leader" (Root). To check if Alice and Bob are in the same group, you just ask: "Who is Alice’s leader, and who is Bob’s leader?" If they have the same leader, they are already connected! To merge two groups, Leader A simply points to Leader B!',
        confidenceCheck: {
          question: 'You have 100,000 cities and 200,000 roads being built one by one. After each road is added, you must answer "Are City A and City B connected now?" Which structure is fastest?',
          options: [
            { id: 'a', text: 'Disjoint Set Union (Union-Find)! It merges groups and checks connectivity in nearly O(1) time per query.', correct: true },
            { id: 'b', text: 'Running a full O(V + E) BFS from scratch after every single road is added.', correct: false },
          ],
          explanation: 'Running BFS 200,000 times takes 4×10¹⁰ ops (TLE). Union-Find handles all 200,000 road merges in ~0.01 seconds!',
        },
        practiceProblems: [
          { title: 'Number of Provinces', platform: 'LeetCode 547', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-provinces/' },
          { title: 'Redundant Connection', platform: 'LeetCode 684', difficulty: 'Medium', url: 'https://leetcode.com/problems/redundant-connection/' },
          { title: 'Network Delay Time (Dijkstra)', platform: 'LeetCode 743', difficulty: 'Medium', url: 'https://leetcode.com/problems/network-delay-time/' },
          { title: 'Road Construction', platform: 'CSES 1676', difficulty: 'Medium', url: 'https://cses.fi/problemset/task/1676' },
        ],
        howItWorks: {
          headline: 'Path Compression flattens the leader tree so every `find(x)` points directly to the root.',
          mentalModel:
            'In DSU, initially `parent[i] = i` (everyone is their own boss). When `find(x)` walks up the chain to find the ultimate boss, the one-liner `parent[x] = find(parent[x])` rewires `x` directly to the top boss so future lookups take 1 hop!',
          invariant:
            'Two nodes `u` and `v` belong to the same connected component if and only if `find(u) == find(v)`. Adding an edge between `u` and `v` when `find(u) == find(v)` creates a cycle!',
          bruteForceComparison: {
            bruteForce: {
              title: 'Repeated BFS/DFS Per Query',
              complexity: 'Time: O(Q × (V + E))',
              description: 'Re-traversing the graph on every connectivity query.',
              operationsFor100k: '10¹⁰ ops → TLE!',
            },
            optimal: {
              title: 'DSU with Path Compression & Union by Size',
              complexity: 'Time: O(Q × α(V)) ≈ O(Q) | Space: O(V)',
              description: 'Inverse Ackermann function α(V) is ≤ 4 for all practical inputs in the universe!',
              operationsFor100k: '~200,000 ops → 0.005s AC!',
            },
          },
          workflowSteps: [
            { step: '1. Initialize parent[i] = i and size[i] = 1', detail: 'Start with N separate components.' },
            { step: '2. Find Root with Path Compression', detail: 'In `find(x)`: if `parent[x] == x` return `x`; else return `parent[x] = find(parent[x])`.' },
            { step: '3. Union by Size', detail: 'Find roots `ra = find(a)` and `rb = find(b)`. If equal, they are already connected! Otherwise attach the smaller tree under the larger tree.' },
          ],
        },
        whenToApply: {
          prerequisites: [
            { title: 'Dynamic Edge Additions / Undirected Cycle Detection / MST', desc: 'Edges are added incrementally, or you are building a Minimum Spanning Tree (Kruskal’s Algorithm).' },
          ],
          constraintSignals: [
            { constraint: 'Q ≤ 10⁵ Connectivity Queries or Edge Merges', meaning: 'Immediate signal for DSU.', verdict: 'DSU Signal' },
          ],
          whenNotToApply: [
            {
              trap: 'Edges Are Frequently DELETED',
              whyItFails: 'Standard DSU only supports merging (`union`), not splitting components apart. (Tip: Reverse time and turn edge deletions into edge additions!)',
              insteadUse: 'Offline Reverse-Time DSU.',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Return an edge that can be removed so that the resulting graph is a tree of N nodes (cycle detection)..."',
            signalType: 'Undirected Cycle Detection',
            translation: 'Process edges one by one. The first edge `(u, v)` where `find(u) == find(v)` is the redundant edge completing a cycle!',
            example: 'Redundant Connection',
          },
          {
            phrase: '"Find the minimum time/cost for a signal to reach all nodes in a weighted network (non-negative weights)..."',
            signalType: "Dijkstra's Min-Heap Shortest Path",
            translation: 'Use a Min-Heap (`BinaryHeap<Reverse<...>>` in Rust, `heapq` in Python, `PriorityQueue` in Java) storing `(dist, u)`. Skip stale entries where `d > dist[u]`.',
            example: 'Network Delay Time / Cheapest Flights',
          },
        ],
        templates: {
          cpp: `// Disjoint Set Union (DSU / Union-Find) Template (C++)
struct DSU {
    vector<int> parent, sz;
    int components;

    DSU(int n) : parent(n), sz(n, 1), components(n) {
        iota(parent.begin(), parent.end(), 0);
    }
    int find(int x) {
        return parent[x] == x ? x : parent[x] = find(parent[x]); // Path compression
    }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false; // Already in same component!
        if (sz[a] < sz[b]) swap(a, b);
        parent[b] = a;
        sz[a] += sz[b];
        components--;
        return true;
    }
};`,
          rust: `// Disjoint Set Union (DSU / Union-Find) Template (Rust)
struct Dsu {
    parent: Vec<usize>,
    sz: Vec<usize>,
    components: usize,
}

impl Dsu {
    fn new(n: usize) -> Self {
        Self { parent: (0..n).collect(), sz: vec![1; n], components: n }
    }
    fn find(&mut self, x: usize) -> usize {
        if self.parent[x] != x {
            self.parent[x] = self.find(self.parent[x]); // Path compression
        }
        self.parent[x]
    }
    fn unite(&mut self, a: usize, b: usize) -> bool {
        let (mut ra, mut rb) = (self.find(a), self.find(b));
        if ra == rb { return false; } // Already connected!
        if self.sz[ra] < self.sz[rb] { std::mem::swap(&mut ra, &mut rb); }
        self.parent[rb] = ra;
        self.sz[ra] += self.sz[rb];
        self.components -= 1;
        true
    }
}`,
          python: `# Disjoint Set Union (DSU / Union-Find) Template (Python)
class DSU:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.sz = [1] * n
        self.components = n

    def find(self, x: int) -> int:
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # Path compression
        return self.parent[x]

    def unite(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.sz[ra] < self.sz[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.sz[ra] += self.sz[rb]
        self.components -= 1
        return True`,
          java: `// Disjoint Set Union (DSU) Template (Java)
class DSU {
    int[] parent, sz;
    int components;
    public DSU(int n) {
        parent = new int[n]; sz = new int[n]; components = n;
        for (int i = 0; i < n; i++) { parent[i] = i; sz[i] = 1; }
    }
    public int find(int x) {
        return parent[x] == x ? x : (parent[x] = find(parent[x]));
    }
    public boolean unite(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        if (sz[ra] < sz[rb]) { int t = ra; ra = rb; rb = t; }
        parent[rb] = ra; sz[ra] += sz[rb]; components--;
        return true;
    }
}`,
        },
      },
      DIJKSTRA_VARIANT,
    ],
  },
  {
    id: 'dynamic-programming',
    title: 'Dynamic Programming (DP)',
    category: 'DP, Recursion & Math',
    badge: 'Remembering Past Answers',
    shortDesc: 'Break complex optimization/counting problems into overlapping subproblems and cache each answer in a table.',
    iconName: 'Boxes',
    overviewSummary:
      'Dynamic Programming is NOT magic—it is literally just "Recursion + a Notebook (Cache) so you never solve the same subproblem twice!" Whenever a greedy choice might fail in the future and N is too large for 2ᴺ backtracking, DP finds the guaranteed optimal answer in polynomial time.',
    variants: [
      {
        id: 'dp-1d-knapsack',
        name: '1D DP & Knapsack (Take vs. Skip)',
        subtitle: 'Define dp[i] as the best answer for prefix [0..i] using transitions from earlier states (like dp[i-1] and dp[i-2])',
        tag: 'Core DP Blueprint',
        timeComplexity: 'O(N) for 1D DP, O(N × W) for Knapsack',
        spaceComplexity: 'O(N) (often optimizable to O(1))',
        eli10Analogy:
          'Imagine climbing a staircase where you can take 1 step or 2 steps at a time. How many ways can you reach Step #5? Well, your very last jump had to come from either Step #4 (a 1-step jump) or Step #3 (a 2-step jump)! So `Ways(Step 5) = Ways(Step 4) + Ways(Step 3)`. Instead of re-calculating `Ways(Step 3)` a million times, you just write the number on each stair with chalk as you walk up from Step 1!',
        confidenceCheck: {
          question: 'In the "House Robber" problem (you cannot rob two adjacent houses), what are your two choices at House `i` with value `val[i]`?',
          options: [
            { id: 'a', text: 'Either SKIP House i (keep best from dp[i-1]) OR ROB House i (take val[i] + best from dp[i-2]!). So dp[i] = max(dp[i-1], val[i] + dp[i-2]).', correct: true },
            { id: 'b', text: 'Always rob the first house you see.', correct: false },
          ],
          explanation: 'You just derived one of the most famous DP recurrence relations in computer science!',
        },
        practiceProblems: [
          { title: 'House Robber', platform: 'LeetCode 198', difficulty: 'Medium', url: 'https://leetcode.com/problems/house-robber/' },
          { title: 'Coin Change', platform: 'LeetCode 322', difficulty: 'Medium', url: 'https://leetcode.com/problems/coin-change/' },
          { title: 'Partition Equal Subset Sum (0/1 Knapsack)', platform: 'LeetCode 416', difficulty: 'Medium', url: 'https://leetcode.com/problems/partition-equal-subset-sum/' },
          { title: 'Minimizing Coins', platform: 'CSES 1634', difficulty: 'Easy', url: 'https://cses.fi/problemset/task/1634' },
        ],
        howItWorks: {
          headline: 'Every DP problem boils down to 3 questions: What is my STATE, what is my TRANSITION, and what is my BASE CASE?',
          mentalModel:
            '1. State: What parameters uniquely identify a subproblem? (e.g., index `i`, remaining capacity `w`).\n2. Transition: Which choice at state `i` gives the best result from smaller states?\n3. Base Case: What is the answer for `i = 0`?',
          invariant:
            'When computing `dp[i]` in bottom-up order, all smaller states `dp[0 ... i - 1]` have already been optimally solved and locked in.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Plain Recursion Without Memoization',
              complexity: 'Time: O(2ᴺ) | Space: O(N)',
              description: 'Re-solves `solve(i - 2)`, `solve(i - 3)` exponentially many times in a branching tree.',
              operationsFor100k: '2¹⁰⁰ ops → Universe ends before completion!',
            },
            optimal: {
              title: 'Dynamic Programming (Memoized / Tabulated)',
              complexity: 'Time: O(N) | Space: O(N) or O(1)',
              description: 'There are only N unique states `0 .. N-1`, and each state does O(1) work!',
              operationsFor100k: '100,000 additions → 0.001s AC!',
            },
          },
          workflowSteps: [
            { step: '1. Define State Meaning in Plain English', detail: 'Write a comment: `// dp[i] = max money we can rob from houses[0 .. i]`.' },
            { step: '2. Set Base Cases', detail: '`dp[0] = nums[0]`, `dp[1] = max(nums[0], nums[1])`.' },
            { step: '3. Fill Table from Smallest to Largest', detail: 'For `i = 2` to `N - 1`: `dp[i] = max(dp[i - 1], nums[i] + dp[i - 2])`.' },
          ],
        },
        whenToApply: {
          prerequisites: [
            { title: 'Optimal Substructure + Overlapping Subproblems', desc: 'The optimal answer to a big problem is built from optimal answers to smaller subproblems, and recursive branches hit the same states repeatedly.' },
          ],
          constraintSignals: [
            { constraint: '"Maximum/Minimum cost or Number of ways modulo 10⁹+7"', meaning: 'Whenever a problem asks to count ways modulo 10⁹+7, it is 99% Dynamic Programming!', verdict: 'Modulo 10⁹+7 Signal' },
          ],
          whenNotToApply: [
            {
              trap: 'A Simple Greedy Choice Works (e.g., Unweighted Interval Scheduling)',
              whyItFails: 'DP is still correct, but if O(N) Greedy works, O(N²) DP may be too slow or use unnecessary memory.',
              insteadUse: 'Test a small counterexample first to see if Greedy fails; if Greedy fails, use DP!',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Return the number of ways to... Since the answer may be very large, return it modulo 10⁹ + 7."',
            signalType: 'Counting Ways DP',
            translation: 'Replace `max(...)` in the transition with `(waysA + waysB) % 1_000_000_007`!',
            example: 'Climbing Stairs / Decode Ways / Dice Combinations',
          },
          {
            phrase: '"Fewest number of coins needed to make up amount X / Can you partition array into two subsets with equal sum..."',
            signalType: 'Knapsack DP',
            translation: 'State is `dp[amount]`. Transition: `dp[a] = min(dp[a], 1 + dp[a - coin])`.',
            example: 'Coin Change / Partition Equal Subset Sum',
          },
        ],
        templates: {
          cpp: `// 1D DP Template: House Robber / Max Non-Adjacent Sum (C++)
// Time: O(N) | Space: O(N) (can also use just 2 variables for O(1) space!)
long long maxNonAdjacentSum(const vector<int>& nums) {
    int n = nums.size();
    if (n == 0) return 0;
    if (n == 1) return nums[0];

    vector<long long> dp(n, 0);
    dp[0] = nums[0];
    dp[1] = max(nums[0], nums[1]);

    for (int i = 2; i < n; i++) {
        // Choice 1: Skip house i -> dp[i - 1]
        // Choice 2: Take house i -> nums[i] + dp[i - 2]
        dp[i] = max(dp[i - 1], (long long)nums[i] + dp[i - 2]);
    }
    return dp[n - 1];
}`,
          rust: `// 1D DP Template: House Robber / Max Non-Adjacent Sum (Rust)
// Time: O(N) | Space: O(N) (or O(1) using two variables)
fn max_non_adjacent_sum(nums: &[i32]) -> i64 {
    let n = nums.len();
    if n == 0 { return 0; }
    if n == 1 { return nums[0] as i64; }

    let mut dp = vec![0i64; n];
    dp[0] = nums[0] as i64;
    dp[1] = (nums[0].max(nums[1])) as i64;

    for i in 2..n {
        // Choice 1: Skip house i -> dp[i - 1]
        // Choice 2: Rob house i  -> nums[i] + dp[i - 2]
        dp[i] = dp[i - 1].max(nums[i] as i64 + dp[i - 2]);
    }
    dp[n - 1]
}`,
          python: `# 1D DP Template: House Robber / Max Non-Adjacent Sum (Python)
def max_non_adjacent_sum(nums: list[int]) -> int:
    if not nums:
        return 0
    if len(nums) == 1:
        return nums[0]

    dp = [0] * len(nums)
    dp[0] = nums[0]
    dp[1] = max(nums[0], nums[1])

    for i in range(2, len(nums)):
        dp[i] = max(dp[i - 1], nums[i] + dp[i - 2])

    return dp[-1]`,
          java: `// 1D DP Template (Java)
public long maxNonAdjacentSum(int[] nums) {
    int n = nums.length;
    if (n == 0) return 0;
    if (n == 1) return nums[0];

    long[] dp = new long[n];
    dp[0] = nums[0];
    dp[1] = Math.max(nums[0], nums[1]);

    for (int i = 2; i < n; i++) {
        dp[i] = Math.max(dp[i - 1], nums[i] + dp[i - 2]);
    }
    return dp[n - 1];
}`,
        },
      },
      DP_2D_KNAPSACK_LCS_VARIANT,
    ],
  },
  {
    id: 'bit-manipulation-math',
    title: 'Bit Manipulation & Math',
    category: 'DP, Recursion & Math',
    badge: 'Hardware-Speed Tricks',
    shortDesc: 'Use bitwise XOR cancellation, bitmasks, Sieve of Eratosthenes, and O(log N) modular exponentiation.',
    iconName: 'Binary',
    overviewSummary:
      'Bitwise operators (&, |, ^, <<, >>) operate directly on the binary switches inside CPU registers in a single clock cycle. Mastering 3 simple rules—XOR self-cancellation (x ^ x = 0), clearing the lowest set bit (x & (x - 1)), and Sieve prime precomputation—solves seemingly impossible O(1)-space puzzles.',
    variants: [
      {
        id: 'xor-and-bitmasks',
        name: 'XOR Cancellation & Bit Tricks',
        subtitle: 'Use x ^ x == 0 and x ^ 0 == x to cancel pairs in O(1) space, or x & (x - 1) to strip set bits',
        tag: 'O(1) Space Magic',
        timeComplexity: 'O(N) time',
        spaceComplexity: 'O(1) space',
        eli10Analogy:
          'Think of the XOR (`^`) operator as a light switch toggle: if two people flip the same light switch (one turns it ON, the second turns it OFF), the switch ends up back where it started! Even if 1,000 pairs of people flip switches in any scrambled order, every pair cancels itself out completely—leaving ONLY the switch flipped by the single person who came alone!',
        confidenceCheck: {
          question: 'Since `x ^ x = 0` and `0 ^ y = y`, what does `7 ^ 3 ^ 7` evaluate to without doing any binary math?',
          options: [
            { id: 'a', text: '3! Because the two 7s cancel each other out (`7 ^ 7 = 0`), leaving `0 ^ 3 = 3`!', correct: true },
            { id: 'b', text: '17', correct: false },
          ],
          explanation: 'Order does not matter in XOR (`a ^ b ^ a == (a ^ a) ^ b == 0 ^ b == b`)! That is why XOR finds the single unique number in O(1) memory.',
        },
        practiceProblems: [
          { title: 'Single Number', platform: 'LeetCode 136', difficulty: 'Easy', url: 'https://leetcode.com/problems/single-number/' },
          { title: 'Number of 1 Bits (Brian Kernighan)', platform: 'LeetCode 191', difficulty: 'Easy', url: 'https://leetcode.com/problems/number-of-1-bits/' },
          { title: 'Counting Bits', platform: 'LeetCode 338', difficulty: 'Easy', url: 'https://leetcode.com/problems/counting-bits/' },
        ],
        howItWorks: {
          headline: 'Three golden identities: `x ^ x = 0`, `x & (x - 1)` clears the lowest 1-bit, and `(x >> k) & 1` reads bit k.',
          mentalModel:
            '1. XOR (`^`) is addition modulo 2 without carries: identical numbers annihilate each other to 0.\n2. `x & (x - 1)` turns off the rightmost 1-bit of `x` in 1 step (and `x > 0 && (x & (x - 1)) == 0` checks if `x` is a power of 2!).',
          invariant:
            'After XORing `arr[0 ... i]`, `runningXor` holds the exact bitwise parity (odd vs even count) of every bit position across the prefix.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Hash Map Frequency Counter',
              complexity: 'Time: O(N) | Space: O(N)',
              description: 'Uses O(N) heap memory to count occurrences of every number.',
              operationsFor100k: 'O(N) extra memory (fails strict O(1) space)',
            },
            optimal: {
              title: 'XOR Accumulator (`ans ^= x`)',
              complexity: 'Time: O(N) | Space: O(1)',
              description: 'Uses a single integer variable `ans = 0`. Every duplicate pair cancels out to 0.',
              operationsFor100k: '1 CPU register (0 heap memory!)',
            },
          },
          workflowSteps: [
            { step: '1. Initialize `xorSum = 0`', detail: '0 is the identity element for XOR (`0 ^ x == x`).' },
            { step: '2. XOR Every Element `xorSum ^= x`', detail: 'All duplicate pairs cancel each other out regardless of how far apart they are.' },
            { step: '3. Return `xorSum`', detail: 'The surviving value is the unique element that appeared an odd number of times!' },
          ],
        },
        whenToApply: {
          prerequisites: [
            { title: 'Pair Cancellation / Parity / Power-of-2 / Subset Bitmasks', desc: 'Every element appears twice except one, or you are representing subsets of N ≤ 20 items as an integer bitmask `0 .. (1 << N) - 1`.' },
          ],
          constraintSignals: [
            { constraint: '"Linear runtime complexity and use only constant O(1) extra space"', meaning: 'Combined with duplicates/missing numbers, this points directly to XOR!', verdict: 'XOR Signal' },
          ],
          whenNotToApply: [
            {
              trap: 'Duplicates Appear 3 Times Instead of 2 Times',
              whyItFails: '`x ^ x ^ x = x`, so triples do NOT cancel to 0 with simple XOR! Instead, count bits at each of the 32 positions modulo 3.',
              insteadUse: 'Bitwise Sum Modulo 3 (Single Number II).',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Every element appears twice except for one. Find that single one in O(N) time and O(1) space..."',
            signalType: 'XOR Self-Cancellation',
            translation: 'XOR all elements together (`ans ^= x`).',
            example: 'Single Number / Missing Number',
          },
          {
            phrase: '"Check if n is a power of two / Count the number of set 1-bits..."',
            signalType: "Brian Kernighan's Bit Trick",
            translation: 'A positive integer `n` is a power of 2 iff `(n & (n - 1)) == 0`.',
            example: 'Power of Two / Number of 1 Bits',
          },
        ],
        templates: {
          cpp: `// Bit Manipulation Essentials Template (C++)
int findSingleUnique(const vector<int>& nums) {
    int xorSum = 0;
    for (int x : nums) {
        xorSum ^= x; // Pairs cancel out: a ^ a == 0
    }
    return xorSum;
}

// Count set 1-bits using Brian Kernighan's trick
int countSetBits(unsigned int n) {
    int count = 0;
    while (n > 0) {
        n &= (n - 1); // Clears the lowest set 1-bit!
        count++;
    }
    return count;
}`,
          rust: `// Bit Manipulation Essentials Template (Rust)
fn find_single_unique(nums: &[i32]) -> i32 {
    nums.iter().fold(0, |acc, &x| acc ^ x) // Pairs cancel: a ^ a == 0
}

// Count set 1-bits via Brian Kernighan's trick (or built-in n.count_ones()!)
fn count_set_bits(mut n: u32) -> u32 {
    let mut count = 0;
    while n > 0 {
        n &= n - 1; // Clears the lowest set 1-bit!
        count += 1;
    }
    count
}`,
          python: `# Bit Manipulation Essentials Template (Python)
def find_single_unique(nums: list[int]) -> int:
    xor_sum = 0
    for x in nums:
        xor_sum ^= x
    return xor_sum

def count_set_bits(n: int) -> int:
    count = 0
    while n > 0:
        n &= (n - 1)  # Clears lowest set 1-bit
        count += 1
    return count`,
          java: `// Bit Manipulation Essentials Template (Java)
public int findSingleUnique(int[] nums) {
    int xorSum = 0;
    for (int x : nums) {
        xorSum ^= x;
    }
    return xorSum;
}`,
        },
      },
      NUMBER_THEORY_VARIANT,
    ],
  },
];
