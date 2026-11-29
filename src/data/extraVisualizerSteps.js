// Step generators & rich visual data (Graphs, 2D DP Tables, Trees, Heaps, Strings) for all 12 new sub-patterns + smart Predict Mode distractors

export const EXTRA_PRESET_CONFIGS = {
  'monotonic-deque': {
    title: 'Sliding Window Maximum via Monotonic Deque (Size K)',
    defaultArray: [1, 3, -1, -3, 5, 3, 6, 7],
    defaultTarget: 3,
    targetLabel: 'Window Size (K)',
    description: 'Watch smaller elements get kicked out of the back of the Deque while expired indices leave from the front!',
  },
  'dfs-trees-cycles': {
    title: '3-Color Directed DFS (Active Path Cycle Detection)',
    defaultArray: [0, 1, 2, 3, 4],
    defaultTarget: 1,
    targetLabel: 'Include Back-Edge Cycle (1=Yes, 0=DAG)',
    description: 'State 0 = Unvisited, State 1 = Active Recursion Path (Yellow), State 2 = Finished (Green). Hitting State 1 confirms a cycle!',
  },
  'dijkstra-shortest-path': {
    title: "Dijkstra's Shortest Path (Min-Heap Edge Relaxation)",
    defaultArray: [4, 1, 2, 5, 1, 3],
    defaultTarget: 0,
    targetLabel: 'Source Node (0)',
    description: 'Always pops the closest unsettled vertex from the Min-Heap and relaxes its outgoing weighted edges!',
  },
  'dp-2d-knapsack-lcs': {
    title: '2D 0/1 Knapsack Table: Take vs. Skip Every Cell',
    defaultArray: [1, 3, 4, 5],
    defaultTarget: 5,
    targetLabel: 'Max Backpack Capacity W (3..7)',
    description: 'Item values = [15, 20, 30, 50] with weights from your array! Watch each cell compare Skip (above) vs Take (above-left)!',
  },
  'math-sieve-modpow': {
    title: 'Sieve of Eratosthenes: Crossing Off Composite Multiples',
    defaultArray: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    defaultTarget: 12,
    targetLabel: 'Upper Limit N (up to 12)',
    description: 'For each prime p, start crossing out multiples at p × p! Every surviving unmarked number is prime.',
  },
  'top-k-heap': {
    title: 'Top-K Largest Elements (Size-K Min-Heap Bouncer)',
    defaultArray: [12, 5, 28, 19, 3, 41, 17, 33],
    defaultTarget: 3,
    targetLabel: 'K (Keep Top K Largest)',
    description: 'Maintains a Min-Heap of size K. Whenever size exceeds K, the smallest VIP at the top gets evicted!',
  },
  'two-heaps-median': {
    title: 'Two-Heaps Live Running Median (Max-Heap Low + Min-Heap High)',
    defaultArray: [12, 4, 18, 7, 25, 9, 15],
    defaultTarget: 0,
    targetLabel: 'Stream Mode',
    description: 'Splits every arriving number into Lower Max-Heap & Upper Min-Heap so the median always sits right at the tops!',
  },
  'merge-sort-inversions': {
    title: 'Merge Sort Zipper & O(N log N) Inversion Counting',
    defaultArray: [5, 2, 6, 1, 4, 3],
    defaultTarget: 0,
    targetLabel: 'Mode (Inversion Count)',
    description: 'Watch sorted halves merge! Whenever Left[i] > Right[j], ALL remaining elements in Left[i..mid] count as inversions instantly!',
  },
  'fenwick-tree-bit': {
    title: 'Fenwick Tree (BIT): Jumping by Lowest Set Bit (i -= i & -i)',
    defaultArray: [3, 2, 5, 1, 6, 4, 2, 8],
    defaultTarget: 7,
    targetLabel: 'Query Prefix Sum up to 1-based Index (1..8)',
    description: 'Watch query(idx) sum just log₂(N) pre-aggregated BIT buckets by stripping the lowest set 1-bit!',
  },
  'segment-tree': {
    title: 'Segment Tree: O(log N) Tournament Bracket Range Query',
    defaultArray: [4, 2, 7, 5],
    defaultTarget: 2,
    targetLabel: 'Query Right Bound R (Query [1..R])',
    description: 'Nodes covering [qL..qR] completely return immediately in O(1); disjoint nodes stop! Partial nodes recurse!',
  },
  'trie-prefix-tree': {
    title: 'Trie (Prefix Tree): Shared Character Paths & Autocomplete',
    defaultArray: [1, 2, 3],
    defaultTarget: 1,
    targetLabel: 'Mode (Insert cat, car, dog & Search "ca")',
    description: 'Watch words share common prefix edges (`c → a`) and split only where letters differ!',
  },
  'kmp-pattern-matching': {
    title: 'KMP Pattern Matching: Zero Backward Steps via LPS Fallback',
    defaultArray: [0, 0, 1, 2, 0],
    defaultTarget: 0,
    targetLabel: 'Pattern: "ABABC" in "ABABABC"',
    description: 'When text[i] mismatches pat[j], KMP jumps j = lps[j - 1] to preserve the already-matched border prefix!',
  },
};

export const DOMAIN_DISTRACTORS = {
  'monotonic-deque': [
    'Evict Out-of-Window Index from Front (dq.front() <= R - K)',
    'Pop Smaller Dominated Candidates from Back of Deque',
    'Read Current Window Champion from dq.front()',
    'Sort Entire Window of Size K from Scratch',
  ],
  'bfs-shortest-path': [
    'Pop Front Node from FIFO Queue & Discover Unvisited Neighbors',
    'Skip Already-Visited Neighbor Node (dist[v] != -1)',
    'Advance to Next Distance Wavefront Layer (dist + 1)',
    'Backtrack Up Recursion Stack Because Dead End Reached',
  ],
  'dfs-trees-cycles': [
    'Mark Node State = 1 (Visiting) & Recurse to Unvisited Child',
    'Back-Edge to State 1 Ancestor Found → Cycle Confirmed!',
    'Finish All Outgoing Edges & Mark Node State = 2 (Done)',
    'Pop Minimum Distance Node from Priority Queue',
  ],
  'dsu-union-find': [
    'Unite Two Separate Components Under One Leader Root',
    'Cycle Detected! Both Vertices Already Share Same Root Leader',
    'Compress Path So Node Points Directly to Top Root',
    'Remove Edge from Graph & Split Component in Half',
  ],
  'dijkstra-shortest-path': [
    'Pop Closest Unsettled Node from Min-Heap & Relax Outgoing Edges',
    'Skip Stale Min-Heap Entry (popped distance > dist[u])',
    'Shorter Path Discovered! Update dist[v] & Push into Min-Heap',
    'Relaxation Failed (New Distance Is Not Smaller Than Current dist[v])',
  ],
  'dp-1d-knapsack': [
    'Rob Current House: nums[i] + dp[i - 2] Beats Skipping',
    'Skip Current House: Keep dp[i - 1] Since It Yields More Cash',
    'Initialize Base Case dp[0] / dp[1] Before Filling Table',
    'Re-Run Recursion from Scratch Without Table Cache',
  ],
  'dp-2d-knapsack-lcs': [
    'Item Too Heavy (w < wt[i]) → Copy Skip Value Directly Above dp[i-1][w]',
    'Take Item! val[i] + dp[i-1][w - wt[i]] Beats Skipping',
    'Skip Item! Row Above dp[i-1][w] Beats Taking Current Item',
    'Sort Backpack Weights Greedily Without Checking Capacity',
  ],
  'subsets-backtracking': [
    'CHOOSE Element: Push Onto Current Path & Recurse Deeper',
    'UNCHOOSE (Backtrack): Pop Last Element & Explore Skip Branch',
    'Leaf Base Case Reached (idx == N): Save Snapshot Copy of Subset',
    'Shrink Sliding Window Left Pointer (L++)',
  ],
  'top-k-heap': [
    'Push Element into Size-K Min-Heap',
    'Heap Exceeded Size K → Evict Weakest VIP from Top (heap.pop())',
    'Keep Element Inside VIP Top-K Heap (Size ≤ K)',
    'Sort Entire Input Array from Scratch',
  ],
  'two-heaps-median': [
    'Push to Lower Max-Heap & Transfer Max Over to Upper Min-Heap',
    'Upper Min-Heap Larger Than Lower → Rebalance Top Back to Lower',
    'Compute Live Median Directly from Heap Top(s) in O(1)',
    'Evict Expired Element from Front of Queue',
  ],
  'merge-sort-inversions': [
    'Left[i] <= Right[j] → Take Left Element (0 Cross-Inversions)',
    'Left[i] > Right[j] → Count (mid - i + 1) Inversions & Take Right Element!',
    'Split Array at Midpoint & Recurse on Both Halves',
    'Copy Remaining Tail Elements into Merged Buffer',
  ],
  'fenwick-tree-bit': [
    'Add bit[idx] to Running Sum & Jump Down via idx -= (idx & -idx)',
    'Reached idx == 0 → Exact Prefix Sum Complete!',
    'Climb Upward via idx += (idx & -idx) to Update Parent Ranges',
    'Scan Every Array Slot Linearly from 1 to idx',
  ],
  'segment-tree': [
    'Total Overlap (qL <= L && R <= qR) → Return tree[node] Immediately in O(1)!',
    'No Overlap (qR < L || R < qL) → Return 0 & Prune Subtree!',
    'Partial Overlap → Recurse into Left Child (2p) & Right Child (2p+1)',
    'Combine Left & Right Child Answers at Parent Node',
  ],
  'trie-prefix-tree': [
    'Follow Existing Character Edge Down the Shared Prefix Path',
    'Create New Child Node for Unseen Character Edge',
    'Mark End-of-Word Flag (isEnd = true) at Final Character Node',
    'Character Edge Missing → Prefix Not Found (Return False)',
  ],
  'kmp-pattern-matching': [
    'Characters Match! Advance Both Text Pointer i++ and Pattern Pointer j++',
    'Mismatch! Fallback j = lps[j - 1] Without Moving Text Pointer i Backward!',
    'Full Pattern Matched (j == M)! Record Start Index & Fallback j = lps[j - 1]',
    'Mismatch at j == 0 → Advance Text Pointer i++ Alone',
  ],
  'xor-and-bitmasks': [
    'XOR Accumulator with arr[i] (Matching Pairs Cancel Out to 0!)',
    'All Duplicate Pairs Canceled → Remaining Value Is Unique Answer',
    'Flip Lowest Set Bit Using n & (n - 1)',
    'Sort Array to Group Adjacent Duplicates',
  ],
  'math-sieve-modpow': [
    'Number Is Unmarked → Confirmed Prime! Cross Off Multiples Starting at p²',
    'Number Already Marked Composite → Skip Directly to Next Candidate',
    'Cross Out Composite Multiple m = p² + k·p',
    'Reached p² > N → All Remaining Unmarked Numbers Are Guaranteed Prime!',
  ],
};

export function generateExtraSteps(variantId, rawArray, rawTarget) {
  const arr = [...rawArray];
  switch (variantId) {
    case 'monotonic-deque':
      return generateMonotonicDequeSteps(arr, Number(rawTarget));
    case 'dfs-trees-cycles':
      return generateDfsCycleSteps(Number(rawTarget));
    case 'dijkstra-shortest-path':
      return generateDijkstraSteps(arr);
    case 'dp-2d-knapsack-lcs':
      return generateKnapsack2DSteps(arr, Number(rawTarget));
    case 'math-sieve-modpow':
      return generateSieveSteps(Number(rawTarget));
    case 'top-k-heap':
      return generateTopKHeapSteps(arr, Number(rawTarget));
    case 'two-heaps-median':
      return generateTwoHeapsSteps(arr);
    case 'merge-sort-inversions':
      return generateMergeSortInversionSteps(arr);
    case 'fenwick-tree-bit':
      return generateFenwickSteps(arr, Number(rawTarget));
    case 'segment-tree':
      return generateSegmentTreeSteps(arr, Number(rawTarget));
    case 'trie-prefix-tree':
      return generateTrieSteps();
    case 'kmp-pattern-matching':
      return generateKmpSteps();
    default:
      return null;
  }
}

/* --- 1. Monotonic Deque (Sliding Window Max) --- */
function generateMonotonicDequeSteps(arr, rawK) {
  const K = Math.max(2, Math.min(arr.length, rawK || 3));
  const dq = [];
  const ans = [];
  const steps = [];

  steps.push({
    array: [...arr],
    cellBadges: arr.map(() => '—'),
    pointers: { R: 0 },
    windowRange: null,
    eliminatedIndices: [],
    highlightedIndices: [],
    status: 'init',
    metricLabel: 'Deque (Front → Back)',
    metricValue: 'Empty []',
    secondaryLabel: `Window Maxima (K=${K})`,
    secondaryValue: '[]',
    actionTitle: `Initialize Monotonic Decreasing Deque (Window K = ${K})`,
    reasoning: `dq.front() always holds the index of the MAXIMUM value in the current window!`,
  });

  for (let R = 0; R < arr.length; R++) {
    const expired = [];
    if (dq.length > 0 && dq[0] <= R - K) {
      expired.push(dq.shift());
    }
    const popped = [];
    while (dq.length > 0 && arr[dq[dq.length - 1]] <= arr[R]) {
      popped.push(dq.pop());
    }
    dq.push(R);
    if (R >= K - 1) ans.push(arr[dq[0]]);

    const L = Math.max(0, R - K + 1);
    steps.push({
      array: [...arr],
      cellBadges: arr.map((_, i) =>
        i === dq[0] ? 'MAX' : dq.includes(i) ? 'DQ' : popped.includes(i) ? 'KICK' : '—'
      ),
      pointers: { Front: dq[0], R },
      windowRange: { start: L, end: R, label: `Window [${L}..${R}]` },
      eliminatedIndices: [...expired, ...popped],
      highlightedIndices: [dq[0], R],
      status: R >= K - 1 ? 'found' : 'move-left',
      metricLabel: 'Deque Indices [val]',
      metricValue: `[ ${dq.map((idx) => `${idx}(${arr[idx]})`).join(', ')} ]`,
      secondaryLabel: 'Window Maxima So Far',
      secondaryValue: ans.length ? `[${ans.join(', ')}]` : 'Building window...',
      actionTitle:
        popped.length > 0
          ? `R=${R} (${arr[R]}): Kicked Smaller [${popped.map((p) => arr[p]).join(',')}] from Back → Front Max = ${arr[dq[0]]}`
          : expired.length > 0
          ? `R=${R} (${arr[R]}): Expired idx ${expired[0]} from Front → New Max = ${arr[dq[0]]}`
          : `R=${R} (${arr[R]}): Pushed to Back of Deque → Front Max = ${arr[dq[0]]}`,
      reasoning: `Front index ${dq[0]} (value ${arr[dq[0]]}) is the champion of [${L}..${R}] in amortized O(1) per step!`,
    });
  }
  return steps;
}

/* --- 2. 3-Color Directed DFS (Cycle Detection with Live SVG Graph) --- */
function generateDfsCycleSteps(includeCycleFlag) {
  const withCycle = includeCycleFlag !== 0;
  const nodes = [
    { id: 0, label: '0', x: 90, y: 120 },
    { id: 1, label: '1', x: 225, y: 50 },
    { id: 2, label: '2', x: 225, y: 195 },
    { id: 3, label: '3', x: 380, y: 50 },
    { id: 4, label: '4', x: 460, y: 155 },
  ];
  const edges = [
    { u: 0, v: 1 },
    { u: 1, v: 3 },
    { u: 3, v: 4 },
    { u: 0, v: 2 },
    ...(withCycle ? [{ u: 4, v: 1, isCycleEdge: true }] : [{ u: 2, v: 4 }]),
  ];

  const makeGraph = (states, activeNode, activeEdge = null) => ({
    directed: true,
    weighted: false,
    nodes: nodes.map((nd) => ({
      ...nd,
      sub: states[nd.id] === 0 ? 'Unvis' : states[nd.id] === 1 ? 'VISITING' : 'DONE',
      tone:
        nd.id === activeNode
          ? 'active'
          : states[nd.id] === 1
          ? 'warn'
          : states[nd.id] === 2
          ? 'done'
          : 'default',
    })),
    edges: edges.map((e) => ({
      ...e,
      active: activeEdge && activeEdge[0] === e.u && activeEdge[1] === e.v,
      danger: activeEdge && e.isCycleEdge && activeEdge[0] === e.u && activeEdge[1] === e.v,
    })),
  });

  const steps = [];
  const state = [0, 0, 0, 0, 0];

  steps.push({
    array: [...state],
    cellBadges: nodes.map((n) => `Node ${n.id}`),
    pointers: { u: 0 },
    graphView: makeGraph([...state], 0),
    status: 'init',
    metricLabel: 'DFS 3-Color Legend',
    metricValue: '0=Unvisited | 1=On Path | 2=Done',
    secondaryLabel: 'Graph Type',
    secondaryValue: withCycle ? 'Contains Cycle (4 → 1)' : 'DAG (Acyclic)',
    actionTitle: 'Start 3-Color Directed DFS from Node 0',
    reasoning: `Every node starts at state 0. Entering a node sets state = 1 (active recursion stack); finishing all its edges sets state = 2!`,
  });

  const walkOrder = withCycle
    ? [
        { u: 0, edge: null, st: [1, 0, 0, 0, 0], title: 'Enter Node 0 → Mark state[0] = 1 (Visiting)', reason: 'Node 0 is now on the active recursion path. Explore outgoing edge 0 → 1.' },
        { u: 1, edge: [0, 1], st: [1, 1, 0, 0, 0], title: 'Traverse 0 → 1 → Mark state[1] = 1 (Visiting)', reason: 'Active path is [0 → 1]. Next explore edge 1 → 3.' },
        { u: 3, edge: [1, 3], st: [1, 1, 0, 1, 0], title: 'Traverse 1 → 3 → Mark state[3] = 1 (Visiting)', reason: 'Active path is [0 → 1 → 3]. Next explore edge 3 → 4.' },
        { u: 4, edge: [3, 4], st: [1, 1, 0, 1, 1], title: 'Traverse 3 → 4 → Mark state[4] = 1 (Visiting)', reason: 'Active path is [0 → 1 → 3 → 4]. Inspecting outgoing edge 4 → 1...' },
        { u: 1, edge: [4, 1], st: [1, 1, 0, 1, 1], found: true, title: 'CYCLE DETECTED! Edge 4 → 1 Hits state[1] == 1!', reason: 'Because Node 1 is STILL on our active recursion stack (state == 1), edge 4 → 1 closes a directed cycle [1 → 3 → 4 → 1]!' },
      ]
    : [
        { u: 0, edge: null, st: [1, 0, 0, 0, 0], title: 'Enter Node 0 → Mark state[0] = 1 (Visiting)', reason: 'Start DFS at Node 0 and plunge down edge 0 → 1.' },
        { u: 1, edge: [0, 1], st: [1, 1, 0, 0, 0], title: 'Traverse 0 → 1 → Mark state[1] = 1', reason: 'Plunge deeper to Node 3.' },
        { u: 3, edge: [1, 3], st: [1, 1, 0, 1, 0], title: 'Traverse 1 → 3 → Mark state[3] = 1', reason: 'Plunge deeper to Node 4.' },
        { u: 4, edge: [3, 4], st: [1, 1, 0, 1, 2], title: 'Node 4 Has No Outgoing Edges → Mark state[4] = 2 (Done!)', reason: 'Finished Node 4 completely! Backtrack up to Node 3, then Node 1.' },
        { u: 2, edge: [0, 2], st: [1, 2, 1, 2, 2], title: 'Nodes 3 & 1 Done (2). Now Explore 0 → 2 (state[2] = 1)', reason: 'Inspecting edge 2 → 4: Node 4 has state == 2 (already finished on another branch)—NOT a cycle!' },
        { u: 0, edge: [2, 4], st: [2, 2, 2, 2, 2], found: true, title: 'Edge 2 → 4 Hits state[4] == 2 (Safe Cross-Edge!) → Valid DAG!', reason: 'All nodes marked state = 2 with zero back-edges to state 1. Graph is 100% cycle-free (a DAG)!' },
      ];

  for (const w of walkOrder) {
    steps.push({
      array: [...w.st],
      cellBadges: w.st.map((s) => (s === 0 ? 'Unvis' : s === 1 ? 'Active' : 'Done')),
      pointers: { u: w.u },
      graphView: makeGraph(w.st, w.u, w.edge),
      highlightedIndices: [w.u],
      status: w.found ? (withCycle ? 'not-found' : 'found') : 'move-left',
      metricLabel: 'Active Recursion Stack',
      metricValue: `[ ${w.st.map((s, i) => (s === 1 ? `Node ${i}` : null)).filter(Boolean).join(' → ') || 'Empty'} ]`,
      secondaryLabel: 'DFS Verdict',
      secondaryValue: w.found ? (withCycle ? 'CYCLE FOUND!' : 'VALID DAG ✅') : 'Exploring...',
      actionTitle: w.title,
      reasoning: w.reason,
    });
  }

  return steps;
}

/* --- 3. Dijkstra's Shortest Path with Live Weighted SVG Graph --- */
function generateDijkstraSteps(weightInput) {
  const w = (i, fallback) => Math.max(1, Math.min(25, Math.abs(weightInput[i] || fallback)));
  const nodes = [
    { id: 0, label: '0', x: 85, y: 125 },
    { id: 1, label: '1', x: 220, y: 45 },
    { id: 2, label: '2', x: 220, y: 205 },
    { id: 3, label: '3', x: 375, y: 75 },
    { id: 4, label: '4', x: 470, y: 185 },
  ];
  const edges = [
    { u: 0, v: 1, w: w(0, 4) },
    { u: 0, v: 2, w: w(1, 1) },
    { u: 2, v: 1, w: w(2, 2) },
    { u: 1, v: 3, w: w(3, 5) },
    { u: 2, v: 3, w: w(4, 1) },
    { u: 3, v: 4, w: w(5, 3) },
  ];

  const adj = Array.from({ length: 5 }, () => []);
  edges.forEach((e) => adj[e.u].push({ v: e.v, w: e.w }));

  const INF = 999;
  const dist = [0, INF, INF, INF, INF];
  const settled = new Set();
  const pq = [{ d: 0, u: 0 }];
  const steps = [];

  const makeGraph = (activeNode, relaxedEdge = null) => ({
    directed: true,
    weighted: true,
    nodes: nodes.map((nd) => ({
      ...nd,
      sub: dist[nd.id] >= INF ? 'd=∞' : `d=${dist[nd.id]}`,
      tone:
        nd.id === activeNode
          ? 'active'
          : settled.has(nd.id)
          ? 'done'
          : dist[nd.id] < INF
          ? 'warn'
          : 'default',
    })),
    edges: edges.map((e) => ({
      ...e,
      active: relaxedEdge && relaxedEdge[0] === e.u && relaxedEdge[1] === e.v,
    })),
  });

  steps.push({
    array: dist.map((x) => (x >= INF ? '∞' : x)),
    cellBadges: nodes.map((n) => `Node ${n.id}`),
    pointers: { src: 0 },
    graphView: makeGraph(0),
    highlightedIndices: [0],
    status: 'init',
    metricLabel: 'Min-Heap Priority Queue',
    metricValue: '[ (d=0, Node 0) ]',
    secondaryLabel: 'Settled Nodes',
    secondaryValue: 'None yet',
    actionTitle: 'Initialize dist[0] = 0, Others = ∞ & Push (0, Node 0) to Min-Heap',
    reasoning: `Every step pops the closest unsettled vertex from the Min-Heap and relaxes its outgoing weighted edges!`,
  });

  while (pq.length > 0 && steps.length < 18) {
    pq.sort((a, b) => a.d - b.d);
    const { d, u } = pq.shift();

    if (d > dist[u]) {
      steps.push({
        array: dist.map((x) => (x >= INF ? '∞' : x)),
        cellBadges: nodes.map((n) => (settled.has(n.id) ? 'FINAL' : `Node ${n.id}`)),
        pointers: { u },
        graphView: makeGraph(u),
        highlightedIndices: [u],
        status: 'move-right',
        metricLabel: 'Min-Heap Priority Queue',
        metricValue: pq.length ? `[ ${pq.map((p) => `(d=${p.d},N${p.u})`).join(', ')} ]` : 'Empty []',
        secondaryLabel: `Popped Stale (d=${d}, N${u})`,
        secondaryValue: `dist[${u}] is already ${dist[u]}`,
        actionTitle: `Skip Stale Heap Entry (d=${d}, Node ${u}) Because dist[${u}] = ${dist[u]}!`,
        reasoning: `Lazy deletion check \`if (d > dist[u]) continue;\` skips outdated entries in O(1) without needing decrease-key!`,
      });
      continue;
    }

    settled.add(u);
    const relaxedList = [];
    for (const { v, w: wt } of adj[u]) {
      if (d + wt < dist[v]) {
        dist[v] = d + wt;
        pq.push({ d: dist[v], u: v });
        relaxedList.push(`N${v}→${dist[v]}`);
      }
    }
    pq.sort((a, b) => a.d - b.d);

    steps.push({
      array: dist.map((x) => (x >= INF ? '∞' : x)),
      cellBadges: nodes.map((n) => (settled.has(n.id) ? 'FINAL' : `Node ${n.id}`)),
      pointers: { u },
      graphView: makeGraph(u, adj[u][0] ? [u, adj[u][0].v] : null),
      highlightedIndices: [u],
      status: settled.size === 5 ? 'found' : 'move-left',
      metricLabel: 'Min-Heap Priority Queue',
      metricValue: pq.length ? `[ ${pq.map((p) => `(d=${p.d},N${p.u})`).join(', ')} ]` : 'Empty []',
      secondaryLabel: `Settled Node ${u} (dist=${d})`,
      secondaryValue: relaxedList.length ? `Relaxed: ${relaxedList.join(', ')}` : 'No shorter paths from here',
      actionTitle:
        relaxedList.length > 0
          ? `Pop & Settle Node ${u} (dist=${d}) → Relaxed [${relaxedList.join(', ')}]`
          : `Pop & Settle Node ${u} (dist=${d}) → Optimal Distance Locked In!`,
      reasoning: `Since all edge weights are ≥ 0, Node ${u}’s shortest distance (${d}) is permanently finalized!`,
    });
  }
  return steps;
}

/* --- 4. 2D 0/1 Knapsack DP Table Visualizer --- */
function generateKnapsack2DSteps(rawWeights, rawCap) {
  const weights = rawWeights.slice(0, 4).map((x) => Math.max(1, Math.min(5, Math.abs(x || 2))));
  while (weights.length < 3) weights.push(2);
  const values = [15, 20, 30, 50].slice(0, weights.length);
  const W = Math.max(3, Math.min(7, rawCap || 5));
  const N = weights.length;

  const dp = Array.from({ length: N + 1 }, () => Array(W + 1).fill(0));
  const steps = [];

  const rowLabels = ['0 items', ...weights.map((wt, i) => `Item ${i + 1} (w=${wt}, $${values[i]})`)];
  const colLabels = Array.from({ length: W + 1 }, (_, w) => `w=${w}`);

  steps.push({
    array: [...dp[0]],
    pointers: {},
    tableView: {
      title: '2D 0/1 Knapsack Table: dp[i][w] = Max Value Using First i Items & Capacity w',
      rowLabels,
      colLabels,
      grid: dp.map((r) => [...r]),
      activeCell: [0, 0],
      refCells: [],
    },
    status: 'init',
    metricLabel: 'Backpack Capacity',
    metricValue: `W = ${W} kg (${N} Items)`,
    secondaryLabel: 'Formula',
    secondaryValue: 'max(Skip: dp[i-1][w], Take: val + dp[i-1][w-wt])',
    actionTitle: 'Initialize Base Row 0 (0 Items → Value 0 for All Capacities)',
    reasoning: `We fill the 2D table row by row. Every cell only looks at 1 or 2 cells directly in the row above it!`,
  });

  for (let i = 1; i <= N; i++) {
    const wt = weights[i - 1];
    const val = values[i - 1];
    for (let w = 1; w <= W; w++) {
      const skip = dp[i - 1][w];
      const canTake = w >= wt;
      const take = canTake ? val + dp[i - 1][w - wt] : -1;
      dp[i][w] = Math.max(skip, take);

      // Keep trace punchy (~14 steps) by capturing key cells (skipping trivial w < wt except first)
      if (!canTake && w > 1 && w < W) continue;

      const refs = [[i - 1, w]];
      if (canTake) refs.push([i - 1, w - wt]);

      steps.push({
        array: [...dp[i]],
        pointers: { w },
        tableView: {
          title: '2D 0/1 Knapsack Table: dp[i][w] (Highlighted: Active Cell & Row-Above Sources)',
          rowLabels,
          colLabels,
          grid: dp.map((r) => [...r]),
          activeCell: [i, w],
          refCells: refs,
        },
        status: i === N && w === W ? 'found' : 'move-left',
        metricLabel: `Cell dp[${i}][${w}] (Item ${i}: w=${wt}, $${val})`,
        metricValue: canTake
          ? `max(Skip=${skip}, Take=$${val}+${dp[i - 1][w - wt]}=${take}) = ${dp[i][w]}`
          : `w=${w} < wt=${wt} → Copy Above = ${skip}`,
        secondaryLabel: 'Best Choice',
        secondaryValue: canTake && take > skip ? `TAKE Item ${i}! (+$${val})` : `SKIP Item ${i}`,
        actionTitle: !canTake
          ? `dp[${i}][${w}]: Item ${i} (w=${wt}) Too Heavy → Copy Skip Value (${skip})`
          : take > skip
          ? `dp[${i}][${w}]: TAKE Item ${i} ($${val} + dp[${i - 1}][${w - wt}] = ${take}) Beats Skip (${skip})!`
          : `dp[${i}][${w}]: SKIP Item ${i} (${skip}) ≥ Take (${take})`,
        reasoning: canTake
          ? `Compared cell directly above (Skip = ${skip}) against cell above-left shifted by ${wt} kg (Take = ${take}). Stored ${dp[i][w]}!`
          : `Capacity ${w} kg cannot hold Item ${i} (${wt} kg), so we inherit dp[${i - 1}][${w}] = ${skip}.`,
      });
    }
  }
  return steps;
}

/* --- 5. Sieve of Eratosthenes --- */
function generateSieveSteps(rawN) {
  const N = Math.max(8, Math.min(12, rawN || 12));
  const nums = Array.from({ length: N - 1 }, (_, i) => i + 2);
  const isPrime = Array(N + 1).fill(true);
  isPrime[0] = isPrime[1] = false;
  const steps = [];

  steps.push({
    array: [...nums],
    cellBadges: nums.map(() => 'PRIME?'),
    pointers: { p: 0 },
    eliminatedIndices: [],
    highlightedIndices: [],
    status: 'init',
    metricLabel: 'Upper Bound',
    metricValue: `N = ${N} (Check p up to √N = ${Math.floor(Math.sqrt(N))})`,
    secondaryLabel: 'Confirmed Primes',
    secondaryValue: 'Scanning...',
    actionTitle: `Initialize All Numbers [2 .. ${N}] as Potential Primes`,
    reasoning: `For each unmarked prime p (up to √N), we start crossing off composite multiples at p × p!`,
  });

  for (let p = 2; p * p <= N; p++) {
    if (!isPrime[p]) continue;
    const crossed = [];
    for (let m = p * p; m <= N; m += p) {
      if (isPrime[m]) {
        isPrime[m] = false;
        crossed.push(m);
      }
    }
    const elimIdx = nums.map((v, i) => (!isPrime[v] ? i : -1)).filter((i) => i >= 0);
    steps.push({
      array: [...nums],
      cellBadges: nums.map((v) => (isPrime[v] ? 'PRIME' : 'CROSS')),
      pointers: { p: p - 2 },
      eliminatedIndices: elimIdx,
      highlightedIndices: [p - 2, ...crossed.map((m) => m - 2)],
      status: 'move-left',
      metricLabel: `Prime p = ${p} (Start at p² = ${p * p})`,
      metricValue: `Crossed Off: [${crossed.join(', ')}]`,
      secondaryLabel: 'Remaining Primes',
      secondaryValue: `[${nums.filter((v) => isPrime[v]).join(', ')}]`,
      actionTitle: `p = ${p} Is Prime! Cross Out Multiples Starting at ${p}² = ${p * p}: [${crossed.join(', ')}]`,
      reasoning: `Every multiple smaller than ${p * p} was already crossed off by smaller primes. Marking ${crossed.join(', ')} composite!`,
    });
  }

  const finalPrimes = nums.filter((v) => isPrime[v]);
  steps.push({
    array: [...nums],
    cellBadges: nums.map((v) => (isPrime[v] ? 'PRIME ✓' : '✗')),
    pointers: {},
    eliminatedIndices: nums.map((v, i) => (!isPrime[v] ? i : -1)).filter((i) => i >= 0),
    highlightedIndices: finalPrimes.map((v) => v - 2),
    status: 'found',
    metricLabel: 'Sieve Complete (p² > N)',
    metricValue: `${finalPrimes.length} Primes Found!`,
    secondaryLabel: 'Prime List',
    secondaryValue: `[${finalPrimes.join(', ')}]`,
    actionTitle: `Done! All ${finalPrimes.length} Primes ≤ ${N}: [${finalPrimes.join(', ')}]`,
    reasoning: `Sieve of Eratosthenes finds every prime up to N in nearly linear O(N log log N) time!`,
  });
  return steps;
}

/* --- 6. Top-K Elements (Size-K Min-Heap) --- */
function generateTopKHeapSteps(arr, rawK) {
  const K = Math.max(1, Math.min(arr.length, rawK || 3));
  const heap = [];
  const steps = [];

  steps.push({
    array: [...arr],
    pointers: { i: 0 },
    dualHeapView: {
      mode: 'single',
      leftTitle: `VIP Top-${K} Min-Heap (Weakest on Top)`,
      leftItems: [],
      centerLabel: `Cap K = ${K}`,
      centerValue: 'Empty',
    },
    status: 'init',
    metricLabel: `Min-Heap Size`,
    metricValue: `0 / ${K}`,
    secondaryLabel: `Current ${K}-th Largest`,
    secondaryValue: '—',
    actionTitle: `Initialize Empty Size-${K} Min-Heap`,
    reasoning: `To keep the ${K} LARGEST values, a Min-Heap puts the smallest VIP right at the exit door for instant O(1) eviction!`,
  });

  for (let i = 0; i < arr.length; i++) {
    const val = arr[i];
    heap.push(val);
    heap.sort((a, b) => a - b);
    let evicted = null;
    if (heap.length > K) {
      evicted = heap.shift();
    }

    steps.push({
      array: [...arr],
      pointers: { i },
      highlightedIndices: [i],
      dualHeapView: {
        mode: 'single',
        leftTitle: `VIP Top-${K} Min-Heap (Min at Front = ${heap[0]})`,
        leftItems: [...heap],
        centerLabel: `${K}-th Largest`,
        centerValue: heap.length === K ? `${heap[0]}` : 'Filling...',
      },
      status: i === arr.length - 1 ? 'found' : evicted !== null ? 'move-right' : 'move-left',
      metricLabel: `Incoming arr[${i}] = ${val}`,
      metricValue: evicted !== null ? `Evicted Smallest (${evicted})!` : `Inserted (${heap.length}/${K})`,
      secondaryLabel: `Top-${K} Candidates`,
      secondaryValue: `[${heap.join(', ')}]`,
      actionTitle:
        evicted !== null
          ? `Push ${val} → Size > ${K} → Evict Weakest VIP (${evicted})! New Top = ${heap[0]}`
          : `Push ${val} into Min-Heap (${heap.length}/${K} VIP Seats Filled)`,
      reasoning:
        evicted !== null
          ? `Heap had ${K + 1} items, so popping the minimum (${evicted}) kept the exact ${K} largest numbers seen so far in O(log K)!`
          : `Room remaining inside the ${K}-seat VIP heap; smallest candidate sits at the top (${heap[0]}).`,
    });
  }
  return steps;
}

/* --- 7. Two-Heaps Running Median --- */
function generateTwoHeapsSteps(arr) {
  const low = []; // Max-heap (kept descending so low[0] is max)
  const high = []; // Min-heap (kept ascending so high[0] is min)
  const steps = [];

  for (let i = 0; i < arr.length; i++) {
    const x = arr[i];
    low.push(x);
    low.sort((a, b) => b - a);
    const movedToHigh = low.shift();
    high.push(movedToHigh);
    high.sort((a, b) => a - b);

    let rebalanced = false;
    if (high.length > low.length) {
      const movedBack = high.shift();
      low.push(movedBack);
      low.sort((a, b) => b - a);
      rebalanced = true;
    }

    const median =
      low.length > high.length ? low[0] : ((low[0] + high[0]) / 2).toFixed(1);

    steps.push({
      array: [...arr],
      pointers: { i },
      highlightedIndices: [i],
      dualHeapView: {
        mode: 'dual',
        leftTitle: `Lower Half (Max-Heap • Top = ${low[0]})`,
        leftItems: [...low],
        rightTitle: `Upper Half (Min-Heap • Top = ${high[0] ?? '—'})`,
        rightItems: [...high],
        centerLabel: 'Live O(1) Median',
        centerValue: `${median}`,
      },
      status: i === arr.length - 1 ? 'found' : 'move-left',
      metricLabel: `Stream Input #${i + 1}: x = ${x}`,
      metricValue: `low=[${low.join(',')}] | high=[${high.join(',')}]`,
      secondaryLabel: 'Live Median (O(1))',
      secondaryValue: `${median}`,
      actionTitle: rebalanced
        ? `Add ${x}: Pushed Through Low→High & Rebalanced Top Back to Low → Median = ${median}`
        : `Add ${x}: Balanced Across Both Heaps (${low.length} vs ${high.length}) → Median = ${median}`,
      reasoning: `Because max(low)=${low[0]} ≤ min(high)=${high[0] ?? '∞'} and sizes differ by ≤ 1, the median (${median}) is read instantaneously!`,
    });
  }
  return steps;
}

/* --- 8. Merge Sort & Inversion Counting --- */
function generateMergeSortInversionSteps(inputArr) {
  const arr = inputArr.slice(0, 8);
  const steps = [];
  let totalInv = 0;

  steps.push({
    array: [...arr],
    pointers: {},
    status: 'init',
    metricLabel: 'Total Inversions',
    metricValue: '0',
    secondaryLabel: 'Divide & Conquer',
    secondaryValue: 'Split into halves, sort, and zipper-merge!',
    actionTitle: `Start Merge Sort on [${arr.join(', ')}]`,
    reasoning: `Whenever Left[i] > Right[j] during a merge, ALL remaining elements in Left[i..mid] form inversions with Right[j] at once!`,
  });

  function sortRange(a, L, R) {
    if (L >= R) return;
    const mid = Math.floor((L + R) / 2);
    sortRange(a, L, mid);
    sortRange(a, mid + 1, R);

    const leftPart = a.slice(L, mid + 1);
    const rightPart = a.slice(mid + 1, R + 1);
    let i = 0,
      j = 0,
      k = L,
      mergeInv = 0;
    const merged = [];

    while (i < leftPart.length && j < rightPart.length) {
      if (leftPart[i] <= rightPart[j]) {
        merged.push(leftPart[i++]);
      } else {
        mergeInv += leftPart.length - i;
        merged.push(rightPart[j++]);
      }
    }
    while (i < leftPart.length) merged.push(leftPart[i++]);
    while (j < rightPart.length) merged.push(rightPart[j++]);

    for (let t = 0; t < merged.length; t++) a[k + t] = merged[t];
    totalInv += mergeInv;

    steps.push({
      array: [...a],
      pointers: { L, Mid: mid, R },
      windowRange: { start: L, end: R, label: `Merged Sorted [${L}..${R}]` },
      highlightedIndices: Array.from({ length: R - L + 1 }, (_, x) => L + x),
      status: L === 0 && R === a.length - 1 ? 'found' : 'move-left',
      metricLabel: `Merged [${leftPart.join(',')}] + [${rightPart.join(',')}]`,
      metricValue: `+${mergeInv} Cross-Inversions (Total = ${totalInv})`,
      secondaryLabel: 'Sorted Result Slice',
      secondaryValue: `[${merged.join(', ')}]`,
      actionTitle:
        mergeInv > 0
          ? `Merge [${L}..${mid}] & [${mid + 1}..${R}]: Found +${mergeInv} Inversions → Total = ${totalInv}!`
          : `Merge [${L}..${mid}] & [${mid + 1}..${R}]: Already Ordered (+0 Inversions)`,
      reasoning: `Merged two sorted halves in O(R - L + 1) linear time, counting all cross-inversions without nested loops!`,
    });
  }

  sortRange(arr, 0, arr.length - 1);
  return steps;
}

/* --- 9. Fenwick Tree (BIT) --- */
function generateFenwickSteps(inputArr, rawQueryIdx) {
  const vals = inputArr.slice(0, 8);
  while (vals.length < 8) vals.push(2);
  const n = vals.length;
  const bit = Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    for (let j = i; j <= n; j += j & -j) bit[j] += vals[i - 1];
  }

  const targetIdx = Math.max(1, Math.min(n, rawQueryIdx || 7));
  const steps = [];
  let sum = 0;
  let cur = targetIdx;
  const touched = [];

  steps.push({
    array: bit.slice(1),
    cellBadges: bit.slice(1).map((_, idx) => {
      const i1 = idx + 1;
      const lsb = i1 & -i1;
      return `[${i1 - lsb + 1}..${i1}]`;
    }),
    pointers: { idx: targetIdx - 1 },
    highlightedIndices: [],
    status: 'init',
    metricLabel: `Query Prefix Sum(1 .. ${targetIdx})`,
    metricValue: `Binary of ${targetIdx} = ${targetIdx.toString(2)}₂`,
    secondaryLabel: 'Running Sum',
    secondaryValue: '0',
    actionTitle: `Start Fenwick Query(${targetIdx}): Jump Down by Stripping Lowest 1-Bit (i -= i & -i)`,
    reasoning: `Badges show which original 1-based range each BIT bucket covers! Notice how we only open O(log N) buckets instead of all ${targetIdx} elements!`,
  });

  while (cur > 0) {
    const lsb = cur & -cur;
    sum += bit[cur];
    touched.push(cur - 1);
    const nextCur = cur - lsb;

    steps.push({
      array: bit.slice(1),
      cellBadges: bit.slice(1).map((_, idx) => {
        const i1 = idx + 1;
        const span = i1 & -i1;
        return `[${i1 - span + 1}..${i1}]`;
      }),
      pointers: { idx: cur - 1 },
      highlightedIndices: [...touched],
      status: nextCur === 0 ? 'found' : 'move-left',
      metricLabel: `Add bit[${cur}] = ${bit[cur]} (Covers [${cur - lsb + 1}..${cur}])`,
      metricValue: `Running Sum = ${sum}`,
      secondaryLabel: `Next Jump: ${cur} - (${cur} & -${cur})`,
      secondaryValue: `${cur} - ${lsb} = ${nextCur}`,
      actionTitle:
        nextCur === 0
          ? `Add bit[${cur}] (${bit[cur]}) → Reached 0! Exact Prefix Sum(1..${targetIdx}) = ${sum}!`
          : `Add bit[${cur}] (${bit[cur]}) → Strip LSB ${lsb} & Jump to idx = ${nextCur}`,
      reasoning: `Binary ${cur.toString(2)}₂ minus its lowest set bit ${lsb} (${lsb.toString(2)}₂) jumps straight to ${nextCur} in 1 CPU cycle!`,
    });
    cur = nextCur;
  }
  return steps;
}

/* --- 10. Segment Tree Range Query (Live SVG Tree) --- */
function generateSegmentTreeSteps(inputArr, rawR) {
  const a = inputArr.slice(0, 4);
  while (a.length < 4) a.push(3);
  const qL = 1;
  const qR = Math.max(1, Math.min(3, rawR || 2));

  // 7-node complete Segment Tree over indices [0..3]
  const s01 = a[0] + a[1];
  const s23 = a[2] + a[3];
  const sAll = s01 + s23;

  const baseNodes = [
    { id: 1, x: 280, y: 40, label: `${sAll}`, sub: '[0..3]', L: 0, R: 3 },
    { id: 2, x: 150, y: 120, label: `${s01}`, sub: '[0..1]', L: 0, R: 1 },
    { id: 3, x: 410, y: 120, label: `${s23}`, sub: '[2..3]', L: 2, R: 3 },
    { id: 4, x: 85, y: 205, label: `${a[0]}`, sub: '[0..0]', L: 0, R: 0 },
    { id: 5, x: 215, y: 205, label: `${a[1]}`, sub: '[1..1]', L: 1, R: 1 },
    { id: 6, x: 345, y: 205, label: `${a[2]}`, sub: '[2..2]', L: 2, R: 2 },
    { id: 7, x: 475, y: 205, label: `${a[3]}`, sub: '[3..3]', L: 3, R: 3 },
  ];
  const edges = [
    { u: 1, v: 2 }, { u: 1, v: 3 },
    { u: 2, v: 4 }, { u: 2, v: 5 },
    { u: 3, v: 6 }, { u: 3, v: 7 },
  ];

  const steps = [];
  const tones = {};

  const snapTree = (activeId) => ({
    title: `Segment Tree Over [${a.join(', ')}] — Querying Sum([${qL} .. ${qR}])`,
    nodes: baseNodes.map((n) => ({
      ...n,
      tone: n.id === activeId ? 'active' : tones[n.id] || 'default',
    })),
    edges,
  });

  steps.push({
    array: [...a],
    pointers: { L: qL, R: qR },
    windowRange: { start: qL, end: qR, label: `Query Range [${qL}..${qR}]` },
    treeView: snapTree(1),
    status: 'init',
    metricLabel: 'Query Interval',
    metricValue: `Sum([${qL} .. ${qR}])`,
    secondaryLabel: '3 Overlap Cases',
    secondaryValue: 'Total → Return | None → 0 | Partial → Split',
    actionTitle: `Start Segment Tree Query([${qL}..${qR}]) at Root [0..3]`,
    reasoning: `Root [0..3] partially overlaps [${qL}..${qR}], so we recurse into Left [0..1] and Right [2..3]!`,
  });

  let totalSum = 0;
  function visit(nodeId) {
    const nd = baseNodes.find((x) => x.id === nodeId);
    if (qR < nd.L || nd.R < qL) {
      tones[nodeId] = 'muted';
      steps.push({
        array: [...a],
        pointers: { L: qL, R: qR },
        windowRange: { start: qL, end: qR, label: `Query [${qL}..${qR}]` },
        treeView: snapTree(nodeId),
        status: 'move-right',
        metricLabel: `Node [${nd.L}..${nd.R}] (val=${nd.label})`,
        metricValue: 'NO OVERLAP → Return 0!',
        secondaryLabel: 'Accumulated Sum',
        secondaryValue: `${totalSum}`,
        actionTitle: `Node [${nd.L}..${nd.R}] Disjoint from [${qL}..${qR}] → Prune & Return 0`,
        reasoning: `No indices in [${nd.L}..${nd.R}] fall inside [${qL}..${qR}], so we stop immediately!`,
      });
      return;
    }
    if (qL <= nd.L && nd.R <= qR) {
      tones[nodeId] = 'done';
      totalSum += Number(nd.label);
      steps.push({
        array: [...a],
        pointers: { L: qL, R: qR },
        windowRange: { start: qL, end: qR, label: `Query [${qL}..${qR}]` },
        treeView: snapTree(nodeId),
        status: 'found',
        metricLabel: `Node [${nd.L}..${nd.R}] (val=${nd.label})`,
        metricValue: `TOTAL OVERLAP → Grab ${nd.label} in O(1)!`,
        secondaryLabel: 'Accumulated Sum',
        secondaryValue: `${totalSum}`,
        actionTitle: `Node [${nd.L}..${nd.R}] Fully Inside [${qL}..${qR}] → Return ${nd.label} Immediately!`,
        reasoning: `No need to look at children below [${nd.L}..${nd.R}]! Added ${nd.label} directly → Sum = ${totalSum}!`,
      });
      return;
    }
    tones[nodeId] = 'warn';
    if (nodeId !== 1) {
      steps.push({
        array: [...a],
        pointers: { L: qL, R: qR },
        windowRange: { start: qL, end: qR, label: `Query [${qL}..${qR}]` },
        treeView: snapTree(nodeId),
        status: 'move-left',
        metricLabel: `Node [${nd.L}..${nd.R}]`,
        metricValue: 'PARTIAL OVERLAP → Split to Children',
        secondaryLabel: 'Accumulated Sum',
        secondaryValue: `${totalSum}`,
        actionTitle: `Node [${nd.L}..${nd.R}] Partially Overlaps [${qL}..${qR}] → Recurse Left & Right`,
        reasoning: `Part of [${nd.L}..${nd.R}] is inside and part is outside, so we split into its two child segments!`,
      });
    }
    visit(nodeId * 2);
    visit(nodeId * 2 + 1);
  }

  visit(1);
  return steps;
}

/* --- 11. Trie (Prefix Tree) Live SVG Tree --- */
function generateTrieSteps() {
  const allNodes = [
    { id: 0, x: 280, y: 38, label: 'ROOT', sub: '""' },
    { id: 1, x: 185, y: 108, label: 'c', sub: '"c"' },
    { id: 2, x: 185, y: 175, label: 'a', sub: '"ca"' },
    { id: 3, x: 115, y: 235, label: 't★', sub: '"cat"' },
    { id: 4, x: 255, y: 235, label: 'r★', sub: '"car"' },
    { id: 5, x: 395, y: 108, label: 'd', sub: '"d"' },
    { id: 6, x: 395, y: 175, label: 'o', sub: '"do"' },
    { id: 7, x: 395, y: 235, label: 'g★', sub: '"dog"' },
  ];
  const allEdges = [
    { u: 0, v: 1 }, { u: 1, v: 2 }, { u: 2, v: 3 }, { u: 2, v: 4 },
    { u: 0, v: 5 }, { u: 5, v: 6 }, { u: 6, v: 7 },
  ];

  const stages = [
    {
      visible: [0, 1, 2, 3],
      active: [1, 2, 3],
      word: '"cat"',
      title: 'Insert("cat"): Created Path Root → c → a → t★',
      metric: 'Dictionary: ["cat"]',
      reason: 'Allocated 3 character nodes along c → a → t and set `isEnd = true` (★) on node "t"!',
    },
    {
      visible: [0, 1, 2, 3, 4],
      active: [1, 2, 4],
      word: '"car"',
      title: 'Insert("car"): Reused Shared Prefix "c → a" & Branched Only at "r★"!',
      metric: 'Dictionary: ["cat", "car"]',
      reason: 'Shared prefixes save memory and automatically group every word starting with "ca" inside one subtree!',
    },
    {
      visible: [0, 1, 2, 3, 4, 5, 6, 7],
      active: [5, 6, 7],
      word: '"dog"',
      title: 'Insert("dog"): Created New Branch Root → d → o → g★',
      metric: 'Dictionary: ["cat", "car", "dog"]',
      reason: 'Since "d" has no child at Root yet, a separate branch d → o → g is added.',
    },
    {
      visible: [0, 1, 2, 3, 4, 5, 6, 7],
      active: [0, 1, 2],
      found: true,
      word: 'startsWith("ca")',
      title: 'startsWith("ca") → Walk Root → c → a in Just 2 Steps (TRUE!)',
      metric: 'O(L) = 2 Hops!',
      reason: 'Whether the dictionary has 3 words or 3,000,000 words, checking prefix "ca" takes strictly 2 hops (O(L))!',
    },
  ];

  return stages.map((st) => ({
    array: ['c', 'a', 't', '/', 'r', 'd', 'o', 'g'],
    pointers: {},
    treeView: {
      title: `Trie Prefix Tree — Action: ${st.word}`,
      nodes: allNodes
        .filter((n) => st.visible.includes(n.id))
        .map((n) => ({
          ...n,
          tone: st.active.includes(n.id) ? (st.found ? 'done' : 'active') : 'default',
        })),
      edges: allEdges.filter((e) => st.visible.includes(e.u) && st.visible.includes(e.v)),
    },
    status: st.found ? 'found' : 'move-left',
    metricLabel: 'Active Trie Operation',
    metricValue: st.word,
    secondaryLabel: 'Stored Words',
    secondaryValue: st.metric,
    actionTitle: st.title,
    reasoning: st.reason,
  }));
}

/* --- 12. KMP Pattern Matching (LPS Fallback) --- */
function generateKmpSteps() {
  const text = ['A', 'B', 'A', 'B', 'A', 'B', 'C'];
  const pat = ['A', 'B', 'A', 'B', 'C'];
  const lps = [0, 0, 1, 2, 0];

  const steps = [];
  let j = 0;

  steps.push({
    array: [...text],
    cellBadges: text.map((_, idx) => `i=${idx}`),
    pointers: { i: 0 },
    status: 'init',
    metricLabel: 'Pattern & Precomputed LPS[]',
    metricValue: `P="ABABC" | lps=[${lps.join(',')}]`,
    secondaryLabel: 'Matched Prefix Len (j)',
    secondaryValue: 'j = 0',
    actionTitle: 'KMP Search: Find "ABABC" Inside "ABABABC" With Zero Backtracking on i!',
    reasoning: `lps[3] = 2 means the matched prefix "ABAB" ends with "AB", which equals the first 2 characters of "ABABC"!`,
  });

  for (let i = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pat[j]) {
      const oldJ = j;
      j = lps[j - 1];
      steps.push({
        array: [...text],
        cellBadges: text.map((_, idx) => (idx >= i - j && idx < i ? 'KEEP' : `i=${idx}`)),
        pointers: { i },
        windowRange: j > 0 ? { start: i - j, end: i - 1, label: `Kept Border "${pat.slice(0, j).join('')}"` } : null,
        highlightedIndices: [i],
        status: 'move-right',
        metricLabel: `Mismatch: text[${i}]='${text[i]}' != pat[${oldJ}]='${pat[oldJ]}'`,
        metricValue: `LPS Fallback: j = lps[${oldJ - 1}] = ${j}!`,
        secondaryLabel: 'Text Pointer i',
        secondaryValue: `i stays at ${i} (Never moves backward!)`,
        actionTitle: `Mismatch at i=${i} ('${text[i]}' ≠ '${pat[oldJ]}') → Fallback j: ${oldJ} → ${j} via lps[${oldJ - 1}]!`,
        reasoning: `Instead of restarting from scratch, KMP keeps the already-matched border "${pat.slice(0, j).join('')}" and immediately retries text[${i}] against pat[${j}] ('${pat[j]}')!`,
      });
    }

    if (text[i] === pat[j]) {
      j++;
      const matched = j === pat.length;
      steps.push({
        array: [...text],
        cellBadges: text.map((_, idx) =>
          idx >= i - j + 1 && idx <= i ? pat[idx - (i - j + 1)] : '—'
        ),
        pointers: { i },
        windowRange: { start: i - j + 1, end: i, label: `Matched "${pat.slice(0, j).join('')}" (j=${j})` },
        highlightedIndices: Array.from({ length: j }, (_, k) => i - j + 1 + k),
        status: matched ? 'found' : 'move-left',
        metricLabel: `Match: text[${i}] == pat[${j - 1}] == '${text[i]}'`,
        metricValue: `j advances to ${j} / ${pat.length}`,
        secondaryLabel: matched ? 'FULL MATCH FOUND!' : 'Next Needed Char',
        secondaryValue: matched ? `Starts at Index ${i - j + 1}!` : `pat[${j}] = '${pat[j]}'`,
        actionTitle: matched
          ? `FULL MATCH FOUND at Index ${i - j + 1} ("ABABC") in Linear O(N + M) Time!`
          : `Match! text[${i}] == '${text[i]}' → Advance i & j (Matched ${j}/${pat.length})`,
        reasoning: matched
          ? `Matched all 5 characters without ever stepping text pointer i backward!`
          : `Matched prefix is now "${pat.slice(0, j).join('')}".`,
      });
      if (matched) j = lps[j - 1];
    }
  }
  return steps;
}
