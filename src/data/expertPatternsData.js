// Expert & Missing Core CP Sub-Patterns + 4 New Approach Families (Heaps, Sorting/D&C, Range Trees, String Algos)

export const MONOTONIC_DEQUE_VARIANT = {
  id: 'monotonic-deque',
  name: 'Sliding Window Max (Monotonic Deque)',
  subtitle: 'Track the maximum (or minimum) of every length-K window in O(N) using a double-ended queue',
  tag: 'Deque Power-Up',
  timeComplexity: 'O(N) amortized (each index pushed & popped once)',
  spaceComplexity: 'O(K) deque space',
  eli10Analogy:
    'Imagine picking the tallest person in every rolling group of 3 people walking past a camera. If a 6-foot-5 giant walks in behind a 5-foot-4 person, can that shorter earlier person EVER be the tallest in this window or any future window? NO! Because the giant is both TALLER and NEWER (will stay in the window longer)! So you immediately kick every shorter person out of the back of the queue!',
  confidenceCheck: {
    question: 'Why does Sliding Window Maximum use a Deque (Double-Ended Queue) instead of a plain Stack?',
    options: [
      { id: 'a', text: 'Because we pop dominated smaller elements from the BACK, AND we pop expired out-of-window indices (idx <= R - K) from the FRONT—both in O(1)!', correct: true },
      { id: 'b', text: 'Because a Stack cannot store integers.', correct: false },
    ],
    explanation: 'Front holds the current window’s champion (popped when it slides out of range); Back evicts smaller candidates that can never win!',
  },
  practiceProblems: [
    { title: 'Sliding Window Maximum', platform: 'LeetCode 239', difficulty: 'Hard', url: 'https://leetcode.com/problems/sliding-window-maximum/' },
    { title: 'Shortest Subarray with Sum at Least K', platform: 'LeetCode 862', difficulty: 'Hard', url: 'https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/' },
    { title: 'Jump Game VI', platform: 'LeetCode 1696', difficulty: 'Medium', url: 'https://leetcode.com/problems/jump-game-vi/' },
  ],
  howItWorks: {
    headline: 'Keep candidate indices in decreasing value order; pop expired indices from front and weaker values from back.',
    mentalModel:
      'Think of the Deque as a "Leaderboard of Future Champions." The index at `dq.front()` is ALWAYS the maximum of the current window `[R - K + 1 .. R]`. When a new element `arr[R]` enters, anyone at `dq.back()` with `arr[dq.back()] <= arr[R]` is permanently obsolete and evicted!',
    invariant:
      'Indices inside the Deque are strictly increasing (oldest to newest), while their values `arr[idx]` are strictly decreasing (tallest at `dq.front()`).',
    bruteForceComparison: {
      bruteForce: {
        title: 'Scan All K Elements Each Step (or Heap O(N log N))',
        complexity: 'Time: O(N × K) | Space: O(1)',
        description: 'Re-scanning the whole window of size K to find the max takes 2.5×10⁹ ops when K = 50,000.',
        operationsFor100k: '~2.5×10⁹ ops → TLE!',
      },
      optimal: {
        title: 'Monotonic Deque',
        complexity: 'Time: O(N) | Space: O(K)',
        description: 'Every index enters the back once and leaves (from front or back) at most once → ≤ 2N ops!',
        operationsFor100k: '≤ 200,000 ops → 0.01s AC!',
      },
    },
    workflowSteps: [
      { step: '1. Pop Out-of-Window Index from Front', detail: 'If `!dq.empty() && dq.front() <= R - K`, `dq.pop_front()` because it just slid out of the window.' },
      { step: '2. Evict Weaker Candidates from Back', detail: 'While `!dq.empty() && arr[dq.back()] <= arr[R]`, `dq.pop_back()`.' },
      { step: '3. Push R & Read Champion from Front', detail: '`dq.push_back(R)`. Once `R >= K - 1`, `arr[dq.front()]` is the exact maximum of `[R - K + 1 .. R]`!' },
    ],
  },
  whenToApply: {
    prerequisites: [
      { title: 'Rolling Window Max/Min Query', desc: 'You need the maximum or minimum of every contiguous subarray of size K (where subtraction cannot undo a max).' },
    ],
    constraintSignals: [
      { constraint: '"Maximum/Minimum in every subarray of length K" + N ≤ 10⁵', meaning: 'Classic Monotonic Deque signature for O(N) instead of O(N log N) Heap.', verdict: 'Deque Signal' },
    ],
    whenNotToApply: [
      {
        trap: 'You Need the K-th Largest or Median of Every Window',
        whyItFails: 'A Monotonic Deque discards non-max elements, so it cannot tell you the 2nd largest or median.',
        insteadUse: 'Two Heaps or Ordered Map (`BTreeMap` in Rust / `TreeMap` in Java).',
      },
    ],
  },
  cluesToLookOutFor: [
    {
      phrase: '"Return the max sliding window of size K as it moves from left to right..."',
      signalType: 'Direct Deque Trigger',
      translation: 'Maintain a decreasing Monotonic Deque of indices; pop front if `<= R - K`, pop back while `arr[back] <= arr[R]`.',
      example: 'Sliding Window Maximum (LC 239)',
    },
    {
      phrase: '"DP transition dp[i] = nums[i] + max(dp[i-K ... i-1])..."',
      signalType: 'Deque-Optimized DP',
      translation: 'Instead of an O(K) inner loop inside DP, keep `dp[j]` indices in a Monotonic Deque to turn O(N×K) DP into O(N)!',
      example: 'Jump Game VI / Constrained Subsequence Sum',
    },
  ],
  templates: {
    cpp: `// Sliding Window Maximum via Monotonic Deque (C++)
// Time: O(N) | Space: O(K)
vector<int> maxSlidingWindow(const vector<int>& nums, int K) {
    deque<int> dq; // Stores indices with strictly decreasing nums[idx]
    vector<int> ans;

    for (int R = 0; R < (int)nums.size(); R++) {
        if (!dq.empty() && dq.front() <= R - K) dq.pop_front();
        while (!dq.empty() && nums[dq.back()] <= nums[R]) dq.pop_back();
        dq.push_back(R);

        if (R >= K - 1) ans.push_back(nums[dq.front()]);
    }
    return ans;
}`,
    rust: `// Sliding Window Maximum via Monotonic Deque (Rust)
// Time: O(N) | Space: O(K)
use std::collections::VecDeque;

fn max_sliding_window(nums: &[i32], k: usize) -> Vec<i32> {
    let mut dq: VecDeque<usize> = VecDeque::new(); // Indices with strictly decreasing nums[idx]
    let mut ans = Vec::with_capacity(nums.len().saturating_sub(k) + 1);

    for r in 0..nums.len() {
        if let Some(&front) = dq.front() {
            if r >= k && front <= r - k {
                dq.pop_front();
            }
        }
        while let Some(&back) = dq.back() {
            if nums[back] <= nums[r] { dq.pop_back(); } else { break; }
        }
        dq.push_back(r);

        if r + 1 >= k {
            ans.push(nums[*dq.front().unwrap()]);
        }
    }
    ans
}`,
    python: `# Sliding Window Maximum via Monotonic Deque (Python)
from collections import deque

def max_sliding_window(nums: list[int], k: int) -> list[int]:
    dq = deque()  # Stores indices
    ans = []

    for R, val in enumerate(nums):
        if dq and dq[0] <= R - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= val:
            dq.pop()
        dq.append(R)

        if R >= k - 1:
            ans.append(nums[dq[0]])
    return ans`,
    java: `// Sliding Window Maximum via Monotonic Deque (Java)
public int[] maxSlidingWindow(int[] nums, int K) {
    Deque<Integer> dq = new ArrayDeque<>();
    int[] ans = new int[nums.length - K + 1];

    for (int R = 0; R < nums.length; R++) {
        if (!dq.isEmpty() && dq.peekFirst() <= R - K) dq.pollFirst();
        while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[R]) dq.pollLast();
        dq.offerLast(R);

        if (R >= K - 1) ans[R - K + 1] = nums[dq.peekFirst()];
    }
    return ans;
}`,
  },
};

export const DFS_TREES_CYCLES_VARIANT = {
  id: 'dfs-trees-cycles',
  name: 'DFS: Trees, Connected Components & Cycle Detection',
  subtitle: 'Plunge deep down one branch via Recursion or Stack to explore components, compute Tree DP, or detect directed cycles',
  tag: 'Deep Exploration',
  timeComplexity: 'O(V + E)',
  spaceComplexity: 'O(V) visited + recursion stack',
  eli10Analogy:
    'Imagine exploring a maze with a ball of yarn: you walk straight down one hallway until you hit a dead end, mark the room with chalk so you never revisit it, then follow your yarn backward to the last junction and try the next doorway! On Trees, DFS naturally lets every child report its subtree size or height back up to its parent!',
  confidenceCheck: {
    question: 'In a Directed Graph (one-way arrows), why is a simple boolean `visited[u]` NOT enough to detect a cycle during DFS?',
    options: [
      { id: 'a', text: 'Because meeting a previously finished node on another branch is NOT a cycle! A cycle exists ONLY if you hit a node currently in your active recursion path (State = 1 / "Visiting")!', correct: true },
      { id: 'b', text: 'Because DFS cannot traverse directed graphs.', correct: false },
    ],
    explanation: '3-Color DFS (`0 = Unvisited, 1 = On Current Path, 2 = Finished`) distinguishes true back-edges (cycles!) from harmless cross-edges!',
  },
  practiceProblems: [
    { title: 'Max Area of Island', platform: 'LeetCode 695', difficulty: 'Medium', url: 'https://leetcode.com/problems/max-area-of-island/' },
    { title: 'Diameter of Binary Tree', platform: 'LeetCode 543', difficulty: 'Easy', url: 'https://leetcode.com/problems/diameter-of-binary-tree/' },
    { title: 'Is Graph Bipartite?', platform: 'LeetCode 785', difficulty: 'Medium', url: 'https://leetcode.com/problems/is-graph-bipartite/' },
    { title: 'Building Teams (Bipartite 2-Coloring)', platform: 'CSES 1668', difficulty: 'Medium', url: 'https://cses.fi/problemset/task/1668' },
  ],
  howItWorks: {
    headline: 'Mark visited on entry, recurse on every unvisited neighbor, and combine child results on return (Postorder).',
    mentalModel:
      'DFS has two magical moments per node: **Entry** (going down—great for passing depth or 2-coloring bipartite graphs) and **Exit** (coming back up—great for computing subtree sizes, tree diameter, and postorder Topological Sort!).',
    invariant:
      'Every vertex is entered at most once (`visited[u] = true`), and every edge in `adj[u]` is scanned once, guaranteeing linear O(V + E) runtime.',
    bruteForceComparison: {
      bruteForce: {
        title: 'Recomputing Subtree Properties Per Node',
        complexity: 'Time: O(N²) on Trees',
        description: 'Running a separate traversal from every node to compute its subtree height or sum.',
        operationsFor100k: '10¹⁰ ops → TLE!',
      },
      optimal: {
        title: 'Single-Pass DFS (Bottom-Up Aggregation)',
        complexity: 'Time: O(V + E) | Space: O(V)',
        description: 'Each child returns its subtree info to its parent in a single linear traversal.',
        operationsFor100k: '100,000 calls → 0.01s AC!',
      },
    },
    workflowSteps: [
      { step: '1. Mark Node State on Entry', detail: 'Set `state[u] = 1` (visiting) or `visited[u] = true`.' },
      { step: '2. Recurse on Neighbors', detail: 'For each `v` in `adj[u]`: skip parent (in undirected trees), detect cycle if `state[v] == 1`, or recurse `dfs(v)`.' },
      { step: '3. Aggregate & Finalize on Exit', detail: 'Combine results returned from children (e.g., `subtreeSize[u] += subtreeSize[v]`) and mark `state[u] = 2` (done).' },
    ],
  },
  whenToApply: {
    prerequisites: [
      { title: 'Connectivity, Cycles, Tree Subtrees, or 2-Coloring', desc: 'You need to visit every reachable node, check if a graph is bipartite (2-colorable), detect directed cycles, or aggregate subtree values on a tree.' },
    ],
    constraintSignals: [
      { constraint: 'Tree with N ≤ 2×10⁵ Nodes or Graph with V + E ≤ 2×10⁵', meaning: 'Single O(V + E) DFS pass. (Tip: In Python, call `sys.setrecursionlimit(300000)`!)', verdict: 'DFS Signal' },
    ],
    whenNotToApply: [
      {
        trap: 'Shortest Path in an Unweighted Graph/Maze',
        whyItFails: 'DFS dives blindly down one long corridor instead of checking nearby 1-hop shortcuts first.',
        insteadUse: 'BFS (FIFO Queue) for unweighted shortest paths.',
      },
    ],
  },
  cluesToLookOutFor: [
    {
      phrase: '"Divide people into two groups so that no two enemies are in the same group..."',
      signalType: 'Bipartite 2-Coloring DFS',
      translation: 'Assign color `0` or `1` to each node; whenever an edge connects two nodes of the SAME color, return false (odd cycle found)!',
      example: 'Is Graph Bipartite? / Possible Bipartition',
    },
    {
      phrase: '"Find the longest path between any two nodes in a tree (Diameter) or subtree sums..."',
      signalType: 'Postorder Tree DFS',
      translation: 'At each node, get `leftHeight` and `rightHeight` from recursive DFS, update `diameter = max(diameter, left + right)`, and return `1 + max(left, right)`.',
      example: 'Diameter of Binary Tree / Subordinates (CSES)',
    },
  ],
  templates: {
    cpp: `// 3-Color Directed Cycle Detection & DFS Template (C++)
// state: 0 = unvisited, 1 = on active path (visiting), 2 = finished
bool hasCycleDFS(int u, const vector<vector<int>>& adj, vector<int>& state) {
    state[u] = 1; // Mark currently on recursion stack
    for (int v : adj[u]) {
        if (state[v] == 1) return true;  // Back-edge to active ancestor -> CYCLE!
        if (state[v] == 0 && hasCycleDFS(v, adj, state)) return true;
    }
    state[u] = 2; // Completely explored
    return false;
}`,
    rust: `// 3-Color Directed Cycle Detection & DFS Template (Rust)
// state: 0 = unvisited, 1 = on active path (visiting), 2 = finished
fn has_cycle_dfs(u: usize, adj: &[Vec<usize>], state: &mut [u8]) -> bool {
    state[u] = 1; // Mark currently on recursion stack
    for &v in &adj[u] {
        if state[v] == 1 {
            return true; // Back-edge to active ancestor -> CYCLE!
        }
        if state[v] == 0 && has_cycle_dfs(v, adj, state) {
            return true;
        }
    }
    state[u] = 2; // Completely explored
    false
}`,
    python: `# 3-Color Directed Cycle Detection & DFS Template (Python)
import sys
sys.setrecursionlimit(300000)

def has_cycle_dfs(u: int, adj: list[list[int]], state: list[int]) -> bool:
    state[u] = 1  # Visiting (on active recursion stack)
    for v in adj[u]:
        if state[v] == 1:
            return True  # Cycle found!
        if state[v] == 0 and has_cycle_dfs(v, adj, state):
            return True
    state[u] = 2  # Finished
    return False`,
    java: `// 3-Color Directed Cycle Detection & DFS Template (Java)
public boolean hasCycleDFS(int u, List<List<Integer>> adj, int[] state) {
    state[u] = 1; // Visiting
    for (int v : adj.get(u)) {
        if (state[v] == 1) return true;
        if (state[v] == 0 && hasCycleDFS(v, adj, state)) return true;
    }
    state[u] = 2; // Done
    return false;
}`,
  },
};

export const DIJKSTRA_VARIANT = {
  id: 'dijkstra-shortest-path',
  name: "Dijkstra's Shortest Path (Min-Heap)",
  subtitle: 'Find minimum-cost paths in graphs with non-negative edge weights by always settling the closest unvisited node first',
  tag: 'Weighted Shortest Path',
  timeComplexity: 'O((V + E) log V) with Min-Heap',
  spaceComplexity: 'O(V + E)',
  eli10Analogy:
    'Imagine water flowing through a pipe network where each pipe has a different length in minutes. Instead of counting how many junctions you passed (BFS), you always pay attention to whichever city the water reaches EARLIEST next (Min-Heap)! The very moment water arrives at a city for the first time, since all remaining pipes take positive time, no future detour can EVER arrive faster!',
  confidenceCheck: {
    question: 'Why does Dijkstra’s Algorithm break if a graph has NEGATIVE edge weights (e.g., an edge of weight -50)?',
    options: [
      { id: 'a', text: 'Because Dijkstra permanently locks in the closest node assuming extra edges can only ADD distance—a negative edge later could make a "longer" path suddenly cheaper! (Use Bellman-Ford for negative edges!)', correct: true },
      { id: 'b', text: 'Because Min-Heaps cannot store negative numbers.', correct: false },
    ],
    explanation: 'Non-negative weights guarantee that distances only grow along a path. With negative weights, use Bellman-Ford (O(VE)) or Floyd-Warshall (O(V³))!',
  },
  practiceProblems: [
    { title: 'Network Delay Time', platform: 'LeetCode 743', difficulty: 'Medium', url: 'https://leetcode.com/problems/network-delay-time/' },
    { title: 'Path With Minimum Effort', platform: 'LeetCode 1631', difficulty: 'Medium', url: 'https://leetcode.com/problems/path-with-minimum-effort/' },
    { title: 'Shortest Routes I', platform: 'CSES 1671', difficulty: 'Medium', url: 'https://cses.fi/problemset/task/1671' },
    { title: 'Cheapest Flights Within K Stops (Bellman-Ford / BFS)', platform: 'LeetCode 787', difficulty: 'Medium', url: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/' },
  ],
  howItWorks: {
    headline: 'Replace BFS’s FIFO Queue with a Min-Heap storing `{distance, node}` and always relax outgoing edges from the smallest distance.',
    mentalModel:
      'Start with `dist[start] = 0` and `dist[others] = ∞`. Push `{0, start}` into a Min-Heap. Repeatedly pop the node `u` with the smallest `d`. If `d > dist[u]`, it’s an old stale entry—skip it! Otherwise, for every edge `u → v` with cost `w`, if `dist[u] + w < dist[v]`, update `dist[v]` and push `{dist[v], v}`!',
    invariant:
      'When node `u` is popped from the Min-Heap with `d == dist[u]` (all edge weights ≥ 0), `dist[u]` is guaranteed to be the final, globally shortest path cost from `start` to `u`.',
    bruteForceComparison: {
      bruteForce: {
        title: 'Bellman-Ford / Scanning All V Nodes Every Step',
        complexity: 'Time: O(V × E) or O(V²)',
        description: 'Checking every edge V − 1 times works for negative weights, but with V = 10⁵ and E = 2×10⁵ it takes 2×10¹⁰ ops.',
        operationsFor100k: '2×10¹⁰ ops → TLE!',
      },
      optimal: {
        title: 'Min-Heap Dijkstra (Lazy Deletion)',
        complexity: 'Time: O((V + E) log V) | Space: O(V + E)',
        description: 'Each edge causes at most 1 heap push; stale heap entries are discarded in O(1) via `if (d > dist[u]) continue;`.',
        operationsFor100k: '~3.4×10⁶ ops → 0.04s AC!',
      },
    },
    workflowSteps: [
      { step: '1. Initialize dist[] to Infinity (1e18)', detail: 'Use 64-bit `i64` / `long` (`1e18`) so summed edge weights never overflow 32-bit `i32` / `int`! Set `dist[src] = 0`.' },
      { step: '2. Pop Minimum `{d, u}` from Min-Heap', detail: 'Immediately check `if (d > dist[u]) continue;` to ignore outdated entries cleanly.' },
      { step: '3. Relax All Outgoing Edges `u → (v, w)`', detail: 'If `d + w < dist[v]`, update `dist[v] = d + w` and push `{dist[v], v}` into the Min-Heap.' },
    ],
  },
  whenToApply: {
    prerequisites: [
      { title: 'Non-Negative Edge Weights (w ≥ 0)', desc: 'Road distances, ticket prices, latency, or grid cell effort costs that are all ≥ 0.' },
    ],
    constraintSignals: [
      { constraint: 'Weighted Graph + V, E ≤ 2×10⁵ + All weights ≥ 0', meaning: 'Standard Min-Heap Dijkstra with 64-bit distances.', verdict: 'Dijkstra Signal' },
    ],
    whenNotToApply: [
      {
        trap: 'Negative Edge Weights or Negative Cycles',
        whyItFails: 'Dijkstra never re-visits a settled node cleanly when negative edges reduce distances later.',
        insteadUse: 'Bellman-Ford (O(VE), detects negative cycles) or Floyd-Warshall (O(V³) for all-pairs when V ≤ 400).',
      },
    ],
  },
  cluesToLookOutFor: [
    {
      phrase: '"Minimum cost / minimum time to travel from city 1 to city N where each road has length wᵢ ≥ 0..."',
      signalType: 'Classic Dijkstra',
      translation: 'Adjacency list of `(neighbor, weight)` + Min-Heap of `(dist, node)` using 64-bit `i64` / `long`.',
      example: 'Network Delay Time / CSES Shortest Routes I',
    },
    {
      phrase: '"Find path from top-left to bottom-right minimizing the maximum height difference between adjacent cells..."',
      signalType: 'Modified-Cost Dijkstra',
      translation: 'Instead of `d + w`, relax using `newEffort = max(d, abs(H[r][c] - H[nr][nc]))` inside Dijkstra’s Min-Heap!',
      example: 'Path With Minimum Effort (LC 1631)',
    },
  ],
  templates: {
    cpp: `// Dijkstra's Shortest Path with Min-Heap (C++)
// Time: O((V + E) log V) | Always use 64-bit long long for distances!
vector<long long> dijkstra(int n, const vector<vector<pair<int, int>>>& adj, int src) {
    const long long INF = 1e18;
    vector<long long> dist(n, INF);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;

    dist[src] = 0;
    pq.push({0, src});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue; // Skip stale heap entry!

        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`,
    rust: `// Dijkstra's Shortest Path with Min-Heap (Rust)
// Time: O((V + E) log V) | Always use 64-bit i64 for distances!
use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn dijkstra(n: usize, adj: &[Vec<(usize, i64)>], src: usize) -> Vec<i64> {
    const INF: i64 = 1_000_000_000_000_000_000;
    let mut dist = vec![INF; n];
    // Rust's BinaryHeap is a Max-Heap; wrap tuples in Reverse(...) for a Min-Heap!
    let mut pq = BinaryHeap::new();

    dist[src] = 0;
    pq.push(Reverse((0_i64, src)));

    while let Some(Reverse((d, u))) = pq.pop() {
        if d > dist[u] { continue; } // Skip stale heap entry!

        for &(v, w) in &adj[u] {
            if d + w < dist[v] {
                dist[v] = d + w;
                pq.push(Reverse((dist[v], v)));
            }
        }
    }
    dist
}`,
    python: `# Dijkstra's Shortest Path with Min-Heap (Python)
import heapq

def dijkstra(n: int, adj: list[list[tuple[int, int]]], src: int) -> list[int]:
    INF = 10**18
    dist = [INF] * n
    dist[src] = 0
    pq = [(0, src)]  # (distance, node)

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue  # Skip stale entry
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
    java: `// Dijkstra's Shortest Path with Min-Heap (Java)
public long[] dijkstra(int n, List<List<int[]>> adj, int src) {
    long[] dist = new long[n];
    Arrays.fill(dist, Long.MAX_VALUE / 4);
    PriorityQueue<long[]> pq = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));

    dist[src] = 0;
    pq.offer(new long[]{0, src});

    while (!pq.isEmpty()) {
        long[] top = pq.poll();
        long d = top[0];
        int u = (int) top[1];
        if (d > dist[u]) continue;

        for (int[] edge : adj.get(u)) {
            int v = edge[0], w = edge[1];
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.offer(new long[]{dist[v], v});
            }
        }
    }
    return dist;
}`,
  },
};

export const DP_2D_KNAPSACK_LCS_VARIANT = {
  id: 'dp-2d-knapsack-lcs',
  name: '2D DP: 0/1 Knapsack, Grid & LCS Table',
  subtitle: 'Fill a 2D state table dp[i][w] (or dp[i][j]) where each cell combines the best choice from the row above and left',
  tag: '2D State Table',
  timeComplexity: 'O(N × W) or O(N × M)',
  spaceComplexity: 'O(N × W) (optimizable to O(W) rolling row!)',
  eli10Analogy:
    'Imagine packing a camping backpack that holds at most 7 kg, choosing from items with weights and values. Build a simple spreadsheet: each row adds 1 new item, and each column is a backpack size (0kg, 1kg, ..., 7kg). For every cell, you only compare TWO numbers from the row directly above you: (1) Leave the item behind (`cell directly above`), OR (2) Pack the item (`item value + cell above shifted left by item weight`)! Pick the bigger number!',
  confidenceCheck: {
    question: 'In 0/1 Knapsack (each item used at most ONCE), why must a 1D space-optimized loop iterate capacity `w` BACKWARDS from `W` down to `weight[i]`?',
    options: [
      { id: 'a', text: 'So `dp[w - weight[i]]` still holds the PREVIOUS row’s value! Looping forward would reuse the same item multiple times (which turns it into Unbounded Knapsack!).', correct: true },
      { id: 'b', text: 'Because arrays in Rust and Java are always read from right to left.', correct: false },
    ],
    explanation: 'What a golden insight! Backwards `w = W..wt` = 0/1 Knapsack (use once); Forwards `w = wt..W` = Unbounded Knapsack (unlimited copies)!',
  },
  practiceProblems: [
    { title: 'Longest Common Subsequence (LCS)', platform: 'LeetCode 1143', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-common-subsequence/' },
    { title: 'Edit Distance', platform: 'LeetCode 72', difficulty: 'Medium', url: 'https://leetcode.com/problems/edit-distance/' },
    { title: 'Target Sum (0/1 Knapsack)', platform: 'LeetCode 494', difficulty: 'Medium', url: 'https://leetcode.com/problems/target-sum/' },
    { title: 'Book Shop (0/1 Knapsack)', platform: 'CSES 1158', difficulty: 'Medium', url: 'https://cses.fi/problemset/task/1158' },
  ],
  howItWorks: {
    headline: 'Two changing constraints (e.g., item index `i` AND remaining capacity `w`, or two string prefixes `i, j`) → 2D table `dp[i][w]`.',
    mentalModel:
      '• **0/1 Knapsack**: `dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]])` (Skip item `i` vs Take item `i`).\n• **LCS (Two Strings)**: If `s1[i] == s2[j]`, take diagonal `1 + dp[i-1][j-1]`; else take `max(dp[i-1][j], dp[i][j-1])`!\n• **Bonus — LIS in O(N log N)**: Maintain an array `tails` of smallest end values for each length and Binary Search (`lower_bound`) where each element fits!',
    invariant:
      'When filling cell `(i, w)`, every prerequisite cell in row `i - 1` (and column `< w`) already holds its exact globally optimal answer.',
    bruteForceComparison: {
      bruteForce: {
        title: 'Recursive Take/Skip Tree',
        complexity: 'Time: O(2ᴺ)',
        description: 'Branching on every item or every character pair explodes exponentially at N = 40.',
        operationsFor100k: '2¹⁰⁰ → Impossible!',
      },
      optimal: {
        title: '2D Tabulation (or 1D Rolling Array)',
        complexity: 'Time: O(N × W) | Space: O(W)',
        description: 'Computes each `(item, capacity)` state exactly once in nested loops.',
        operationsFor100k: 'N=1000, W=1000 → 10⁶ ops (0.01s AC!)',
      },
    },
    workflowSteps: [
      { step: '1. Identify the Two State Dimensions', detail: 'Example: `i` = first `i` items considered (0..N), `w` = backpack capacity used (0..W).' },
      { step: '2. Initialize Row 0 & Column 0 (Base Cases)', detail: '0 items or 0 capacity gives value `0`.' },
      { step: '3. Fill Row-by-Row Using Take vs. Skip', detail: 'Copy `dp[i-1][w]`; if `w >= wt[i]`, take `max(dp[i][w], val[i] + dp[i-1][w - wt[i]])`.' },
    ],
  },
  whenToApply: {
    prerequisites: [
      { title: 'Two Degrees of Freedom (Items × Capacity, Two Strings, or 2D Grid)', desc: 'A single index `i` isn’t enough to describe the subproblem—you also need current capacity `w` or second string index `j`.' },
    ],
    constraintSignals: [
      { constraint: 'N ≤ 1,000 and W (or M) ≤ 1,000 → N × W ≤ 10⁶–10⁷', meaning: 'Classic O(N × W) 2D DP sweet spot!', verdict: '2D DP Signal' },
    ],
    whenNotToApply: [
      {
        trap: 'Capacity W is Huge (e.g., W ≤ 10⁹) while N ≤ 40',
        whyItFails: 'You cannot allocate an array of size 10⁹! Instead swap DP dimensions (DP on total value) or use Meet-in-the-Middle!',
        insteadUse: 'Meet-in-the-Middle (split N into two halves of N/2) or Value-indexed Knapsack.',
      },
    ],
  },
  cluesToLookOutFor: [
    {
      phrase: '"Given N items with weights & values and backpack capacity W, maximize total value..."',
      signalType: '0/1 Knapsack DP',
      translation: 'Use 1D rolling DP `dp[w] = max(dp[w], val + dp[w - wt])` looping `w` from `W` down to `wt`!',
      example: 'Partition Equal Subset Sum / Book Shop (CSES)',
    },
    {
      phrase: '"Given two strings s1 and s2, find Longest Common Subsequence / minimum edits to convert s1 to s2..."',
      signalType: 'Two-String 2D DP',
      translation: 'State `dp[i][j]` compares prefixes `s1[0..i-1]` and `s2[0..j-1]`. Match → diagonal; Mismatch → min/max of top & left.',
      example: 'Longest Common Subsequence / Edit Distance',
    },
  ],
  templates: {
    cpp: `// 0/1 Knapsack DP Template (Space-Optimized O(W) RAM) (C++)
long long knapsack01(const vector<int>& wt, const vector<int>& val, int W) {
    vector<long long> dp(W + 1, 0);
    for (size_t i = 0; i < wt.size(); i++) {
        // Loop BACKWARDS so each item is used at most ONCE!
        for (int w = W; w >= wt[i]; w--) {
            dp[w] = max(dp[w], dp[w - wt[i]] + val[i]);
        }
    }
    return dp[W];
}`,
    rust: `// 0/1 Knapsack DP Template (Space-Optimized O(W) RAM) (Rust)
fn knapsack_01(wt: &[usize], val: &[i64], cap: usize) -> i64 {
    let mut dp = vec![0_i64; cap + 1];
    for (&weight, &value) in wt.iter().zip(val.iter()) {
        // Loop BACKWARDS so each item is used at most ONCE!
        for w in (weight..=cap).rev() {
            dp[w] = dp[w].max(dp[w - weight] + value);
        }
    }
    dp[cap]
}`,
    python: `# 0/1 Knapsack DP Template (Space-Optimized O(W) RAM) (Python)
def knapsack_01(wt: list[int], val: list[int], W: int) -> int:
    dp = [0] * (W + 1)
    for weight, value in zip(wt, val):
        # Backwards loop ensures 0/1 (each item used at most once)
        for w in range(W, weight - 1, -1):
            dp[w] = max(dp[w], dp[w - weight] + value)
    return dp[W]`,
    java: `// 0/1 Knapsack DP Template (Java)
public long knapsack01(int[] wt, int[] val, int W) {
    long[] dp = new long[W + 1];
    for (int i = 0; i < wt.length; i++) {
        for (int w = W; w >= wt[i]; w--) {
            dp[w] = Math.max(dp[w], dp[w - wt[i]] + val[i]);
        }
    }
    return dp[W];
}`,
  },
};

export const NUMBER_THEORY_VARIANT = {
  id: 'math-sieve-modpow',
  name: 'Number Theory: Sieve, GCD & Binary Exponentiation',
  subtitle: 'Precompute all primes up to N in O(N log log N), compute GCD in O(log N), and calculate a^b mod M in O(log b)',
  tag: 'Contest Math Toolkit',
  timeComplexity: 'Sieve: O(N log log N) | ModPow & GCD: O(log N)',
  spaceComplexity: 'Sieve: O(N) | ModPow: O(1)',
  eli10Analogy:
    'How do you compute `3¹⁶` without multiplying 3 sixteen times? Square it! `3² = 9`, `9² = 81 (3⁴)`, `81² = 6561 (3⁸)`, `6561² = 3¹⁶`—just **4 multiplications instead of 16**! Even for `3¹⁰⁰⁰⁰⁰⁰⁰⁰⁰` (billionth power), Binary Exponentiation takes only **30 steps**! And for primes, the Sieve of Eratosthenes simply crosses off multiples of 2, then 3, then 5... leaving every prime shining untouched!',
  confidenceCheck: {
    question: 'Why does Sieve of Eratosthenes start crossing out multiples of a prime `p` at `p * p` instead of `2 * p`?',
    options: [
      { id: 'a', text: 'Because every smaller multiple like `2p, 3p, ..., (p-1)p` has a smaller prime factor and was ALREADY crossed out earlier!', correct: true },
      { id: 'b', text: 'Because `2 * p` is always a prime number.', correct: false },
    ],
    explanation: 'Starting at `p * p` (and stopping the outer loop at `p * p <= N`) makes the Sieve lightning-fast up to N = 10⁷!',
  },
  practiceProblems: [
    { title: 'Count Primes (Sieve of Eratosthenes)', platform: 'LeetCode 204', difficulty: 'Medium', url: 'https://leetcode.com/problems/count-primes/' },
    { title: 'Pow(x, n) (Binary Exponentiation)', platform: 'LeetCode 50', difficulty: 'Medium', url: 'https://leetcode.com/problems/powx-n/' },
    { title: 'Exponentiation (CSES)', platform: 'CSES 1095', difficulty: 'Easy', url: 'https://cses.fi/problemset/task/1095' },
    { title: 'Binomial Coefficients (nCr mod 10⁹+7)', platform: 'CSES 1079', difficulty: 'Medium', url: 'https://cses.fi/problemset/task/1079' },
  ],
  howItWorks: {
    headline: 'Three contest math staples: Sieve crosses off composites, Euclid shrinks GCD logarithmically, and Binary Exponentiation squares powers.',
    mentalModel:
      '• **Binary Exponentiation (`a^b % MOD`)**: Look at the binary bits of `b`. Whenever the lowest bit of `b` is 1, multiply `res = (res * a) % MOD`. Then square `a = (a * a) % MOD` and shift `b >>= 1`!\n• **Modular Division (Fermat’s Little Theorem)**: Since `MOD = 10⁹ + 7` is prime, dividing by `x` modulo `MOD` is simply multiplying by `modPow(x, MOD - 2, MOD)`—unlocking `nCr % MOD` in O(1) after precomputing factorials!',
    invariant:
      'In Binary Exponentiation, `res * (base ^ exp) mod MOD` stays invariant at every bit-shift until `exp == 0`, leaving the exact result in `res`.',
    bruteForceComparison: {
      bruteForce: {
        title: 'Testing Primality Individually / Loop b Times',
        complexity: 'Time: O(N√N) for primes | O(b) for power',
        description: 'Computing `a^b` for `b = 10⁹` with a loop does 10⁹ multiplications (TLE).',
        operationsFor100k: '10⁹ ops → TLE!',
      },
      optimal: {
        title: 'Sieve + O(log b) Binary Exponentiation',
        complexity: 'Time: O(N log log N) | O(log b)',
        description: 'Finds all primes up to 10⁶ in ~5ms and computes `a^(10⁹) mod M` in 30 operations!',
        operationsFor100k: '30 ops for b = 10⁹ → Instant AC!',
      },
    },
    workflowSteps: [
      { step: '1. Sieve: Initialize `isPrime[2..N] = true`', detail: 'For `p = 2` while `p * p <= N`: if `isPrime[p]`, mark `j = p*p, p*p+p, ...` as `false`.' },
      { step: '2. Binary Exponentiation: Square & Multiply', detail: 'While `exp > 0`: if `exp & 1`, `res = res * base % MOD`; `base = base * base % MOD`; `exp >>= 1`.' },
      { step: '3. Euclidean GCD & LCM', detail: '`gcd(a, b) = b == 0 ? a : gcd(b, a % b)`. Always compute `lcm(a, b) = (a / gcd(a, b)) * b` (divide first to avoid overflow!).' },
    ],
  },
  whenToApply: {
    prerequisites: [
      { title: 'Primes up to 10⁷, Huge Exponents (10⁹–10¹⁸), or Combinatorics mod 10⁹+7', desc: 'Any problem involving divisibility, prime factorization, fast powers, or counting combinations modulo a prime.' },
    ],
    constraintSignals: [
      { constraint: 'b ≤ 10¹⁸ or "Compute nCr modulo 10⁹ + 7"', meaning: 'Mandatory O(log b) Binary Exponentiation + Fermat Modular Inverse.', verdict: 'Number Theory Signal' },
    ],
    whenNotToApply: [
      {
        trap: 'Testing Primality of a Single Huge Number N = 10¹²',
        whyItFails: 'Sieve up to 10¹² needs 1 TB RAM! For one single number, trial division up to √N = 10⁶ takes 1ms (or Miller-Rabin for 10¹⁸).',
        insteadUse: 'O(√N) Trial Division (for single N ≤ 10¹²) or Miller-Rabin.',
      },
    ],
  },
  cluesToLookOutFor: [
    {
      phrase: '"Find all prime numbers less than N (N ≤ 5×10⁶) / Answer Q prime queries..."',
      signalType: 'Sieve of Eratosthenes',
      translation: 'Precompute `isPrime[]` (or Smallest Prime Factor `spf[]` for O(log N) factorization) once before answering queries!',
      example: 'Count Primes / Counting Divisors (CSES)',
    },
    {
      phrase: '"Compute a^b modulo 10⁹ + 7 where b ≤ 10¹⁸..."',
      signalType: 'Binary Exponentiation',
      translation: 'Use `mod_pow(a, b, 1_000_000_007)` with 64-bit `i64` / `long` intermediate products.',
      example: 'CSES Exponentiation / Super Pow',
    },
  ],
  templates: {
    cpp: `// Sieve of Eratosthenes + O(log b) Binary Exponentiation (C++)
const long long MOD = 1e9 + 7;

long long modPow(long long base, long long exp, long long mod = MOD) {
    long long res = 1;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) res = (res * base) % mod;
        base = (base * base) % mod;
        exp >>= 1;
    }
    return res;
}

vector<bool> sievePrimes(int n) {
    vector<bool> isPrime(n + 1, true);
    if (n >= 0) isPrime[0] = false;
    if (n >= 1) isPrime[1] = false;
    for (int p = 2; 1LL * p * p <= n; p++) {
        if (isPrime[p]) {
            for (int m = p * p; m <= n; m += p) isPrime[m] = false;
        }
    }
    return isPrime;
}`,
    rust: `// Sieve of Eratosthenes + O(log b) Binary Exponentiation (Rust)
const MOD: i64 = 1_000_000_007;

fn mod_pow(mut base: i64, mut exp: i64, m: i64) -> i64 {
    let mut res = 1_i64;
    base %= m;
    while exp > 0 {
        if (exp & 1) == 1 {
            res = (res * base) % m;
        }
        base = (base * base) % m;
        exp >>= 1;
    }
    res
}

fn sieve_primes(n: usize) -> Vec<bool> {
    let mut is_prime = vec![true; n + 1];
    is_prime[0] = false;
    if n >= 1 { is_prime[1] = false; }
    let mut p = 2;
    while p * p <= n {
        if is_prime[p] {
            for m in (p * p..=n).step_by(p) {
                is_prime[m] = false;
            }
        }
        p += 1;
    }
    is_prime
}`,
    python: `# Sieve of Eratosthenes + Binary Exponentiation (Python)
MOD = 10**9 + 7

def mod_pow(base: int, exp: int, mod: int = MOD) -> int:
    # Note: Python built-in pow(base, exp, mod) uses this exact algorithm!
    res = 1
    base %= mod
    while exp > 0:
        if exp & 1:
            res = (res * base) % mod
        base = (base * base) % mod
        exp >>= 1
    return res

def sieve_primes(n: int) -> list[bool]:
    is_prime = [True] * (n + 1)
    if n >= 0: is_prime[0] = False
    if n >= 1: is_prime[1] = False
    p = 2
    while p * p <= n:
        if is_prime[p]:
            for m in range(p * p, n + 1, p):
                is_prime[m] = False
        p += 1
    return is_prime`,
    java: `// Sieve of Eratosthenes + Binary Exponentiation (Java)
static final long MOD = 1_000_000_007L;

public long modPow(long base, long exp) {
    long res = 1;
    base %= MOD;
    while (exp > 0) {
        if ((exp & 1) == 1) res = (res * base) % MOD;
        base = (base * base) % MOD;
        exp >>= 1;
    }
    return res;
}`,
  },
};

export const NEW_EXPERT_APPROACHES = [
  {
    id: 'heaps-priority-queues',
    title: 'Heaps & Priority Queues',
    category: 'Search & Greedy',
    badge: 'Top-K & Dynamic Median',
    shortDesc: 'Extract the current min/max in O(1) and insert/delete in O(log K) for Top-K, K-Way Merge, and Running Median.',
    iconName: 'TrendingUp',
    overviewSummary:
      'Whenever you need the Top-K largest/smallest elements, need to merge K sorted streams, or want the live Median of an incoming data stream without re-sorting every step, a Binary Heap (Priority Queue) maintains order dynamically in O(log K) time!',
    variants: [
      {
        id: 'top-k-heap',
        name: 'Top-K Elements (Size-K Min-Heap)',
        subtitle: 'To find the K LARGEST elements, keep a Min-Heap of size K and evict the smallest whenever size > K',
        tag: 'Interview & CP Classic',
        timeComplexity: 'O(N log K)',
        spaceComplexity: 'O(K)',
        eli10Analogy:
          'Imagine an exclusive VIP club that only has K = 3 seats for the 3 richest people in town! Who sits right next to the exit door so the bouncer can check them in 1 second? The LEAST rich person currently inside the VIP room (a Min-Heap)! Whenever a newcomer arrives who is richer than the person by the door, kick the door person out and let the newcomer in!',
        confidenceCheck: {
          question: 'You want the K = 5 LARGEST numbers out of 1,000,000 streaming numbers using O(K) memory. Should you keep a Min-Heap or a Max-Heap of size 5?',
          options: [
            { id: 'a', text: 'A MIN-HEAP of size 5! Its top is the smallest of our Top-5 VIPs—so any new number larger than the top immediately kicks out the weakest VIP in O(log K)!', correct: true },
            { id: 'b', text: 'A Max-Heap of size 5, because popping the max keeps the largest numbers.', correct: false },
          ],
          explanation: 'Remember the golden rule: "K Largest → Size-K Min-Heap" and "K Smallest → Size-K Max-Heap"!',
        },
        practiceProblems: [
          { title: 'Kth Largest Element in an Array', platform: 'LeetCode 215', difficulty: 'Medium', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
          { title: 'Top K Frequent Elements', platform: 'LeetCode 347', difficulty: 'Medium', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
          { title: 'Merge k Sorted Lists', platform: 'LeetCode 23', difficulty: 'Hard', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
          { title: 'Task Scheduler', platform: 'LeetCode 621', difficulty: 'Medium', url: 'https://leetcode.com/problems/task-scheduler/' },
        ],
        howItWorks: {
          headline: 'Maintain a Min-Heap capped at size K so `heap.top()` is ALWAYS the K-th largest element seen so far!',
          mentalModel:
            'Instead of sorting all N elements (which takes O(N log N) time and O(N) memory), we only keep the K best contenders inside a Min-Heap. The weakest contender sits right on top for instant O(1) comparison.',
          invariant:
            'After processing element `i`, the Min-Heap contains the exact `min(i + 1, K)` largest elements from `arr[0..i]`, with the K-th largest sitting at `pq.top()`.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Re-Sorting the Entire Array on Every Insert',
              complexity: 'Time: O(N² log N) for streams | O(N log N) static',
              description: 'Sorting a full stream of 100k numbers as each item arrives is completely infeasible.',
              operationsFor100k: 'O(N log N) full sort / O(N² log N) streaming',
            },
            optimal: {
              title: 'Size-K Min-Heap',
              complexity: 'Time: O(N log K) | Space: O(K)',
              description: 'Works on infinite data streams and only stores K items in RAM!',
              operationsFor100k: 'K=10 → ~3.3×10⁵ ops (0.005s AC!)',
            },
          },
          workflowSteps: [
            { step: '1. Push Element into Min-Heap', detail: 'Insert `x` into `minHeap` in O(log K).' },
            { step: '2. Evict Weakest If Size > K', detail: 'If `minHeap.size() > K`, pop the smallest element (`minHeap.pop()`).' },
            { step: '3. Read Top for K-th Largest', detail: 'At the end, `minHeap.top()` is the exact K-th largest, and all K items inside are the Top-K!' },
          ],
        },
        whenToApply: {
          prerequisites: [
            { title: 'Dynamic Extremes / Top-K / K-Way Merge', desc: 'You repeatedly need the current minimum or maximum while new items keep arriving.' },
          ],
          constraintSignals: [
            { constraint: '"Top K largest/frequent", "Merge K sorted lists", "Minimum rooms/tasks"', meaning: 'Immediate O(N log K) Priority Queue signal.', verdict: 'Heap Signal' },
          ],
          whenNotToApply: [
            {
              trap: 'You Need to Delete Arbitrary Elements in the Middle by Value',
              whyItFails: 'Standard binary heaps only pop the top element in O(log N); finding a middle value takes O(N).',
              insteadUse: 'Balanced BST (`BTreeMap` in Rust / `TreeMap` in Java) or Lazy-Deletion Heap.',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Find the K-th largest element / K closest points to origin / Top K frequent..."',
            signalType: 'Size-K Opposite Heap',
            translation: 'K largest → Min-Heap of size K. K closest (smallest distance) → Max-Heap of size K!',
            example: 'Kth Largest Element / K Closest Points to Origin',
          },
          {
            phrase: '"Merge K sorted linked lists / Find smallest range covering elements from K lists..."',
            signalType: 'K-Way Heap Merge',
            translation: 'Push the first element of each of the K lists into a Min-Heap. Pop the global min, then push the next item from that same list!',
            example: 'Merge k Sorted Lists (LC 23)',
          },
        ],
        templates: {
          cpp: `// Top-K Largest Elements using a Size-K Min-Heap (C++)
// Time: O(N log K) | Space: O(K)
int findKthLargest(const vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int x : nums) {
        minHeap.push(x);
        if ((int)minHeap.size() > k) {
            minHeap.pop(); // Kick out the smallest of our K+1 candidates
        }
    }
    return minHeap.top(); // Exact K-th largest!
}`,
          rust: `// Top-K Largest Elements using a Size-K Min-Heap (Rust)
// Time: O(N log K) | Space: O(K)
use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn find_kth_largest(nums: &[i32], k: usize) -> i32 {
    let mut min_heap = BinaryHeap::new();
    for &x in nums {
        min_heap.push(Reverse(x));
        if min_heap.len() > k {
            min_heap.pop(); // Kick out the smallest of our K+1 candidates
        }
    }
    min_heap.peek().unwrap().0 // Exact K-th largest!
}`,
          python: `# Top-K Largest Elements using a Size-K Min-Heap (Python)
import heapq

def find_kth_largest(nums: list[int], k: int) -> int:
    min_heap = []
    for x in nums:
        heapq.heappush(min_heap, x)
        if len(min_heap) > k:
            heapq.heappop(min_heap)
    return min_heap[0]`,
          java: `// Top-K Largest Elements using a Size-K Min-Heap (Java)
public int findKthLargest(int[] nums, int k) {
    PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    for (int x : nums) {
        minHeap.offer(x);
        if (minHeap.size() > k) {
            minHeap.poll();
        }
    }
    return minHeap.peek();
}`,
        },
      },
      {
        id: 'two-heaps-median',
        name: 'Two Heaps (Live Running Median)',
        subtitle: 'Split numbers into a Lower-Half Max-Heap and an Upper-Half Min-Heap to read the median in O(1)!',
        tag: 'Stream Median',
        timeComplexity: 'O(log N) per insert, O(1) median query',
        spaceComplexity: 'O(N)',
        eli10Analogy:
          'Imagine lining up students by height and splitting them right down the middle into two rooms: the **Shorter Half** stands in the Left room with the TALLEST student standing at the doorway (Max-Heap), and the **Taller Half** stands in the Right room with the SHORTEST student standing at the doorway (Min-Heap). The two students facing each other at the doorway ARE the exact median—in O(1) instant time!',
        confidenceCheck: {
          question: 'In the Two-Heaps Median pattern, why is the Lower Half a MAX-Heap while the Upper Half is a MIN-Heap?',
          options: [
            { id: 'a', text: 'So the two middle-most elements sit right at the TOP of each heap (`maxLow.top()` and `minHigh.top()`), giving O(1) median access!', correct: true },
            { id: 'b', text: 'So both heaps always store the exact same numbers.', correct: false },
          ],
          explanation: 'Facing the tops of the two heaps toward the center puts the median right at your fingertips in O(1)!',
        },
        practiceProblems: [
          { title: 'Find Median from Data Stream', platform: 'LeetCode 295', difficulty: 'Hard', url: 'https://leetcode.com/problems/find-median-from-data-stream/' },
          { title: 'IPO (Maximize Capital)', platform: 'LeetCode 502', difficulty: 'Hard', url: 'https://leetcode.com/problems/ipo/' },
          { title: 'Sliding Window Median', platform: 'LeetCode 480', difficulty: 'Hard', url: 'https://leetcode.com/problems/sliding-window-median/' },
        ],
        howItWorks: {
          headline: 'Balance two opposite heaps so `low.size()` equals `high.size()` (or `high.size() + 1`).',
          mentalModel:
            'Every incoming number passes through `low` (Max-Heap), whose largest element is pushed over to `high` (Min-Heap) to preserve strict ordering (`all low ≤ all high`). Then if `high` grew bigger than `low`, move `high.top()` back to `low`!',
          invariant:
            '1. Ordering: `max(low) <= min(high)`. 2. Balance: `low.size() == high.size()` or `low.size() == high.size() + 1`.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Sort Array on Every Stream Insert',
              complexity: 'Time: O(N² log N)',
              description: 'Re-sorting after each new number in a stream of 50,000 queries.',
              operationsFor100k: '>10¹⁰ ops → TLE!',
            },
            optimal: {
              title: 'Two Balanced Heaps',
              complexity: 'Time: O(N log N) total | O(1) median read',
              description: '3 lines of heap balancing per insert, instant O(1) median query!',
              operationsFor100k: '~1.7×10⁶ ops → 0.03s AC!',
            },
          },
          workflowSteps: [
            { step: '1. Push into Lower Max-Heap', detail: '`low.push(x)`.' },
            { step: '2. Transfer Top to Upper Min-Heap', detail: '`high.push(low.top()); low.pop();` guarantees `all low <= all high`.' },
            { step: '3. Rebalance Sizes', detail: 'If `high.size() > low.size()`, move `high.top()` back to `low`. Median is `low.top()` (odd) or `(low.top() + high.top()) / 2.0` (even)!' },
          ],
        },
        whenToApply: {
          prerequisites: [
            { title: 'Dynamic Median / Split-Percentile on a Stream', desc: 'Numbers arrive one by one and you must query the median (or K-th percentile) repeatedly.' },
          ],
          constraintSignals: [
            { constraint: '"addNum(x) & findMedian()" with up to 10⁵ calls', meaning: 'Classic Two-Heaps O(log N) / O(1) design.', verdict: 'Two-Heaps Signal' },
          ],
          whenNotToApply: [
            {
              trap: 'Static Array Where Median Is Asked Only Once',
              whyItFails: 'For a single median query on a static array, QuickSelect (`select_nth_unstable` in Rust) runs in O(N) without building heaps.',
              insteadUse: 'QuickSelect (`slice::select_nth_unstable`).',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Design a data structure supporting addNum(int num) and findMedian()..."',
            signalType: 'Two-Heaps Blueprint',
            translation: 'Use `maxHeap low` and `minHeap high` with the 3-step push-transfer-rebalance trick!',
            example: 'Find Median from Data Stream (LC 295)',
          },
        ],
        templates: {
          cpp: `// Two-Heaps Running Median (C++)
class MedianFinder {
    priority_queue<int> low;                             // Max-Heap (smaller half)
    priority_queue<int, vector<int>, greater<int>> high; // Min-Heap (larger half)
public:
    void addNum(int x) {
        low.push(x);
        high.push(low.top()); low.pop(); // Guarantee max(low) <= min(high)
        if (high.size() > low.size()) {
            low.push(high.top()); high.pop();
        }
    }
    double findMedian() {
        return low.size() > high.size() ? low.top() : (low.top() + high.top()) / 2.0;
    }
};`,
          rust: `// Two-Heaps Running Median (Rust)
use std::cmp::Reverse;
use std::collections::BinaryHeap;

struct MedianFinder {
    low: BinaryHeap<i32>,           // Max-Heap (smaller half)
    high: BinaryHeap<Reverse<i32>>, // Min-Heap (larger half)
}

impl MedianFinder {
    fn new() -> Self {
        Self { low: BinaryHeap::new(), high: BinaryHeap::new() }
    }

    fn add_num(&mut self, x: i32) {
        self.low.push(x);
        // Guarantee max(low) <= min(high)
        if let Some(top) = self.low.pop() {
            self.high.push(Reverse(top));
        }
        if self.high.len() > self.low.len() {
            if let Some(Reverse(top)) = self.high.pop() {
                self.low.push(top);
            }
        }
    }

    fn find_median(&self) -> f64 {
        let low_top = *self.low.peek().unwrap() as f64;
        if self.low.len() > self.high.len() {
            low_top
        } else {
            let high_top = self.high.peek().unwrap().0 as f64;
            (low_top + high_top) / 2.0
        }
    }
}`,
          python: `# Two-Heaps Running Median (Python)
import heapq

class MedianFinder:
    def __init__(self):
        self.low = []   # Max-heap stored as negatives
        self.high = []  # Min-heap

    def add_num(self, x: int) -> None:
        heapq.heappush(self.low, -x)
        heapq.heappush(self.high, -heapq.heappop(self.low))
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def find_median(self) -> float:
        if len(self.low) > len(self.high):
            return float(-self.low[0])
        return (-self.low[0] + self.high[0]) / 2.0`,
          java: `// Two-Heaps Running Median (Java)
class MedianFinder {
    PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
    PriorityQueue<Integer> high = new PriorityQueue<>();

    public void addNum(int x) {
        low.offer(x);
        high.offer(low.poll());
        if (high.size() > low.size()) low.offer(high.poll());
    }
    public double findMedian() {
        return low.size() > high.size() ? low.peek() : (low.peek() + high.peek()) / 2.0;
    }
}`,
        },
      },
    ],
  },
  {
    id: 'sorting-divide-conquer',
    title: 'Sorting & Divide and Conquer',
    category: 'Search & Greedy',
    badge: 'Split, Solve & Merge',
    shortDesc: 'Split arrays recursively into halves (Merge Sort, Inversion Counting, QuickSelect) and write custom sort comparators.',
    iconName: 'GitMerge',
    overviewSummary:
      'Divide & Conquer solves massive problems in three clean steps: (1) Split the input in half, (2) Recursively solve both halves, and (3) Combine the two sorted halves in linear O(N) time. This yields guaranteed O(N log N) Merge Sort and unlocks Inversion Counting!',
    variants: [
      {
        id: 'merge-sort-inversions',
        name: 'Merge Sort, Counting Inversions & QuickSelect',
        subtitle: 'Split [L..R] at mid, sort halves recursively, and count out-of-order pairs during the O(N) zipper merge',
        tag: 'O(N log N) Classic',
        timeComplexity: 'O(N log N) worst-case (QuickSelect: O(N) avg)',
        spaceComplexity: 'O(N) merge buffer',
        eli10Analogy:
          'Imagine two already-sorted stacks of cards: Left stack `[2, 5, 8]` and Right stack `[1, 6]`. When zipping them into one sorted pile, we compare `2` vs `1`. Since `1` is smaller than `2`, and everything behind `2` in the Left stack (`5` and `8`) is ALSO larger than `2`, we instantly discover **3 inversions (`(2,1), (5,1), (8,1)`) in ONE comparison**!',
        confidenceCheck: {
          question: 'During Merge Sort’s merge step, if `left[i] > right[j]`, how many elements in the sorted `left` half form an inversion with `right[j]`?',
          options: [
            { id: 'a', text: 'ALL remaining elements in the left half from `i` to `mid` (`mid - i + 1` inversions counted in O(1))!', correct: true },
            { id: 'b', text: 'Just 1 inversion.', correct: false },
          ],
          explanation: 'Because `left[i..mid]` is already sorted ascending, if `left[i] > right[j]`, then every element after `i` is also `> right[j]`!',
        },
        practiceProblems: [
          { title: 'Sort an Array (Merge Sort)', platform: 'LeetCode 912', difficulty: 'Medium', url: 'https://leetcode.com/problems/sort-an-array/' },
          { title: 'Reverse Pairs (Inversion Variant)', platform: 'LeetCode 493', difficulty: 'Hard', url: 'https://leetcode.com/problems/reverse-pairs/' },
          { title: 'Count of Smaller Numbers After Self', platform: 'LeetCode 315', difficulty: 'Hard', url: 'https://leetcode.com/problems/count-of-smaller-numbers-after-self/' },
          { title: 'Largest Number (Custom Comparator)', platform: 'LeetCode 179', difficulty: 'Medium', url: 'https://leetcode.com/problems/largest-number/' },
        ],
        howItWorks: {
          headline: 'Halving the array creates log₂(N) recursion levels, and each level merges all N elements in O(N) → O(N log N).',
          mentalModel:
            'Every pair `(a, b)` in the array either lies wholly in the left half, wholly in the right half, or crosses from left to right. Merge Sort counts cross-pairs cleanly while merging the two sorted halves!',
          invariant:
            'Before merging `[L..mid]` and `[mid+1..R]`, both halves are strictly sorted and all internal inversions inside each half have already been counted.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Bubble / Insertion Sort or Double Loop for Inversions',
              complexity: 'Time: O(N²)',
              description: 'Checking every pair `(i, j)` with `i < j` and `arr[i] > arr[j]` takes N(N-1)/2 checks.',
              operationsFor100k: '~5×10⁹ ops → TLE!',
            },
            optimal: {
              title: 'Divide & Conquer Merge Sort',
              complexity: 'Time: O(N log N) | Space: O(N)',
              description: 'Counts all inversions across 100,000 elements in ~17 passes!',
              operationsFor100k: '~1.7×10⁶ ops → 0.02s AC!',
            },
          },
          workflowSteps: [
            { step: '1. Base Case (Size ≤ 1)', detail: 'An array of length 0 or 1 is already sorted with 0 inversions—return 0.' },
            { step: '2. Divide & Recurse', detail: 'Split at `mid = L + (R - L) / 2`. Sum inversions from `sort(L, mid)` + `sort(mid + 1, R)`.' },
            { step: '3. Zipper-Merge & Count Cross-Inversions', detail: 'Use two pointers `i` and `j`. Whenever `arr[i] > arr[j]`, add `(mid - i + 1)` to inversions and take `arr[j++]`!' },
          ],
        },
        whenToApply: {
          prerequisites: [
            { title: 'Order-Based Pair Counting or Stable Guaranteed O(N log N) Sort', desc: 'Counting pairs `(i, j)` where `i < j` and `arr[i] > arr[j]` (or `arr[i] > 2 * arr[j]`), or designing custom string/object sort orders.' },
          ],
          constraintSignals: [
            { constraint: '"Count pairs i < j with A[i] > A[j]" + N ≤ 10⁵', meaning: 'Signature of Merge Sort Inversion Counting (or Fenwick Tree)!', verdict: 'Divide & Conquer Signal' },
          ],
          whenNotToApply: [
            {
              trap: 'You Just Need to Sort Standard Numbers Without Counting Pairs',
              whyItFails: 'Don’t rewrite Merge Sort from scratch in a contest—just call Rust’s `slice::sort_unstable()`, Java’s `Arrays.sort()`, or Python’s `list.sort()` (Timsort) with a custom comparator!',
              insteadUse: 'Built-in `sort()` with custom comparator lambda.',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Count the number of pairs (i, j) where i < j and nums[i] > 2 * nums[j]..."',
            signalType: 'Merge Sort Pair Counting',
            translation: 'Inside Merge Sort, right before merging sorted halves `[L..mid]` and `[mid+1..R]`, use a two-pointer scan to count `nums[i] as i64 > 2 * nums[j] as i64` in O(N)!',
            example: 'Reverse Pairs (LC 493)',
          },
          {
            phrase: '"Arrange a list of non-negative integers so they form the largest possible number..."',
            signalType: 'Custom Transitive Comparator',
            translation: 'Sort strings `a, b` using comparator `(a + b) > (b + a)`!',
            example: 'Largest Number (LC 179)',
          },
        ],
        templates: {
          cpp: `// Merge Sort + Inversion Count Template (C++)
// Time: O(N log N) | Space: O(N)
long long mergeSortCount(vector<int>& a, vector<int>& tmp, int L, int R) {
    if (L >= R) return 0;
    int mid = L + (R - L) / 2;
    long long inv = mergeSortCount(a, tmp, L, mid)
                  + mergeSortCount(a, tmp, mid + 1, R);

    int i = L, j = mid + 1, k = L;
    while (i <= mid && j <= R) {
        if (a[i] <= a[j]) {
            tmp[k++] = a[i++];
        } else {
            inv += (mid - i + 1); // All remaining in [i..mid] > a[j]!
            tmp[k++] = a[j++];
        }
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= R)   tmp[k++] = a[j++];
    for (int idx = L; idx <= R; idx++) a[idx] = tmp[idx];
    return inv;
}`,
          rust: `// Merge Sort + Inversion Count Template (Rust)
// Time: O(N log N) | Space: O(N)
fn merge_sort_count(a: &mut [i32], tmp: &mut [i32]) -> i64 {
    let n = a.len();
    if n <= 1 { return 0; }
    let mid = n / 2;

    let (left, right) = a.split_at_mut(mid);
    let (tmp_l, tmp_r) = tmp.split_at_mut(mid);
    let mut inv = merge_sort_count(left, tmp_l) + merge_sort_count(right, tmp_r);

    let (mut i, mut j, mut k) = (0, mid, 0);
    while i < mid && j < n {
        if a[i] <= a[j] {
            tmp[k] = a[i]; i += 1;
        } else {
            inv += (mid - i) as i64; // All remaining in [i..mid) > a[j]!
            tmp[k] = a[j]; j += 1;
        }
        k += 1;
    }
    while i < mid { tmp[k] = a[i]; i += 1; k += 1; }
    while j < n   { tmp[k] = a[j]; j += 1; k += 1; }
    a.copy_from_slice(&tmp[..n]);
    inv
}`,
          python: `# Merge Sort + Inversion Count Template (Python)
def merge_sort_count(arr: list[int]) -> tuple[list[int], int]:
    if len(arr) <= 1:
        return arr, 0
    mid = len(arr) // 2
    left, inv_l = merge_sort_count(arr[:mid])
    right, inv_r = merge_sort_count(arr[mid:])

    merged, inv = [], inv_l + inv_r
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            inv += len(left) - i  # All remaining left items > right[j]
            merged.append(right[j]); j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged, inv`,
          java: `// Merge Sort + Inversion Count Template (Java)
public long mergeSortCount(int[] a, int[] tmp, int L, int R) {
    if (L >= R) return 0;
    int mid = L + (R - L) / 2;
    long inv = mergeSortCount(a, tmp, L, mid)
             + mergeSortCount(a, tmp, mid + 1, R);

    int i = L, j = mid + 1, k = L;
    while (i <= mid && j <= R) {
        if (a[i] <= a[j]) tmp[k++] = a[i++];
        else { inv += (mid - i + 1); tmp[k++] = a[j++]; }
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= R)   tmp[k++] = a[j++];
    System.arraycopy(tmp, L, a, L, R - L + 1);
    return inv;
}`,
        },
      },
    ],
  },
  {
    id: 'range-query-trees',
    title: 'Segment Tree & Fenwick (BIT)',
    category: 'Graphs & Trees',
    badge: 'O(log N) Dynamic Ranges',
    shortDesc: 'Handle interleaved live array updates AND range sum/min/max queries in O(log N) where static Prefix Sums fail.',
    iconName: 'Network',
    overviewSummary:
      'Static Prefix Sums break the moment elements are UPDATED between queries (rebuilding takes O(N)!). Fenwick Trees (Binary Indexed Trees) and Segment Trees organize range summaries into a binary hierarchy so BOTH updates and `[L..R]` range queries finish in blazing-fast O(log N)!',
    variants: [
      {
        id: 'fenwick-tree-bit',
        name: 'Fenwick Tree (Binary Indexed Tree / BIT)',
        subtitle: 'Just 10 lines of code! Uses `i += i & -i` and `i -= i & -i` for ultra-fast O(log N) point update & prefix sum',
        tag: '10-Line Magic',
        timeComplexity: 'O(log N) update & prefix query',
        spaceComplexity: 'O(N) (exact size N + 1)',
        eli10Analogy:
          'Imagine climbing stairs numbered 1 to 16 where each step holds a box covering a power-of-2 chunk of steps behind it (Step 16 covers 1..16, Step 12 covers 9..12, Step 13 covers just 13). To find the sum of Steps `1..13`, you only open **3 boxes**: `bit[13]` (13), `bit[12]` (9..12), and `bit[8]` (1..8)—just jump by stripping the lowest 1-bit (`13 → 12 → 8 → 0`)!',
        confidenceCheck: {
          question: 'When should you pick a Fenwick Tree (BIT) over a static Prefix Sum array?',
          options: [
            { id: 'a', text: 'When the array has LIVE point updates (`arr[idx] += delta`) mixed in between range sum queries (`sum(L..R)`)!', correct: true },
            { id: 'b', text: 'When the array never changes at all.', correct: false },
          ],
          explanation: 'Static array = O(1) Prefix Sum. Live updates + Sum/XOR queries = 10-line O(log N) Fenwick Tree!',
        },
        practiceProblems: [
          { title: 'Range Sum Query - Mutable', platform: 'LeetCode 307', difficulty: 'Medium', url: 'https://leetcode.com/problems/range-sum-query-mutable/' },
          { title: 'Dynamic Range Sum Queries', platform: 'CSES 1648', difficulty: 'Medium', url: 'https://cses.fi/problemset/task/1648' },
          { title: 'Count of Smaller Numbers After Self', platform: 'LeetCode 315', difficulty: 'Hard', url: 'https://leetcode.com/problems/count-of-smaller-numbers-after-self/' },
        ],
        howItWorks: {
          headline: '1-indexed array where `bit[i]` stores the sum of the last `LSB(i) = (i & -i)` elements.',
          mentalModel:
            'Every number `i` in binary is a sum of powers of 2 (e.g., `13 = 8 + 4 + 1`). `query(i)` adds `bit[i]` and jumps down via `i -= i & -i` (~log₂ N jumps). `add(i, delta)` updates `bit[i]` and climbs up to parent ranges via `i += i & -i`!',
          invariant:
            'For every 1-based index `i`, `bit[i]` always equals the exact sum of `arr[i - (i & -i) + 1 ... i]`.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Rebuilding Prefix Sum After Each Update',
              complexity: 'Time: O(Q × N)',
              description: 'Updating arr[0] forces rewriting all N prefix sums on every update query.',
              operationsFor100k: '10¹⁰ ops → TLE!',
            },
            optimal: {
              title: 'Fenwick Tree (BIT)',
              complexity: 'Time: O(Q log N) | Space: O(N)',
              description: 'Only touches ~17 cells per update or query, with tiny constant factor and 10 lines of code!',
              operationsFor100k: '~1.7×10⁶ ops → 0.01s AC!',
            },
          },
          workflowSteps: [
            { step: '1. Allocate 1-Indexed `bit[N + 1]`', detail: 'CRITICAL: Fenwick Trees MUST be 1-indexed (`1 .. N`) because `0 & -0 == 0` loops forever!' },
            { step: '2. Point Update (`add(i, delta)`)', detail: '`for (; i <= n; i += i & -i) bit[i] += delta;`.' },
            { step: '3. Prefix & Range Query (`sum(L..R)`)', detail: '`query(R) - query(L - 1)`, where `query(i)` sums `bit[i]` while stepping `i -= i & -i`.' },
          ],
        },
        whenToApply: {
          prerequisites: [
            { title: 'Invertible Operation (+, XOR) with Interleaved Updates & Queries', desc: 'Requires `range(L..R) = prefix(R) - prefix(L - 1)`.' },
          ],
          constraintSignals: [
            { constraint: 'Q ≤ 2×10⁵ mixed Point Updates + Range Sum Queries', meaning: 'Fenwick Tree is shorter, faster, and uses half the RAM of a Segment Tree!', verdict: 'BIT Signal' },
          ],
          whenNotToApply: [
            {
              trap: 'Dynamic Range MINIMUM or MAXIMUM Queries',
              whyItFails: 'You cannot subtract `min(1..R) - min(1..L-1)` because `min`/`max` has no inverse!',
              insteadUse: 'Segment Tree (for dynamic range min/max) or Sparse Table (for static O(1) range min/max).',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Process two types of queries: (1) update arr[k] to u, (2) return sum of values in range [a, b]..."',
            signalType: 'Dynamic Range Sum',
            translation: 'Use Fenwick Tree: call `add(k, u - arr[k])` to update, and `query(b) - query(a - 1)` to answer!',
            example: 'Range Sum Query - Mutable / CSES Dynamic Range Sum',
          },
        ],
        templates: {
          cpp: `// Fenwick Tree / Binary Indexed Tree (1-indexed) (C++)
struct Fenwick {
    int n;
    vector<long long> bit;
    Fenwick(int n) : n(n), bit(n + 1, 0) {}

    void add(int i, long long delta) {
        for (; i <= n; i += i & -i) bit[i] += delta;
    }
    long long query(int i) const {
        long long sum = 0;
        for (; i > 0; i -= i & -i) sum += bit[i];
        return sum;
    }
    long long rangeSum(int L, int R) const {
        return query(R) - query(L - 1);
    }
};`,
          rust: `// Fenwick Tree / Binary Indexed Tree (1-indexed) (Rust)
struct Fenwick {
    n: usize,
    bit: Vec<i64>,
}

impl Fenwick {
    fn new(n: usize) -> Self {
        Self { n, bit: vec![0; n + 1] }
    }

    fn add(&mut self, mut i: usize, delta: i64) {
        while i <= self.n {
            self.bit[i] += delta;
            i += i & i.wrapping_neg(); // Two's-complement LSB(i) = i & -i
        }
    }

    fn query(&self, mut i: usize) -> i64 {
        let mut sum = 0;
        while i > 0 {
            sum += self.bit[i];
            i -= i & i.wrapping_neg();
        }
        sum
    }

    fn range_sum(&self, l: usize, r: usize) -> i64 {
        self.query(r) - self.query(l - 1)
    }
}`,
          python: `# Fenwick Tree / Binary Indexed Tree (1-indexed) (Python)
class Fenwick:
    def __init__(self, n: int):
        self.n = n
        self.bit = [0] * (n + 1)

    def add(self, i: int, delta: int) -> None:
        while i <= self.n:
            self.bit[i] += delta
            i += i & -i

    def query(self, i: int) -> int:
        s = 0
        while i > 0:
            s += self.bit[i]
            i -= i & -i
        return s

    def range_sum(self, L: int, R: int) -> int:
        return self.query(R) - self.query(L - 1)`,
          java: `// Fenwick Tree / Binary Indexed Tree (1-indexed) (Java)
class Fenwick {
    int n;
    long[] bit;
    public Fenwick(int n) { this.n = n; this.bit = new long[n + 1]; }

    public void add(int i, long delta) {
        for (; i <= n; i += i & -i) bit[i] += delta;
    }
    public long query(int i) {
        long s = 0;
        for (; i > 0; i -= i & -i) s += bit[i];
        return s;
    }
    public long rangeSum(int L, int R) { return query(R) - query(L - 1); }
}`,
        },
      },
      {
        id: 'segment-tree',
        name: 'Segment Tree (Range Min / Max / Sum + Lazy Prop)',
        subtitle: 'Binary tournament tree over array ranges—handles ANY associative query (min, max, gcd, sum) in O(log N)!',
        tag: 'Universal Range Boss',
        timeComplexity: 'O(N) build | O(log N) update & query',
        spaceComplexity: 'O(4N) tree array',
        eli10Analogy:
          'Picture a sports tournament bracket of 8 teams (the leaves at the bottom). Every match above holds the WINNER (min/max/sum) of the two teams below it, all the way up to the Root covering `[0..7]`. If Team #3 gets a new score, you only replay the **3 matches straight up to the top** (`log₂ N`)! And to ask for the winner of `[2..6]`, you grab at most 2–3 pre-computed bracket nodes instead of checking all 5 teams!',
        confidenceCheck: {
          question: 'When a Segment Tree query `[qL .. qR]` completely covers a tree node’s segment `[L .. R]` (`qL <= L && R <= qR`), what should the query function do?',
          options: [
            { id: 'a', text: 'Stop immediately and return `tree[node]` in O(1)! That early return guarantees we visit at most ~4 log N nodes!', correct: true },
            { id: 'b', text: 'Keep recursing all the way down to every leaf inside `[L .. R]`.', correct: false },
          ],
          explanation: 'Returning immediately on total overlap is the secret behind Segment Tree’s O(log N) speed!',
        },
        practiceProblems: [
          { title: 'Dynamic Range Minimum Queries', platform: 'CSES 1649', difficulty: 'Medium', url: 'https://cses.fi/problemset/task/1649' },
          { title: 'Range Update Queries (Lazy Prop)', platform: 'CSES 1651', difficulty: 'Medium', url: 'https://cses.fi/problemset/task/1651' },
          { title: 'My Calendar III', platform: 'LeetCode 732', difficulty: 'Hard', url: 'https://leetcode.com/problems/my-calendar-iii/' },
        ],
        howItWorks: {
          headline: 'Each node `p` represents range `[L..R]`, splitting into left child `2*p` (`[L..mid]`) and right child `2*p+1` (`[mid+1..R]`).',
          mentalModel:
            'Because it merges two sub-ranges directly (`combine(leftChild, rightChild)`), a Segment Tree handles **Range Min, Range Max, Range GCD, Range Sum**, and with **Lazy Propagation** (a `lazy[p]` sticky note pushed down only when needed) even **O(log N) Range Updates + Range Queries**!',
          invariant:
            'Every internal node `tree[p]` always stores `combine(tree[2*p], tree[2*p + 1])`, covering the exact contiguous interval `[L .. R]`.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Scanning [qL .. qR] Per Query',
              complexity: 'Time: O(Q × N)',
              description: 'Finding the minimum over `[qL..qR]` linearly fails when Q = 2×10⁵ and N = 2×10⁵.',
              operationsFor100k: '4×10¹⁰ ops → TLE!',
            },
            optimal: {
              title: 'Segment Tree',
              complexity: 'Time: O(N + Q log N) | Space: O(4N)',
              description: 'Answers arbitrary live range min/max/gcd/sum queries and updates in O(log N)!',
              operationsFor100k: '~3.4×10⁶ ops → 0.04s AC!',
            },
          },
          workflowSteps: [
            { step: '1. Build Bottom-Up in O(N)', detail: 'Leaves store `arr[L]`; internal nodes set `tree[p] = combine(tree[2*p], tree[2*p+1])`.' },
            { step: '2. Point Update in O(log N)', detail: 'Walk down one branch to leaf `idx`, update it, and recompute parents on the way back up.' },
            { step: '3. Range Query `[qL..qR]` (3 Cases)', detail: '(a) No overlap → return identity (`0` for sum, `+∞` for min). (b) Total overlap → return `tree[p]`. (c) Partial overlap → combine left & right recursive calls!' },
          ],
        },
        whenToApply: {
          prerequisites: [
            { title: 'Dynamic Range Min/Max/GCD or Mixed Range Updates + Range Queries', desc: 'Anything Fenwick Tree cannot handle because it lacks an inverse or needs Lazy Propagation.' },
          ],
          constraintSignals: [
            { constraint: 'Q ≤ 2×10⁵ Live Range Min/Max/Update Queries', meaning: 'Segment Tree is the gold-standard Swiss Army knife.', verdict: 'SegTree Signal' },
          ],
          whenNotToApply: [
            {
              trap: 'Static Array with Range Min Queries & ZERO Updates',
              whyItFails: 'Segment Tree works in O(log N), but a **Sparse Table** answers static RMQ in **O(1)** time!',
              insteadUse: 'Sparse Table (for static O(1) RMQ) or Prefix Sums (for static O(1) sum).',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Update element at index k to u, and query the MINIMUM / MAXIMUM value in [a, b]..."',
            signalType: 'Dynamic RMQ Segment Tree',
            translation: 'Use a `4*N` Segment Tree with `combine(a, b) = min(a, b)` and identity `+INF`!',
            example: 'CSES Dynamic Range Minimum Queries',
          },
        ],
        templates: {
          cpp: `// Segment Tree Template (Range Sum / Change '+' to min() for RMQ!) (C++)
struct SegTree {
    int n;
    vector<long long> tree;
    SegTree(const vector<int>& a) : n(a.size()), tree(4 * n, 0) {
        build(1, 0, n - 1, a);
    }
    void build(int p, int L, int R, const vector<int>& a) {
        if (L == R) { tree[p] = a[L]; return; }
        int mid = (L + R) / 2;
        build(2 * p, L, mid, a);
        build(2 * p + 1, mid + 1, R, a);
        tree[p] = tree[2 * p] + tree[2 * p + 1];
    }
    void update(int p, int L, int R, int idx, long long val) {
        if (L == R) { tree[p] = val; return; }
        int mid = (L + R) / 2;
        if (idx <= mid) update(2 * p, L, mid, idx, val);
        else update(2 * p + 1, mid + 1, R, idx, val);
        tree[p] = tree[2 * p] + tree[2 * p + 1];
    }
    long long query(int p, int L, int R, int qL, int qR) const {
        if (qR < L || R < qL) return 0;            // No overlap
        if (qL <= L && R <= qR) return tree[p];    // Total overlap!
        int mid = (L + R) / 2;
        return query(2 * p, L, mid, qL, qR) + query(2 * p + 1, mid + 1, R, qL, qR);
    }
};`,
          rust: `// Segment Tree Template (Range Sum / Change '+' to .min() for RMQ!) (Rust)
struct SegTree {
    n: usize,
    tree: Vec<i64>,
}

impl SegTree {
    fn new(a: &[i64]) -> Self {
        let n = a.len();
        let mut st = Self { n, tree: vec![0; 4 * n.max(1)] };
        if n > 0 { st.build(1, 0, n - 1, a); }
        st
    }

    fn build(&mut self, p: usize, l: usize, r: usize, a: &[i64]) {
        if l == r { self.tree[p] = a[l]; return; }
        let mid = l + (r - l) / 2;
        self.build(2 * p, l, mid, a);
        self.build(2 * p + 1, mid + 1, r, a);
        self.tree[p] = self.tree[2 * p] + self.tree[2 * p + 1];
    }

    fn update(&mut self, p: usize, l: usize, r: usize, idx: usize, val: i64) {
        if l == r { self.tree[p] = val; return; }
        let mid = l + (r - l) / 2;
        if idx <= mid { self.update(2 * p, l, mid, idx, val); }
        else { self.update(2 * p + 1, mid + 1, r, idx, val); }
        self.tree[p] = self.tree[2 * p] + self.tree[2 * p + 1];
    }

    fn query(&self, p: usize, l: usize, r: usize, ql: usize, qr: usize) -> i64 {
        if qr < l || r < ql { return 0; }              // No overlap
        if ql <= l && r <= qr { return self.tree[p]; } // Total overlap!
        let mid = l + (r - l) / 2;
        self.query(2 * p, l, mid, ql, qr) + self.query(2 * p + 1, mid + 1, r, ql, qr)
    }
}`,
          python: `# Iterative Segment Tree Template (Super Fast in Python!)
class SegTree:
    def __init__(self, arr: list[int]):
        self.n = len(arr)
        self.tree = [0] * (2 * self.n)
        for i, v in enumerate(arr):
            self.tree[self.n + i] = v
        for i in range(self.n - 1, 0, -1):
            self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]

    def update(self, idx: int, val: int) -> None:
        i = idx + self.n
        self.tree[i] = val
        while i > 1:
            i //= 2
            self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]

    def query(self, L: int, R: int) -> int:  # Inclusive [L..R]
        res = 0
        L += self.n; R += self.n
        while L <= R:
            if L % 2 == 1: res += self.tree[L]; L += 1
            if R % 2 == 0: res += self.tree[R]; R -= 1
            L //= 2; R //= 2
        return res`,
          java: `// Segment Tree Template (Java)
class SegTree {
    int n;
    long[] tree;
    public SegTree(int[] a) {
        n = a.length; tree = new long[4 * n];
        build(1, 0, n - 1, a);
    }
    void build(int p, int L, int R, int[] a) {
        if (L == R) { tree[p] = a[L]; return; }
        int m = (L + R) / 2;
        build(2 * p, L, m, a); build(2 * p + 1, m + 1, R, a);
        tree[p] = tree[2 * p] + tree[2 * p + 1];
    }
    public long query(int p, int L, int R, int qL, int qR) {
        if (qR < L || R < qL) return 0;
        if (qL <= L && R <= qR) return tree[p];
        int m = (L + R) / 2;
        return query(2 * p, L, m, qL, qR) + query(2 * p + 1, m + 1, R, qL, qR);
    }
}`,
        },
      },
    ],
  },
  {
    id: 'string-algorithms',
    title: 'String Algorithms (Trie & KMP)',
    category: 'DP, Recursion & Math',
    badge: 'Prefix Trees & O(N) Matching',
    shortDesc: 'Search dictionaries & autocomplete prefixes in O(L) with a Trie, or match substrings in O(N + M) with KMP / Rolling Hash.',
    iconName: 'Type',
    overviewSummary:
      'Naive string matching restarts from scratch on every mismatch (O(N × M)). String Algorithms eliminate redundant character comparisons: **Tries** merge shared prefixes into a tree for O(L) word & XOR queries, while **KMP (Knuth-Morris-Pratt)** and **Z-Algorithm / Rolling Hash** match substrings in linear O(N + M) time!',
    variants: [
      {
        id: 'trie-prefix-tree',
        name: 'Trie (Prefix Tree & Bitwise Trie)',
        subtitle: 'Walk character-by-character from root (`node = node.child[ch]`) for O(L) insert, search & prefix autocomplete',
        tag: 'Prefix Dictionary',
        timeComplexity: 'O(L) per word (independent of dictionary size!)',
        spaceComplexity: 'O(Total Characters × Alphabet)',
        eli10Analogy:
          'Imagine a hallway of 26 doors labeled `a` through `z`. To store `"cat"` and `"car"`, you walk through door `c` → door `a`, and ONLY at the 3rd letter do you split into door `t` (putting a gold star "Word Ends Here!") and door `r` (gold star!). Even if your dictionary has 1,000,000 words, checking if `"car"` exists only walks through **3 doors**!',
        confidenceCheck: {
          question: 'Why does a Trie beat a Hash Set when you need to answer "Does ANY word in my dictionary start with prefix `"pre"`?"',
          options: [
            { id: 'a', text: 'A Hash Set only checks FULL word equality! A Trie walks `p → r → e` in just 3 steps (O(L)) regardless of whether there are 10 or 1,000,000 words!', correct: true },
            { id: 'b', text: 'Hash Sets cannot store strings.', correct: false },
          ],
          explanation: 'Shared prefix paths make Tries unstoppable for autocomplete, word search boards, and even Max-XOR Bitwise Tries!',
        },
        practiceProblems: [
          { title: 'Implement Trie (Prefix Tree)', platform: 'LeetCode 208', difficulty: 'Medium', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/' },
          { title: 'Word Search II', platform: 'LeetCode 212', difficulty: 'Hard', url: 'https://leetcode.com/problems/word-search-ii/' },
          { title: 'Maximum XOR of Two Numbers in an Array (Bit Trie)', platform: 'LeetCode 421', difficulty: 'Medium', url: 'https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/' },
        ],
        howItWorks: {
          headline: 'Each Trie node holds 26 child pointers (`a..z`) + an `isEnd` flag; walk down 1 edge per character.',
          mentalModel:
            'Bonus Pro Trick — **Bitwise Trie**: Instead of 26 letters `a..z`, use just 2 children (`0` and `1`) for the 31 bits of an integer from MSB to LSB! To maximize `x ^ y`, greedily walk toward the OPPOSITE bit (`1 - bit`) at every level in O(31) = O(1) time!',
          invariant:
            'Every path from the Root to node `u` spells a unique prefix shared by all words in `u`’s subtree.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Scanning Every Word in Dictionary for Prefix',
              complexity: 'Time: O(Q × N × L)',
              description: 'Checking every stored word against a prefix query takes too long for large dictionaries.',
              operationsFor100k: '>10⁹ char comparisons → TLE!',
            },
            optimal: {
              title: 'Trie (Prefix Tree)',
              complexity: 'Time: O(L) per query | Space: O(Total chars)',
              description: 'Runtime depends ONLY on the query word length `L`, never on dictionary size `N`!',
              operationsFor100k: 'L=10 → 10 array jumps (0.0001ms!)',
            },
          },
          workflowSteps: [
            { step: '1. Start at Root Node (`cur = root`)', detail: 'Every insert or query begins at the shared empty root.' },
            { step: '2. Follow or Create Edge `c - "a"`', detail: 'For each character `ch` in word: if `cur->child[idx]` is missing, allocate it (on insert) or return `false` (on search).' },
            { step: '3. Mark or Check `cur->isEnd`', detail: 'Set `cur->isEnd = true` on insert. `startsWith(prefix)` just checks if the path exists; `search(word)` also checks `cur->isEnd`!' },
          ],
        },
        whenToApply: {
          prerequisites: [
            { title: 'Prefix Matching, Dictionary Autocomplete, Multi-Word Grid Search, or Max-XOR', desc: 'Whenever multiple strings share prefixes or you need bitwise opposite-bit greedy search.' },
          ],
          constraintSignals: [
            { constraint: '"startsWith(prefix)", "Autocomplete", "Maximum XOR pair" + N ≤ 10⁵', meaning: 'Classic Character Trie or 2-branch Bitwise Trie!', verdict: 'Trie Signal' },
          ],
          whenNotToApply: [
            {
              trap: 'Finding a Substring ANYWHERE Inside One Long Text (Not Prefixes)',
              whyItFails: 'A plain Trie only checks prefixes starting at index 0 of stored words.',
              insteadUse: 'KMP, Z-Algorithm, or Rolling Hash (Rabin-Karp).',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Design a dictionary supporting insert(word), search(word), and startsWith(prefix)..."',
            signalType: 'Classic Character Trie',
            translation: 'Use `TrieNode` with `int next[26]` and `bool isEnd`.',
            example: 'Implement Trie / Word Search II',
          },
          {
            phrase: '"Find the maximum value of nums[i] XOR nums[j] across an array of 10⁵ numbers..."',
            signalType: 'Bitwise 0/1 Trie',
            translation: 'Insert 31-bit binary representations MSB-first into a 2-child Trie; to query `x`, greedily pick the opposite bit branch whenever it exists!',
            example: 'Maximum XOR of Two Numbers (LC 421)',
          },
        ],
        templates: {
          cpp: `// Compact Array-Backed Trie Template (C++)
// Fast, zero heap-pointer fragmentation!
struct Trie {
    vector<array<int, 26>> nxt;
    vector<bool> isEnd;

    Trie() { nxt.push_back({}); nxt[0].fill(-1); isEnd.push_back(false); }

    void insert(const string& word) {
        int u = 0;
        for (char c : word) {
            int idx = c - 'a';
            if (nxt[u][idx] == -1) {
                nxt[u][idx] = nxt.size();
                nxt.push_back({}); nxt.back().fill(-1);
                isEnd.push_back(false);
            }
            u = nxt[u][idx];
        }
        isEnd[u] = true;
    }

    bool startsWith(const string& prefix) const {
        int u = 0;
        for (char c : prefix) {
            int idx = c - 'a';
            if (nxt[u][idx] == -1) return false;
            u = nxt[u][idx];
        }
        return true;
    }
};`,
          rust: `// Compact Array-Backed Trie Template (Rust)
// Cache-friendly Vec arena: zero heap-pointer fragmentation!
struct Trie {
    nxt: Vec<[usize; 26]>,
    is_end: Vec<bool>,
}

impl Trie {
    fn new() -> Self {
        Self { nxt: vec![[0; 26]], is_end: vec![false] } // Node 0 = Root
    }

    fn insert(&mut self, word: &str) {
        let mut u = 0;
        for &b in word.as_bytes() {
            let idx = (b - b'a') as usize;
            if self.nxt[u][idx] == 0 {
                let next_id = self.nxt.len();
                self.nxt[u][idx] = next_id;
                self.nxt.push([0; 26]);
                self.is_end.push(false);
            }
            u = self.nxt[u][idx];
        }
        self.is_end[u] = true;
    }

    fn starts_with(&self, prefix: &str) -> bool {
        let mut u = 0;
        for &b in prefix.as_bytes() {
            let idx = (b - b'a') as usize;
            if self.nxt[u][idx] == 0 { return false; }
            u = self.nxt[u][idx];
        }
        true
    }
}`,
          python: `# Clean Dictionary-Backed Trie Template (Python)
class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node['#'] = True  # End-of-word marker

    def search(self, word: str) -> bool:
        node = self.root
        for ch in word:
            if ch not in node: return False
            node = node[ch]
        return '#' in node

    def starts_with(self, prefix: str) -> bool:
        node = self.root
        for ch in prefix:
            if ch not in node: return False
            node = node[ch]
        return True`,
          java: `// Trie (Prefix Tree) Template (Java)
class Trie {
    static class Node { Node[] child = new Node[26]; boolean isEnd; }
    private final Node root = new Node();

    public void insert(String word) {
        Node u = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (u.child[idx] == null) u.child[idx] = new Node();
            u = u.child[idx];
        }
        u.isEnd = true;
    }
    public boolean startsWith(String prefix) {
        Node u = root;
        for (char c : prefix.toCharArray()) {
            int idx = c - 'a';
            if (u.child[idx] == null) return false;
            u = u.child[idx];
        }
        return true;
    }
}`,
        },
      },
      {
        id: 'kmp-pattern-matching',
        name: 'KMP Prefix Function (LPS) & Rolling Hash',
        subtitle: 'Precompute Longest Proper Prefix-Suffix (LPS / pi[]) so mismatches NEVER slide backward in the text → O(N + M)!',
        tag: 'O(N + M) Matching',
        timeComplexity: 'O(N + M)',
        spaceComplexity: 'O(M) LPS array',
        eli10Analogy:
          'Suppose you are searching for `"ABABC"` inside `"ABABABC"`. You match `"ABAB"` and then hit a mismatch on the 5th letter (`A` vs `C`). A naive algorithm backs up and starts over from index 1! KMP says: "Wait! The `"AB"` at the END of `"ABAB"` is ALREADY identical to the `"AB"` at the START of `"ABABC"`! Keep those 2 matched letters and immediately compare the next character!"',
        confidenceCheck: {
          question: 'What does `lps[i]` (also called `pi[i]`) store in KMP for a pattern `P`?',
          options: [
            { id: 'a', text: 'The length of the longest proper prefix of `P[0..i]` that is ALSO a suffix of `P[0..i]`—telling us exactly where to fallback on a mismatch!', correct: true },
            { id: 'b', text: 'The ASCII code of character `P[i]`.', correct: false },
          ],
          explanation: 'On any mismatch at `j`, falling back to `j = lps[j - 1]` skips all redundant re-checks so `i` in the text NEVER moves backward!',
        },
        practiceProblems: [
          { title: 'Find the Index of the First Occurrence in a String', platform: 'LeetCode 28', difficulty: 'Easy', url: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/' },
          { title: 'Shortest Palindrome (KMP Trick)', platform: 'LeetCode 214', difficulty: 'Hard', url: 'https://leetcode.com/problems/shortest-palindrome/' },
          { title: 'String Matching', platform: 'CSES 1753', difficulty: 'Medium', url: 'https://cses.fi/problemset/task/1753' },
        ],
        howItWorks: {
          headline: 'Build `lps[0..M-1]` on the pattern in O(M), then scan text forward in O(N) without ever moving text pointer `i` backward!',
          mentalModel:
            'Alternative: **Polynomial Rolling Hash (Rabin-Karp)** treats a string like a base-31 number mod `10⁹+7` so any substring `[L..R]` has an O(1) hash fingerprint via prefix hashes! KMP is 100% deterministic with zero hash collisions.',
          invariant:
            'At every step of KMP, `j` equals the length of the longest prefix of `pattern` that matches the suffix ending at `text[i - 1]`.',
          bruteForceComparison: {
            bruteForce: {
              title: 'Naive Nested Substring Comparison',
              complexity: 'Time: O(N × M)',
              description: 'On text `"AAAA...AAAB"` and pattern `"AAA...AB"`, resets to `i + 1` every time → 10¹⁰ checks!',
              operationsFor100k: '10¹⁰ ops → TLE!',
            },
            optimal: {
              title: 'KMP Algorithm (Prefix Function)',
              complexity: 'Time: O(N + M) | Space: O(M)',
              description: 'Text pointer `i` moves forward strictly N times, and fallback `j = lps[j-1]` runs at most N times total!',
              operationsFor100k: '≤ 200,000 ops → 0.01s AC!',
            },
          },
          workflowSteps: [
            { step: '1. Build `lps[]` on Pattern in O(M)', detail: 'Maintain matched prefix length `len`. If `P[i] == P[len]`, `lps[i] = ++len`; else fallback `len = lps[len - 1]`.' },
            { step: '2. Scan Text Left-to-Right', detail: 'While `j > 0 && text[i] != pat[j]`, fallback `j = lps[j - 1]`.' },
            { step: '3. Record Match When `j == M`', detail: 'Match found starting at `i - M + 1`! Set `j = lps[j - 1]` to continue finding overlapping matches!' },
          ],
        },
        whenToApply: {
          prerequisites: [
            { title: 'Exact Substring Search, String Periodicity, or Prefix-Suffix Borders', desc: 'Finding all occurrences of `P` in `T`, checking if a string is a repeated pattern (`n % (n - lps[n-1]) == 0`), or finding longest palindrome prefix (`s + "#" + rev(s)`).' },
          ],
          constraintSignals: [
            { constraint: 'Text length N ≤ 10⁶ & Pattern length M ≤ 10⁶', meaning: 'O(N×M) fails; KMP / Z-Algorithm / Rolling Hash runs in O(N + M)!', verdict: 'KMP Signal' },
          ],
          whenNotToApply: [
            {
              trap: 'Matching 1,000 Different Patterns Simultaneously Against One Text',
              whyItFails: 'Running KMP 1,000 times takes O(1000 × N). Instead combine a Trie + KMP failure links (**Aho-Corasick**) or Rolling Hash + HashSet!',
              insteadUse: 'Rolling Hash + HashSet (for fixed-length patterns) or Aho-Corasick.',
            },
          ],
        },
        cluesToLookOutFor: [
          {
            phrase: '"Count all occurrences of pattern P inside text T (|T|, |P| ≤ 10⁶)..."',
            signalType: 'KMP / Z-Algorithm',
            translation: 'Compute `lps[]` on `P` (or `P + "#" + T`) and count every index where `lps[k] == |P|`!',
            example: 'CSES String Matching / Find First Occurrence',
          },
          {
            phrase: '"Check if string S can be constructed by repeating a substring multiple times..."',
            signalType: 'KMP Periodicity Property',
            translation: 'Compute `k = lps[n - 1]`. S is periodic iff `k > 0 && n % (n - k) == 0`!',
            example: 'Repeated Substring Pattern (LC 459)',
          },
        ],
        templates: {
          cpp: `// KMP Prefix Function (LPS) & O(N + M) Pattern Search (C++)
vector<int> buildLPS(const string& p) {
    int m = p.size();
    vector<int> lps(m, 0);
    for (int i = 1, len = 0; i < m; i++) {
        while (len > 0 && p[i] != p[len]) len = lps[len - 1];
        if (p[i] == p[len]) len++;
        lps[i] = len;
    }
    return lps;
}

vector<int> kmpSearch(const string& text, const string& pat) {
    vector<int> lps = buildLPS(pat), matches;
    for (int i = 0, j = 0; i < (int)text.size(); i++) {
        while (j > 0 && text[i] != pat[j]) j = lps[j - 1];
        if (text[i] == pat[j]) j++;
        if (j == (int)pat.size()) {
            matches.push_back(i - j + 1); // Found match!
            j = lps[j - 1];               // Allow overlapping matches
        }
    }
    return matches;
}`,
          rust: `// KMP Prefix Function (LPS) & O(N + M) Pattern Search (Rust)
fn build_lps(p: &[u8]) -> Vec<usize> {
    let mut lps = vec![0; p.len()];
    let mut len = 0;
    for i in 1..p.len() {
        while len > 0 && p[i] != p[len] {
            len = lps[len - 1];
        }
        if p[i] == p[len] {
            len += 1;
        }
        lps[i] = len;
    }
    lps
}

fn kmp_search(text: &[u8], pat: &[u8]) -> Vec<usize> {
    if pat.is_empty() { return vec![]; }
    let lps = build_lps(pat);
    let mut matches = Vec::new();
    let mut j = 0;
    for i in 0..text.len() {
        while j > 0 && text[i] != pat[j] {
            j = lps[j - 1];
        }
        if text[i] == pat[j] {
            j += 1;
        }
        if j == pat.len() {
            matches.push(i + 1 - j); // Found match!
            j = lps[j - 1];          // Allow overlapping matches
        }
    }
    matches
}`,
          python: `# KMP Prefix Function (LPS) & O(N + M) Pattern Search (Python)
def build_lps(p: str) -> list[int]:
    lps = [0] * len(p)
    length = 0
    for i in range(1, len(p)):
        while length > 0 and p[i] != p[length]:
            length = lps[length - 1]
        if p[i] == p[length]:
            length += 1
        lps[i] = length
    return lps

def kmp_search(text: str, pat: str) -> list[int]:
    lps = build_lps(pat)
    matches, j = [], 0
    for i, ch in enumerate(text):
        while j > 0 and ch != pat[j]:
            j = lps[j - 1]
        if ch == pat[j]:
            j += 1
        if j == len(pat):
            matches.append(i - j + 1)
            j = lps[j - 1]
    return matches`,
          java: `// KMP Prefix Function (LPS) & Pattern Search (Java)
public int[] buildLPS(String p) {
    int[] lps = new int[p.length()];
    for (int i = 1, len = 0; i < p.length(); i++) {
        while (len > 0 && p.charAt(i) != p.charAt(len)) len = lps[len - 1];
        if (p.charAt(i) == p.charAt(len)) len++;
        lps[i] = len;
    }
    return lps;
}`,
        },
      },
    ],
  },
];
