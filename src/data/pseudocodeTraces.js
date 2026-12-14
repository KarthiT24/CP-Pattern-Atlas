// Synchronized Algo-Lab-style step-by-step pseudocode traces for all 29 CP sub-patterns

export const PSEUDOCODE_SPECS = {
  'opposite-ends': {
    title: 'Two Pointers (Opposite Ends)',
    lines: [
      'L = 0, R = n - 1  // sorted extremes',
      'while L < R:',
      '    sum = arr[L] + arr[R]',
      '    if sum == target: return (L, R)',
      '    else if sum < target: L++   // need larger',
      '    else: R--                   // need smaller',
      'return (-1, -1)  // no pair found',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.status === 'found') return 3;
      if (step.status === 'move-left') return 4;
      if (step.status === 'move-right') return 5;
      if (step.status === 'not-found') return 6;
      return 2;
    },
  },
  'fast-and-slow': {
    title: "Floyd's Fast & Slow",
    lines: [
      'slow = head, fast = head',
      'while fast != null and fast.next != null:',
      '    slow = slow.next          // 1x speed',
      '    fast = fast.next.next     // 2x speed',
      '    if slow == fast: return CYCLE_FOUND',
      'return slow  // exact midpoint (no cycle)',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.status === 'found') {
        return step.actionTitle?.toLowerCase().includes('midpoint') ? 5 : 4;
      }
      return 3;
    },
  },
  'read-write': {
    title: 'Read / Write In-Place',
    lines: [
      'write = k  // keep first k items',
      'for read = k to n - 1:',
      '    if arr[read] != arr[write - k]:',
      '        arr[write] = arr[read]; write++',
      '    else: skip duplicate (read++)',
      'return write  // compacted prefix length',
    ],
    pickLine: (step, idx, total) => {
      if (step.status === 'init') return 0;
      if (idx === total - 1) return 5;
      if (step.status === 'found') return 3;
      return 4;
    },
  },
  'variable-window': {
    title: 'Variable Sliding Window',
    lines: [
      'L = 0, windowSum = 0, best = 0',
      'for R = 0 to n - 1:',
      '    windowSum += arr[R]           // expand right',
      '    while windowSum > budget:',
      '        windowSum -= arr[L]; L++  // shrink left',
      '    best = max(best, R - L + 1)   // valid window!',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.status === 'found') return 5;
      if (step.actionTitle?.startsWith('Shrink')) return 4;
      return 2;
    },
  },
  'fixed-window': {
    title: 'Fixed-Size Window (K)',
    lines: [
      'windowSum = 0, maxSum = -INF',
      'for R = 0 to n - 1:',
      '    windowSum += arr[R]          // entering right',
      '    if R >= K: windowSum -= arr[R - K] // drop left',
      '    if R >= K - 1: maxSum = max(maxSum, windowSum)',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.status === 'found') return 4;
      if (step.actionTitle?.includes('Slide')) return 3;
      return 2;
    },
  },
  'monotonic-deque': {
    title: 'Monotonic Deque (Window Max)',
    lines: [
      'dq = deque()  // decreasing values of indices',
      'for R = 0 to n - 1:',
      '    if dq.front <= R - K: dq.pop_front()  // expired',
      '    while arr[dq.back] <= arr[R]: dq.pop_back()',
      '    dq.push_back(R)',
      '    if R >= K - 1: ans.push(arr[dq.front])',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.actionTitle?.includes('Expired')) return 2;
      if (step.actionTitle?.includes('Kicked')) return 3;
      if (step.status === 'found') return 5;
      return 4;
    },
  },
  'boundary-binary-search': {
    title: 'Monotonic Boundary BS',
    lines: [
      'L = 0, R = n - 1, ans = n',
      'while L <= R:',
      '    mid = L + (R - L) / 2',
      '    if arr[mid] >= target:  // TRUE half',
      '        ans = mid; R = mid - 1',
      '    else: L = mid + 1       // FALSE half',
      'return ans',
    ],
    pickLine: (step, idx, total) => {
      if (step.status === 'init') return 0;
      if (idx === total - 1) return 6;
      if (step.status === 'found') return 4;
      return 5;
    },
  },
  'bs-on-answer': {
    title: 'Binary Search on Answer',
    lines: [
      'L = 1, R = max(piles), ans = R',
      'while L <= R:',
      '    mid = L + (R - L) / 2',
      '    if canFinish(mid) <= H:   // feasible!',
      '        ans = mid; R = mid - 1  // try slower',
      '    else: L = mid + 1           // too slow!',
      'return ans',
    ],
    pickLine: (step, idx, total) => {
      if (step.status === 'init') return 0;
      if (idx === total - 1) return 6;
      if (step.status === 'found') return 4;
      return 5;
    },
  },
  'prefix-sum-hashmap': {
    title: 'Prefix Sum + Hash Map',
    lines: [
      'count = {0: 1}, curSum = 0, ans = 0',
      'for x in nums:',
      '    curSum += x',
      '    if (curSum - K) in count:',
      '        ans += count[curSum - K]  // subarray match!',
      '    count[curSum] += 1',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.status === 'found') return 4;
      return 5;
    },
  },
  'difference-array': {
    title: 'Difference Array (O(1) Range Add)',
    lines: [
      'diff = [0] * (n + 1)',
      'for (L, R, val) in updates:',
      '    diff[L] += val       // start carry',
      '    diff[R + 1] -= val   // cancel after R',
      'for i = 1 to n - 1:      // 1 final prefix pass',
      '    diff[i] += diff[i - 1]',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.actionTitle?.toLowerCase().includes('prefix') || step.status === 'found') return 5;
      return 2;
    },
  },
  'complement-lookup': {
    title: 'Hash Map Complement Lookup',
    lines: [
      'seen = {}  // value -> original index',
      'for i, x in enumerate(nums):',
      '    needed = target - x',
      '    if needed in seen: return (seen[needed], i)',
      '    seen[x] = i  // remember for future',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.status === 'found') return 3;
      return 4;
    },
  },
  'next-greater': {
    title: 'Monotonic Decreasing Stack',
    lines: [
      'stack = [], ans = [0] * n',
      'for i = 0 to n - 1:',
      '    while stack and arr[i] > arr[stack.top]:',
      '        idx = stack.pop()',
      '        ans[idx] = i - idx  // resolved!',
      '    stack.push(i)           // wait for warmer',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.status === 'found' || step.actionTitle?.includes('Pop')) return 4;
      return 5;
    },
  },
  'interval-scheduling': {
    title: 'Greedy Interval Scheduling',
    lines: [
      'sort intervals by END time ascending',
      'count = 1, lastEnd = intervals[0].end',
      'for [start, end] in intervals[1:]:',
      '    if start >= lastEnd:   // no overlap!',
      '        count++; lastEnd = end',
      '    else: skip overlapping interval',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.status === 'found') return 4;
      if (step.status === 'move-right') return 5;
      return 3;
    },
  },
  'subsets-backtracking': {
    title: 'Backtracking (Choose / Unchoose)',
    lines: [
      'def dfs(idx, current):',
      '    if idx == n: ans.append(copy(current)); return',
      '    current.push(nums[idx])   // 1. CHOOSE',
      '    dfs(idx + 1, current)     // 2. EXPLORE',
      '    current.pop()             // 3. UNCHOOSE',
      '    dfs(idx + 1, current)     // 4. SKIP BRANCH',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.status === 'found') return 1;
      if (step.status === 'move-left') return 2;
      return 4;
    },
  },
  'bfs-shortest-path': {
    title: 'BFS Shortest Path (FIFO Queue)',
    lines: [
      'dist = [-1] * n; dist[src] = 0',
      'queue.push(src)',
      'while not queue.empty():',
      '    u = queue.pop_front()',
      '    for v in adj[u]:',
      '        if dist[v] == -1:',
      '            dist[v] = dist[u] + 1; queue.push(v)',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 1;
      if (step.actionTitle?.includes('Push Unvisited')) return 6;
      return 3;
    },
  },
  'dfs-trees-cycles': {
    title: '3-Color Directed DFS',
    lines: [
      'def hasCycle(u):',
      '    state[u] = 1  // Visiting (active stack)',
      '    for v in adj[u]:',
      '        if state[v] == 1: return CYCLE_FOUND!',
      '        if state[v] == 0: hasCycle(v)',
      '    state[u] = 2  // Finished safely',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.status === 'not-found') return 3;
      if (step.actionTitle?.includes('state[') && step.actionTitle?.includes('= 2')) return 5;
      if (step.status === 'found') return 5;
      return 1;
    },
  },
  'dsu-union-find': {
    title: 'Disjoint Set Union (DSU)',
    lines: [
      'parent[i] = i for all i  // N components',
      'def unite(u, v):',
      '    ru = find(u), rv = find(v)',
      '    if ru == rv: return CYCLE_DETECTED',
      '    parent[rv] = ru; components -= 1',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.status === 'found') return 3;
      return 4;
    },
  },
  'dijkstra-shortest-path': {
    title: "Dijkstra's Algorithm (Min-Heap)",
    lines: [
      'dist = [INF] * n; dist[src] = 0; pq.push((0, src))',
      'while not pq.empty():',
      '    (d, u) = pq.pop_min()',
      '    if d > dist[u]: continue  // skip stale entry',
      '    for (v, w) in adj[u]:',
      '        if d + w < dist[v]:',
      '            dist[v] = d + w; pq.push((dist[v], v))',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.actionTitle?.includes('Skip Stale')) return 3;
      if (step.actionTitle?.includes('Relaxed')) return 6;
      return 2;
    },
  },
  'dp-1d-knapsack': {
    title: '1D DP (House Robber)',
    lines: [
      'dp[0] = nums[0]',
      'dp[1] = max(nums[0], nums[1])',
      'for i = 2 to n - 1:',
      '    skip = dp[i - 1]',
      '    rob  = nums[i] + dp[i - 2]',
      '    dp[i] = max(skip, rob)',
    ],
    pickLine: (step, idx) => {
      if (idx === 0) return 0;
      if (idx === 1) return 1;
      return 5;
    },
  },
  'dp-2d-knapsack-lcs': {
    title: '2D 0/1 Knapsack Table',
    lines: [
      'dp[0][0..W] = 0  // 0 items base row',
      'for i = 1 to N, w = 1 to W:',
      '    skip = dp[i - 1][w]              // row above',
      '    if w < wt[i]: dp[i][w] = skip    // too heavy',
      '    else:',
      '        take = val[i] + dp[i - 1][w - wt[i]]',
      '        dp[i][w] = max(skip, take)',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.actionTitle?.includes('Too Heavy')) return 3;
      if (step.actionTitle?.includes('TAKE')) return 5;
      return 6;
    },
  },
  'xor-and-bitmasks': {
    title: 'Bitwise XOR Cancellation',
    lines: [
      'xorSum = 0  // identity: 0 ^ x == x',
      'for x in nums:',
      '    xorSum = xorSum ^ x  // duplicates cancel!',
      'return xorSum  // surviving unique number',
    ],
    pickLine: (step, idx, total) => {
      if (step.status === 'init') return 0;
      if (idx === total - 1) return 3;
      return 2;
    },
  },
  'math-sieve-modpow': {
    title: 'Sieve of Eratosthenes',
    lines: [
      'isPrime[2..N] = true',
      'for p = 2 while p * p <= N:',
      '    if isPrime[p]:',
      '        for m = p * p to N step p:',
      '            isPrime[m] = false  // composite',
      'return all remaining unmarked primes',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.status === 'found') return 5;
      return 4;
    },
  },
  'top-k-heap': {
    title: 'Top-K Size-K Min-Heap',
    lines: [
      'minHeap = []  // weakest VIP sits at top',
      'for x in nums:',
      '    minHeap.push(x)',
      '    if len(minHeap) > K:',
      '        minHeap.pop_min()  // evict weakest!',
      'return minHeap.top()  // exact K-th largest',
    ],
    pickLine: (step, idx, total) => {
      if (step.status === 'init') return 0;
      if (idx === total - 1) return 5;
      if (step.actionTitle?.includes('Evict')) return 4;
      return 2;
    },
  },
  'two-heaps-median': {
    title: 'Two-Heaps Running Median',
    lines: [
      'low.push(x)                      // lower Max-Heap',
      'high.push(low.pop_max())         // keep low <= high',
      'if len(high) > len(low):         // rebalance sizes',
      '    low.push(high.pop_min())',
      'median = low.top() or avg(low.top(), high.top())',
    ],
    pickLine: (step) => {
      if (step.actionTitle?.includes('Rebalanced')) return 3;
      if (step.status === 'found') return 4;
      return 1;
    },
  },
  'merge-sort-inversions': {
    title: 'Merge Sort & Inversions',
    lines: [
      'mid = (L + R) / 2; sort(L, mid); sort(mid+1, R)',
      'while i <= mid and j <= R:',
      '    if a[i] <= a[j]: tmp.push(a[i++])',
      '    else:  // a[i] > a[j] -> ALL remaining left invert!',
      '        inversions += (mid - i + 1); tmp.push(a[j++])',
      'copy merged sorted slice back into a[L..R]',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.actionTitle?.includes('Found +')) return 4;
      return 5;
    },
  },
  'fenwick-tree-bit': {
    title: 'Fenwick Tree Query (BIT)',
    lines: [
      'sum = 0',
      'while idx > 0:',
      '    sum += bit[idx]       // add range bucket',
      '    idx -= (idx & -idx)   // strip lowest 1-bit!',
      'return sum',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.status === 'found') return 4;
      return 3;
    },
  },
  'segment-tree': {
    title: 'Segment Tree Range Query',
    lines: [
      'def query(p, L, R, qL, qR):',
      '    if qR < L or R < qL: return 0          // disjoint',
      '    if qL <= L and R <= qR: return tree[p] // total!',
      '    mid = (L + R) / 2',
      '    return query(2p, L, mid) + query(2p+1, mid+1, R)',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.actionTitle?.includes('Disjoint')) return 1;
      if (step.status === 'found') return 2;
      return 4;
    },
  },
  'trie-prefix-tree': {
    title: 'Trie (Prefix Tree)',
    lines: [
      'node = root',
      'for ch in word:',
      '    if ch not in node.child: node.child[ch] = Node()',
      '    node = node.child[ch]  // follow shared prefix',
      'node.isEnd = true          // mark complete word ★',
      'return true                // startsWith found in O(L)!',
    ],
    pickLine: (step) => {
      if (step.status === 'found') return 5;
      if (step.actionTitle?.includes('Shared')) return 3;
      return 4;
    },
  },
  'kmp-pattern-matching': {
    title: 'KMP Pattern Search (O(N+M))',
    lines: [
      'lps = buildLPS(pat); j = 0',
      'for i = 0 to len(text) - 1:',
      '    while j > 0 and text[i] != pat[j]:',
      '        j = lps[j - 1]     // smart border fallback!',
      '    if text[i] == pat[j]: j++',
      '    if j == len(pat): recordMatch(i - j + 1)',
    ],
    pickLine: (step) => {
      if (step.status === 'init') return 0;
      if (step.status === 'found') return 5;
      if (step.status === 'move-right') return 3;
      return 4;
    },
  },
};
