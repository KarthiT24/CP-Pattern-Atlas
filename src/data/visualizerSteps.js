// Step-by-step trace generators for all 29 Competitive Programming sub-patterns
import { EXTRA_PRESET_CONFIGS, generateExtraSteps } from './extraVisualizerSteps';

const BASE_PRESET_CONFIGS = {
  'opposite-ends': {
    title: 'Two Sum II (Sorted Array Pair Target)',
    defaultArray: [2, 5, 8, 11, 14, 19, 23],
    defaultTarget: 25,
    targetLabel: 'Target Sum',
    description: 'Watch how L and R converge from opposite ends. Each mismatch eliminates an entire row or column of pairs.',
  },
  'fast-and-slow': {
    title: "Floyd's Cycle Detection & Midpoint (1x vs 2x Speed)",
    defaultArray: [10, 20, 30, 40, 50, 60, 70, 80],
    defaultTarget: 3,
    targetLabel: 'Cycle Entry Index (-1 for No Cycle / Midpoint)',
    description: 'Slow moves +1 step while Fast moves +2 steps. In a cycle, Fast closes the gap by 1 node per step until they meet!',
  },
  'read-write': {
    title: 'Remove Duplicates from Sorted Array (In-Place)',
    defaultArray: [1, 1, 2, 2, 2, 4, 5, 5, 8],
    defaultTarget: 1,
    targetLabel: 'Max Allowed Duplicates (k)',
    description: 'Read scans every element once; Write only advances when a new valid element is added to the prefix [0 .. Write-1].',
  },
  'variable-window': {
    title: 'Longest Contiguous Subarray with Sum ≤ Budget',
    defaultArray: [3, 1, 2, 7, 4, 2, 1, 1, 5],
    defaultTarget: 10,
    targetLabel: 'Max Allowed Window Sum',
    description: 'The caterpillar window stretches R right to grow, and pulls L right whenever windowSum exceeds the allowed budget.',
  },
  'fixed-window': {
    title: 'Maximum Subarray Sum of Fixed Length K',
    defaultArray: [4, 2, 9, 1, 7, 6, 3, 8, 2],
    defaultTarget: 3,
    targetLabel: 'Fixed Window Size (K)',
    description: 'Once the window reaches size K, sliding right by 1 adds arr[R] and subtracts arr[R - K] in O(1) time.',
  },
  'boundary-binary-search': {
    title: 'Monotonic Boundary Binary Search (First Element ≥ Target)',
    defaultArray: [2, 4, 7, 10, 14, 14, 18, 21, 25],
    defaultTarget: 13,
    targetLabel: 'Target Threshold (Find first ≥ X)',
    description: 'Frames the sorted array as [F, F, F, T, T, T] for predicate (arr[i] >= Target) and halves the search space each step.',
  },
  'bs-on-answer': {
    title: 'Binary Search on Answer: Minimum Speed to Finish Within H Hours',
    defaultArray: [3, 6, 7, 11],
    defaultTarget: 8,
    targetLabel: 'Max Allowed Hours (H)',
    description: 'Searches over candidate speeds [1 .. maxPile]. At each midpoint speed, checks if ∑ ⌈pile / speed⌉ ≤ H.',
  },
  'prefix-sum-hashmap': {
    title: 'Prefix Sum + Hash Map: Subarray Sum Equals K (With Negatives!)',
    defaultArray: [3, 4, -7, 1, 3, 3, 1, -4],
    defaultTarget: 7,
    targetLabel: 'Target Subarray Sum (K)',
    description: 'Works even with negative numbers! At each index R, checks how many earlier prefixes had sum == (curSum - K).',
  },
  'difference-array': {
    title: 'Difference Array: O(1) Range Addition + Final Prefix Reconstruction',
    defaultArray: [0, 0, 0, 0, 0, 0, 0],
    defaultTarget: 10,
    targetLabel: 'Range Increment Value (+V)',
    description: 'Watch how adding +V to ranges [1..4] and [2..5] only touches two indices each (diff[L] += V, diff[R+1] -= V), followed by 1 prefix sum pass!',
  },
  'complement-lookup': {
    title: 'Unsorted Two Sum via O(1) Hash Map Complement Lookup',
    defaultArray: [11, 4, 15, 7, 2, 9],
    defaultTarget: 9,
    targetLabel: 'Target Sum',
    description: 'Preserves original unsorted indices! At each index i, asks the Hash Map if (Target - arr[i]) was already seen earlier.',
  },
  'next-greater': {
    title: 'Monotonic Decreasing Stack: Daily Temperatures / Next Greater',
    defaultArray: [73, 74, 75, 71, 69, 72, 76, 73],
    defaultTarget: 0,
    targetLabel: 'Mode (0 = Next Greater)',
    description: 'Maintains a stack of unresolved indices with decreasing values. Whenever arr[i] > arr[stack.top()], it pops and resolves!',
  },
  'interval-scheduling': {
    title: 'Greedy Interval Scheduling (Sort by End Time)',
    defaultArray: [3, 5, 6, 8, 9, 12],
    defaultTarget: 2,
    targetLabel: 'Interval Duration',
    description: 'Sorts meetings by End Time ascending and greedily picks every meeting whose start time ≥ lastEnd.',
  },
  'subsets-backtracking': {
    title: 'Backtracking Decision Tree: Choose → Explore → Unchoose',
    defaultArray: [1, 2, 3],
    defaultTarget: 3,
    targetLabel: 'Target Subset Sum',
    description: 'Watch how the recursion pushes an element (Choose), explores deeper, and pops it off (Unchoose) to try the next branch!',
  },
  'bfs-shortest-path': {
    title: 'BFS Shortest Path Wavefront (FIFO Queue Layer Expansion)',
    defaultArray: [0, -1, -1, -1, -1, -1, -1],
    defaultTarget: 6,
    targetLabel: 'Destination Node Index',
    description: 'Starts at Node 0 (dist 0) and expands layer-by-layer (dist 1, dist 2, dist 3...) using a FIFO Queue to find the shortest path.',
  },
  'dsu-union-find': {
    title: 'Disjoint Set Union (Union-Find): Merging Connected Components',
    defaultArray: [0, 1, 2, 3, 4, 5],
    defaultTarget: 1,
    targetLabel: 'Path Compression Enabled (1=Yes)',
    description: 'Each box shows parent[i]. Watch how uniting edges merges components and flattens trees so find(x) runs in O(1)!',
  },
  'dp-1d-knapsack': {
    title: '1D Dynamic Programming: House Robber (dp[i] = max(skip, rob))',
    defaultArray: [2, 7, 9, 3, 1, 6],
    defaultTarget: 0,
    targetLabel: 'Base Offset',
    description: 'Builds the optimal table bottom-up: at each house i, compares skipping (dp[i-1]) vs robbing (nums[i] + dp[i-2]).',
  },
  'xor-and-bitmasks': {
    title: 'Bitwise XOR Self-Cancellation: Find Single Unique Number in O(1) Space',
    defaultArray: [4, 1, 2, 1, 2, 7, 4],
    defaultTarget: 0,
    targetLabel: 'Initial XOR Seed (0)',
    description: 'Because x ^ x == 0 and XOR is commutative, every duplicate pair cancels out to 0, leaving only the unique number!',
  },
};

export const PRESET_CONFIGS = {
  ...BASE_PRESET_CONFIGS,
  ...EXTRA_PRESET_CONFIGS,
};

export function generateSteps(variantId, rawArray, rawTarget) {
  const extraSteps = generateExtraSteps(variantId, rawArray, rawTarget);
  if (extraSteps) return extraSteps;

  const arr = [...rawArray];

  switch (variantId) {
    case 'opposite-ends':
      return generateOppositeEndsSteps(arr, Number(rawTarget));
    case 'fast-and-slow':
      return generateFastSlowSteps(arr, Number(rawTarget));
    case 'read-write':
      return generateReadWriteSteps(arr, Number(rawTarget));
    case 'variable-window':
      return generateVariableWindowSteps(arr, Number(rawTarget));
    case 'fixed-window':
      return generateFixedWindowSteps(arr, Number(rawTarget));
    case 'boundary-binary-search':
      return generateBoundaryBSSteps(arr, Number(rawTarget));
    case 'bs-on-answer':
      return generateBSOnAnswerSteps(arr, Number(rawTarget));
    case 'prefix-sum-hashmap':
      return generatePrefixSumSteps(arr, Number(rawTarget));
    case 'difference-array':
      return generateDifferenceArraySteps(arr, Number(rawTarget));
    case 'complement-lookup':
      return generateComplementHashSteps(arr, Number(rawTarget));
    case 'next-greater':
      return generateMonotonicStackSteps(arr);
    case 'interval-scheduling':
      return generateGreedyIntervalSteps(arr, Number(rawTarget));
    case 'subsets-backtracking':
      return generateBacktrackingSteps(arr, Number(rawTarget));
    case 'bfs-shortest-path':
      return generateBfsSteps(arr, Number(rawTarget));
    case 'dsu-union-find':
      return generateDsuSteps(arr);
    case 'dp-1d-knapsack':
      return generateDpHouseRobberSteps(arr);
    case 'xor-and-bitmasks':
      return generateXorSteps(arr);
    default:
      return generateOppositeEndsSteps(arr, Number(rawTarget));
  }
}

function generateOppositeEndsSteps(inputArr, target) {
  const arr = [...inputArr].sort((a, b) => a - b);
  const steps = [];
  let L = 0;
  let R = arr.length - 1;
  const eliminated = new Set();

  steps.push({
    array: [...arr],
    pointers: { L, R },
    windowRange: null,
    eliminatedIndices: [],
    highlightedIndices: [L, R],
    status: 'init',
    metricLabel: 'Current Pair Sum',
    metricValue: `${arr[L]} + ${arr[R]} = ${arr[L] + arr[R]}`,
    secondaryLabel: 'Target Sum',
    secondaryValue: `${target}`,
    actionTitle: 'Initialize Pointers at Extremes',
    reasoning: `Array is sorted. Place L = 0 (min = ${arr[L]}) and R = ${R} (max = ${arr[R]}).`,
  });

  while (L < R) {
    const sum = arr[L] + arr[R];
    if (sum === target) {
      steps.push({
        array: [...arr],
        pointers: { L, R },
        windowRange: null,
        eliminatedIndices: [...eliminated],
        highlightedIndices: [L, R],
        status: 'found',
        metricLabel: 'Current Pair Sum',
        metricValue: `${arr[L]} + ${arr[R]} = ${sum} (MATCH!)`,
        secondaryLabel: 'Target Sum',
        secondaryValue: `${target}`,
        actionTitle: `Match Found at (L=${L}, R=${R})!`,
        reasoning: `arr[${L}] (${arr[L]}) + arr[${R}] (${arr[R]}) == ${target}. Solved in ${steps.length} comparisons instead of ${(arr.length * (arr.length - 1)) / 2}!`,
      });
      return steps;
    } else if (sum < target) {
      steps.push({
        array: [...arr],
        pointers: { L, R },
        windowRange: null,
        eliminatedIndices: [...eliminated],
        highlightedIndices: [L, R],
        status: 'move-left',
        metricLabel: 'Current Pair Sum',
        metricValue: `${arr[L]} + ${arr[R]} = ${sum} < ${target}`,
        secondaryLabel: 'Decision',
        secondaryValue: 'Sum too small → L++',
        actionTitle: `${sum} < ${target} → Increment L (${L} → ${L + 1})`,
        reasoning: `Since arr[${R}] (${arr[R]}) is the largest remaining element and ${arr[L]} + ${arr[R]} is STILL < ${target}, arr[${L}] (${arr[L]}) can never reach ${target} with any element. Eliminate index ${L} and move L++!`,
      });
      eliminated.add(L);
      L++;
    } else {
      steps.push({
        array: [...arr],
        pointers: { L, R },
        windowRange: null,
        eliminatedIndices: [...eliminated],
        highlightedIndices: [L, R],
        status: 'move-right',
        metricLabel: 'Current Pair Sum',
        metricValue: `${arr[L]} + ${arr[R]} = ${sum} > ${target}`,
        secondaryLabel: 'Decision',
        secondaryValue: 'Sum too large → R--',
        actionTitle: `${sum} > ${target} → Decrement R (${R} → ${R - 1})`,
        reasoning: `Since arr[${L}] (${arr[L]}) is the smallest remaining element and ${arr[L]} + ${arr[R]} is ALREADY > ${target}, arr[${R}] (${arr[R]}) is too large for any remaining partner. Eliminate index ${R} and move R--!`,
      });
      eliminated.add(R);
      R--;
    }
  }

  steps.push({
    array: [...arr],
    pointers: { L, R },
    windowRange: null,
    eliminatedIndices: [...eliminated],
    highlightedIndices: [],
    status: 'not-found',
    metricLabel: 'Pointers Crossed',
    metricValue: `L (${L}) >= R (${R})`,
    secondaryLabel: 'Result',
    secondaryValue: 'No Valid Pair',
    actionTitle: 'Search Space Exhausted (L >= R)',
    reasoning: `Pointers met at index ${L}. All possible pairs have been mathematically ruled out in O(N) steps.`,
  });

  return steps;
}

function generateFastSlowSteps(arr, cycleEntryInput) {
  const n = arr.length;
  const hasCycle = cycleEntryInput >= 0 && cycleEntryInput < n - 1;
  const cycleEntry = hasCycle ? cycleEntryInput : -1;
  const steps = [];

  const nextIndex = (idx) => {
    if (idx === null || idx >= n) return null;
    if (idx === n - 1) return hasCycle ? cycleEntry : null;
    return idx + 1;
  };

  let slow = 0;
  let fast = 0;
  let stepCount = 0;

  steps.push({
    array: [...arr],
    pointers: { Slow: slow, Fast: fast },
    windowRange: null,
    cycleEdge: hasCycle ? { from: n - 1, to: cycleEntry } : null,
    eliminatedIndices: [],
    highlightedIndices: [0],
    status: 'init',
    metricLabel: 'Pointer Positions',
    metricValue: `Slow = idx 0, Fast = idx 0`,
    secondaryLabel: 'Graph Mode',
    secondaryValue: hasCycle ? `Cycle: tail (${n - 1}) → idx ${cycleEntry}` : 'No Cycle (Find Midpoint)',
    actionTitle: 'Initialize Slow & Fast at Head (Index 0)',
    reasoning: hasCycle
      ? `Tail node at index ${n - 1} loops back to index ${cycleEntry} (value ${arr[cycleEntry]}). Slow moves +1 step; Fast moves +2 steps.`
      : `Linear list with no cycle. When Fast reaches the end at 2x speed, Slow at 1x speed will be at the exact middle!`,
  });

  const maxIterations = n * 2 + 4;
  while (stepCount < maxIterations) {
    const nextSlow = nextIndex(slow);
    const fastStep1 = nextIndex(fast);
    const nextFast = fastStep1 !== null ? nextIndex(fastStep1) : null;

    if (fastStep1 === null || nextFast === null) {
      steps.push({
        array: [...arr],
        pointers: { Slow: slow, Fast: fastStep1 ?? fast },
        windowRange: null,
        cycleEdge: null,
        eliminatedIndices: [],
        highlightedIndices: [slow],
        status: 'found',
        metricLabel: 'Midpoint Found!',
        metricValue: `Slow at idx ${slow} (val: ${arr[slow]})`,
        secondaryLabel: 'Fast Status',
        secondaryValue: 'Reached End (NULL)',
        actionTitle: `Fast Reached End → Slow is at Exact Midpoint (Index ${slow})!`,
        reasoning: `Because Fast traveled twice as fast as Slow and reached the end of the ${n}-element sequence, Slow is guaranteed to be at the middle index (${slow}) in a single pass!`,
      });
      return steps;
    }

    slow = nextSlow;
    fast = nextFast;
    stepCount++;

    if (slow === fast) {
      steps.push({
        array: [...arr],
        pointers: { Slow: slow, Fast: fast },
        windowRange: null,
        cycleEdge: hasCycle ? { from: n - 1, to: cycleEntry } : null,
        eliminatedIndices: [],
        highlightedIndices: [slow],
        status: 'found',
        metricLabel: 'Collision Detected!',
        metricValue: `Slow == Fast at idx ${slow} (val: ${arr[slow]})`,
        secondaryLabel: 'Steps Taken',
        secondaryValue: `${stepCount} iterations (O(1) space)`,
        actionTitle: `Cycle Confirmed! Slow & Fast Met at Index ${slow}`,
        reasoning: `Inside the cycle, Fast closed the distance to Slow by +1 node per step until they landed on index ${slow} simultaneously!`,
      });
      return steps;
    }

    steps.push({
      array: [...arr],
      pointers: { Slow: slow, Fast: fast },
      windowRange: null,
      cycleEdge: hasCycle ? { from: n - 1, to: cycleEntry } : null,
      eliminatedIndices: [],
      highlightedIndices: [slow, fast],
      status: 'move-left',
      metricLabel: 'Current Positions',
      metricValue: `Slow: idx ${slow} (${arr[slow]}) | Fast: idx ${fast} (${arr[fast]})`,
      secondaryLabel: 'Speed Ratio',
      secondaryValue: `Step #${stepCount} (1x vs 2x)`,
      actionTitle: `Step #${stepCount}: Slow → ${slow}, Fast → ${fast}`,
      reasoning: `Slow advanced +1 step to index ${slow}. Fast advanced +2 steps to index ${fast}.`,
    });
  }

  return steps;
}

function generateReadWriteSteps(inputArr, maxAllowedDuplicates) {
  const arr = [...inputArr].sort((a, b) => a - b);
  const k = Math.max(1, Math.min(3, maxAllowedDuplicates || 1));
  const steps = [];

  if (arr.length === 0) return steps;

  let write = Math.min(k, arr.length);

  steps.push({
    array: [...arr],
    pointers: { Write: write, Read: write },
    windowRange: { start: 0, end: write - 1, label: 'Valid Prefix' },
    eliminatedIndices: [],
    highlightedIndices: [0],
    status: 'init',
    metricLabel: 'Valid Prefix Length',
    metricValue: `write = ${write}`,
    secondaryLabel: 'Rule',
    secondaryValue: `Keep at most ${k} of each value`,
    actionTitle: `Initialize Write = ${write}, Read = ${write}`,
    reasoning: `The first ${write} element(s) are automatically valid. Prefix [0 .. ${write - 1}] is locked in.`,
  });

  const skippedIndices = [];

  for (let read = k; read < arr.length; read++) {
    const compareVal = arr[write - k];
    const currentVal = arr[read];

    if (currentVal !== compareVal) {
      arr[write] = currentVal;
      steps.push({
        array: [...arr],
        pointers: { Write: write + 1, Read: read },
        windowRange: { start: 0, end: write, label: 'Valid Prefix' },
        eliminatedIndices: [...skippedIndices],
        highlightedIndices: [write, read],
        status: 'found',
        metricLabel: 'Valid Prefix Length',
        metricValue: `${write + 1} elements`,
        secondaryLabel: 'Comparison',
        secondaryValue: `arr[${read}] (${currentVal}) != arr[${write - k}] (${compareVal})`,
        actionTitle: `Keep ${currentVal}! Copy to arr[${write}] & Advance Write → ${write + 1}`,
        reasoning: `arr[read] (${currentVal}) differs from arr[write - ${k}] (${compareVal}), so keeping it does not exceed ${k} duplicates. Written to slot ${write}!`,
      });
      write++;
    } else {
      skippedIndices.push(read);
      steps.push({
        array: [...arr],
        pointers: { Write: write, Read: read },
        windowRange: { start: 0, end: write - 1, label: 'Valid Prefix' },
        eliminatedIndices: [...skippedIndices],
        highlightedIndices: [read],
        status: 'move-right',
        metricLabel: 'Valid Prefix Length',
        metricValue: `${write} elements (unchanged)`,
        secondaryLabel: 'Comparison',
        secondaryValue: `arr[${read}] (${currentVal}) == arr[${write - k}] (${compareVal})`,
        actionTitle: `Duplicate ${currentVal} at Read=${read} → Skip! (Write stays at ${write})`,
        reasoning: `We already have ${k} instance(s) of ${currentVal} at the end of our valid prefix. Read advances, while Write waits at slot ${write} to overwrite this duplicate later!`,
      });
    }
  }

  steps.push({
    array: [...arr],
    pointers: { Write: write, Read: arr.length - 1 },
    windowRange: { start: 0, end: write - 1, label: `Final Valid Prefix (len = ${write})` },
    eliminatedIndices: Array.from({ length: arr.length - write }, (_, i) => write + i),
    highlightedIndices: Array.from({ length: write }, (_, i) => i),
    status: 'found',
    metricLabel: 'Final New Length',
    metricValue: `k = ${write}`,
    secondaryLabel: 'Final Output Prefix',
    secondaryValue: `[${arr.slice(0, write).join(', ')}]`,
    actionTitle: `Complete! In-Place Compacted Length = ${write}`,
    reasoning: `First ${write} slots contain [${arr.slice(0, write).join(', ')}]. Completed in 1 pass with O(1) extra memory!`,
  });

  return steps;
}

function generateVariableWindowSteps(arr, maxBudget) {
  const steps = [];
  let L = 0;
  let windowSum = 0;
  let maxLen = 0;
  let bestRange = null;

  steps.push({
    array: [...arr],
    pointers: { L: 0, R: 0 },
    windowRange: null,
    eliminatedIndices: [],
    highlightedIndices: [],
    status: 'init',
    metricLabel: 'Window Sum',
    metricValue: `0 (Budget ≤ ${maxBudget})`,
    secondaryLabel: 'Best Length So Far',
    secondaryValue: `0`,
    actionTitle: 'Initialize Dynamic Window at L = 0',
    reasoning: `We will expand R step by step to grow the subarray, and shrink L in a while-loop whenever windowSum > ${maxBudget}.`,
  });

  for (let R = 0; R < arr.length; R++) {
    windowSum += arr[R];

    steps.push({
      array: [...arr],
      pointers: { L, R },
      windowRange: { start: L, end: R, label: `Window [${L}..${R}]` },
      eliminatedIndices: [],
      highlightedIndices: [R],
      status: windowSum <= maxBudget ? 'move-left' : 'move-right',
      metricLabel: 'Window Sum',
      metricValue: `${windowSum} ${windowSum <= maxBudget ? '≤' : '>'} ${maxBudget}`,
      secondaryLabel: 'Best Length So Far',
      secondaryValue: `${maxLen}${bestRange ? ` ([${bestRange[0]}..${bestRange[1]}])` : ''}`,
      actionTitle: `Expand R to ${R} (Add arr[${R}] = ${arr[R]}) → Sum = ${windowSum}`,
      reasoning:
        windowSum <= maxBudget
          ? `Added ${arr[R]}. Window [${L}..${R}] has sum ${windowSum} ≤ ${maxBudget} (Valid!).`
          : `Added ${arr[R]}. Window [${L}..${R}] sum is ${windowSum} > ${maxBudget} (Constraint violated! Must shrink from Left).`,
    });

    while (windowSum > maxBudget && L <= R) {
      const removed = arr[L];
      windowSum -= removed;
      L++;

      steps.push({
        array: [...arr],
        pointers: { L, R },
        windowRange: L <= R ? { start: L, end: R, label: `Window [${L}..${R}]` } : null,
        eliminatedIndices: [],
        highlightedIndices: [L - 1],
        status: windowSum <= maxBudget ? 'move-left' : 'move-right',
        metricLabel: 'Window Sum',
        metricValue: `${windowSum} ${windowSum <= maxBudget ? '≤' : '>'} ${maxBudget}`,
        secondaryLabel: 'Best Length So Far',
        secondaryValue: `${maxLen}${bestRange ? ` ([${bestRange[0]}..${bestRange[1]}])` : ''}`,
        actionTitle: `Shrink L (${L - 1} → ${L}): Subtract arr[${L - 1}] (${removed}) → Sum = ${windowSum}`,
        reasoning:
          windowSum <= maxBudget
            ? `Removed ${removed} from left. Window [${L}..${R}] sum is now ${windowSum} ≤ ${maxBudget} — validity restored!`
            : `Removed ${removed}, but sum (${windowSum}) is still > ${maxBudget}. Continue shrinking L!`,
      });
    }

    const currentLen = R - L + 1;
    if (currentLen > maxLen) {
      maxLen = currentLen;
      bestRange = [L, R];
      steps.push({
        array: [...arr],
        pointers: { L, R },
        windowRange: { start: L, end: R, label: `New Best! Length = ${maxLen}` },
        eliminatedIndices: [],
        highlightedIndices: Array.from({ length: currentLen }, (_, i) => L + i),
        status: 'found',
        metricLabel: 'Valid Window Sum',
        metricValue: `${windowSum} ≤ ${maxBudget}`,
        secondaryLabel: 'Best Length Updated!',
        secondaryValue: `${maxLen} (indices [${L}..${R}])`,
        actionTitle: `New Longest Valid Window! Length = ${maxLen} at [${L}..${R}]`,
        reasoning: `Window [${L}..${R}] is valid (sum = ${windowSum} ≤ ${maxBudget}) with length ${currentLen}, beating previous best!`,
      });
    }
  }

  return steps;
}

function generateFixedWindowSteps(arr, rawK) {
  const K = Math.max(1, Math.min(arr.length, rawK || 3));
  const steps = [];
  let windowSum = 0;
  let maxSum = -Infinity;
  let bestStart = 0;

  steps.push({
    array: [...arr],
    pointers: { L: 0, R: 0 },
    windowRange: null,
    eliminatedIndices: [],
    highlightedIndices: [],
    status: 'init',
    metricLabel: 'Running Window Sum',
    metricValue: '0',
    secondaryLabel: `Max Sum (Size K=${K})`,
    secondaryValue: '—',
    actionTitle: `Initialize Fixed Window of Length K = ${K}`,
    reasoning: `First build up the initial window of size ${K}, then slide right by adding arr[R] and subtracting arr[R - ${K}].`,
  });

  for (let R = 0; R < arr.length; R++) {
    windowSum += arr[R];
    let evictedText = '';
    if (R >= K) {
      const leaving = arr[R - K];
      windowSum -= leaving;
      evictedText = ` and subtract exiting arr[${R - K}] (${leaving})`;
    }

    const L = Math.max(0, R - K + 1);
    const isFullWindow = R >= K - 1;
    let isNewBest = false;

    if (isFullWindow && windowSum > maxSum) {
      maxSum = windowSum;
      bestStart = L;
      isNewBest = true;
    }

    steps.push({
      array: [...arr],
      pointers: { L, R },
      windowRange: {
        start: L,
        end: R,
        label: isFullWindow ? `Fixed Size K=${K} [${L}..${R}]` : `Building (${R + 1}/${K})`,
      },
      eliminatedIndices: R >= K ? [R - K] : [],
      highlightedIndices: isFullWindow ? Array.from({ length: K }, (_, i) => L + i) : [R],
      status: isNewBest ? 'found' : 'move-left',
      metricLabel: 'Current Window Sum',
      metricValue: `${windowSum}${isFullWindow ? ` (len=${K})` : ` (len=${R + 1} < ${K})`}`,
      secondaryLabel: `Max Sum (Size K=${K})`,
      secondaryValue: maxSum === -Infinity ? 'Building...' : `${maxSum} (at [${bestStart}..${bestStart + K - 1}])`,
      actionTitle: isFullWindow
        ? `Slide Window to [${L}..${R}]: Add arr[${R}] (${arr[R]})${evictedText} → Sum = ${windowSum}`
        : `Grow Initial Window [0..${R}]: Add arr[${R}] (${arr[R]}) → Sum = ${windowSum}`,
      reasoning: isFullWindow
        ? isNewBest
          ? `Window [${L}..${R}] has exact size ${K} and sum ${windowSum}, which sets a NEW maximum sum!`
          : `Window [${L}..${R}] has sum ${windowSum} ≤ current best (${maxSum}). Updated in O(1) time!`
        : `Window has ${R + 1} element(s); need ${K - (R + 1)} more to reach fixed size K = ${K}.`,
    });
  }

  return steps;
}

function generateBoundaryBSSteps(inputArr, target) {
  const arr = [...inputArr].sort((a, b) => a - b);
  const steps = [];
  let L = 0;
  let R = arr.length - 1;
  let ans = arr.length;
  const eliminated = new Set();

  const cellTags = arr.map((v) => (v >= target ? 'T' : 'F'));

  steps.push({
    array: [...arr],
    cellBadges: cellTags,
    pointers: { L, R },
    windowRange: { start: L, end: R, label: `Active Search Range [${L}..${R}]` },
    eliminatedIndices: [],
    highlightedIndices: [],
    status: 'init',
    metricLabel: `Predicate: arr[i] >= ${target}`,
    metricValue: `[${cellTags.join(', ')}]`,
    secondaryLabel: 'Best Candidate (ans)',
    secondaryValue: 'None yet',
    actionTitle: `Find First Index Where arr[i] >= ${target} (First 'T')`,
    reasoning: `Notice how the predicate (arr[i] >= ${target}) partitions the sorted array into [${cellTags.join(', ')}]. We want the first 'T'!`,
  });

  while (L <= R) {
    const mid = Math.floor(L + (R - L) / 2);
    const isTrue = arr[mid] >= target;

    if (isTrue) {
      ans = mid;
      steps.push({
        array: [...arr],
        cellBadges: cellTags,
        pointers: { L, Mid: mid, R },
        windowRange: { start: L, end: R, label: `Probing Mid = ${mid}` },
        eliminatedIndices: [...eliminated],
        highlightedIndices: [mid],
        status: 'found',
        metricLabel: `Probe Mid = ${mid} (val: ${arr[mid]})`,
        metricValue: `${arr[mid]} >= ${target} is TRUE!`,
        secondaryLabel: 'Best Candidate (ans)',
        secondaryValue: `idx ${ans} (val: ${arr[ans]})`,
        actionTitle: `Mid=${mid} (${arr[mid]}) is TRUE! Save ans = ${mid} & Search Left (R = ${mid - 1})`,
        reasoning: `Since arr[${mid}] = ${arr[mid]} >= ${target}, index ${mid} is valid, and everything to its right [${mid + 1}..${R}] is even larger. Discard right half and check [${L}..${mid - 1}] for an earlier True!`,
      });
      for (let i = mid; i <= R; i++) eliminated.add(i);
      R = mid - 1;
    } else {
      steps.push({
        array: [...arr],
        cellBadges: cellTags,
        pointers: { L, Mid: mid, R },
        windowRange: { start: L, end: R, label: `Probing Mid = ${mid}` },
        eliminatedIndices: [...eliminated],
        highlightedIndices: [mid],
        status: 'move-left',
        metricLabel: `Probe Mid = ${mid} (val: ${arr[mid]})`,
        metricValue: `${arr[mid]} >= ${target} is FALSE!`,
        secondaryLabel: 'Best Candidate (ans)',
        secondaryValue: ans < arr.length ? `idx ${ans} (val: ${arr[ans]})` : 'None yet',
        actionTitle: `Mid=${mid} (${arr[mid]}) is FALSE! Discard Left Half → L = ${mid + 1}`,
        reasoning: `Since arr[${mid}] = ${arr[mid]} < ${target}, index ${mid} and everything to its left [${L}..${mid}] are also < ${target}. Advance L to ${mid + 1}!`,
      });
      for (let i = L; i <= mid; i++) eliminated.add(i);
      L = mid + 1;
    }
  }

  steps.push({
    array: [...arr],
    cellBadges: cellTags,
    pointers: ans < arr.length ? { Ans: ans } : {},
    windowRange: null,
    eliminatedIndices: [...eliminated],
    highlightedIndices: ans < arr.length ? [ans] : [],
    status: ans < arr.length ? 'found' : 'not-found',
    metricLabel: 'Search Terminated (L > R)',
    metricValue: ans < arr.length ? `First >= ${target} is at idx ${ans} (${arr[ans]})` : `All elements < ${target}`,
    secondaryLabel: 'Total Probes',
    secondaryValue: `${steps.length - 1} steps (O(log N))`,
    actionTitle:
      ans < arr.length
        ? `Boundary Found! First True is at Index ${ans} (Value = ${arr[ans]})`
        : `No Element >= ${target} Found (Returns N = ${arr.length})`,
    reasoning: `Binary Search pinpointed the exact False → True boundary in just ${steps.length - 1} logarithmic steps!`,
  });

  return steps;
}

function generateBSOnAnswerSteps(pilesInput, maxHoursInput) {
  const piles = pilesInput.map((x) => Math.max(1, x));
  const maxPile = Math.max(...piles, 1);
  const H = Math.max(piles.length, maxHoursInput || piles.length);

  const answerSpace =
    maxPile <= 12
      ? Array.from({ length: maxPile }, (_, i) => i + 1)
      : Array.from({ length: 11 }, (_, i) =>
          Math.max(1, Math.round(1 + (i * (maxPile - 1)) / 10))
        );

  const hoursForSpeed = (spd) =>
    piles.reduce((sum, p) => sum + Math.ceil(p / spd), 0);

  const cellTags = answerSpace.map((spd) => (hoursForSpeed(spd) <= H ? 'T' : 'F'));
  const steps = [];
  let L = 0;
  let R = answerSpace.length - 1;
  let bestIdx = R;
  const eliminated = new Set();

  steps.push({
    array: [...answerSpace],
    cellBadges: cellTags,
    pointers: { L, R },
    windowRange: { start: L, end: R, label: `Candidate Speeds [${answerSpace[L]} .. ${answerSpace[R]}]` },
    eliminatedIndices: [],
    highlightedIndices: [],
    status: 'init',
    metricLabel: `Piles: [${piles.join(', ')}]`,
    metricValue: `Deadline H = ${H} hrs`,
    secondaryLabel: 'Best Feasible Speed',
    secondaryValue: 'Searching...',
    actionTitle: `Binary Search on Answer Space: Speed K ∈ [${answerSpace[L]} .. ${answerSpace[R]}]`,
    reasoning: `Instead of searching the piles array, the boxes above represent candidate SPEEDS K! For each speed K, canFinish(K) checks if ∑ ⌈pile / K⌉ ≤ ${H} hours.`,
  });

  while (L <= R) {
    const mid = Math.floor(L + (R - L) / 2);
    const speed = answerSpace[mid];
    const hrs = hoursForSpeed(speed);
    const feasible = hrs <= H;
    const breakdown = piles.map((p) => `⌈${p}/${speed}⌉=${Math.ceil(p / speed)}`).join(' + ');

    if (feasible) {
      bestIdx = mid;
      steps.push({
        array: [...answerSpace],
        cellBadges: cellTags,
        pointers: { L, Mid: mid, R },
        windowRange: { start: L, end: R, label: `Testing Speed = ${speed}` },
        eliminatedIndices: [...eliminated],
        highlightedIndices: [mid],
        status: 'found',
        metricLabel: `Check Speed K = ${speed}`,
        metricValue: `${hrs} hrs ≤ ${H} hrs (FEASIBLE!)`,
        secondaryLabel: 'Best Speed So Far',
        secondaryValue: `K = ${speed} (${hrs} hrs)`,
        actionTitle: `Speed K = ${speed} takes ${hrs} hrs ≤ ${H} → Feasible! Try Slower (R = ${mid - 1})`,
        reasoning: `At speed ${speed}: ${breakdown} = ${hrs} hours ≤ ${H}. Save K = ${speed} and search left for an even smaller valid speed!`,
      });
      for (let i = mid; i <= R; i++) eliminated.add(i);
      R = mid - 1;
    } else {
      steps.push({
        array: [...answerSpace],
        cellBadges: cellTags,
        pointers: { L, Mid: mid, R },
        windowRange: { start: L, end: R, label: `Testing Speed = ${speed}` },
        eliminatedIndices: [...eliminated],
        highlightedIndices: [mid],
        status: 'move-right',
        metricLabel: `Check Speed K = ${speed}`,
        metricValue: `${hrs} hrs > ${H} hrs (TOO SLOW!)`,
        secondaryLabel: 'Best Speed So Far',
        secondaryValue: `K = ${answerSpace[bestIdx]}`,
        actionTitle: `Speed K = ${speed} takes ${hrs} hrs > ${H} → Too Slow! Increase Speed (L = ${mid + 1})`,
        reasoning: `At speed ${speed}: ${breakdown} = ${hrs} hours > ${H}. Any speed ≤ ${speed} will also fail, so discard [${L}..${mid}] and move L = ${mid + 1}!`,
      });
      for (let i = L; i <= mid; i++) eliminated.add(i);
      L = mid + 1;
    }
  }

  steps.push({
    array: [...answerSpace],
    cellBadges: cellTags,
    pointers: { Optimal: bestIdx },
    windowRange: null,
    eliminatedIndices: [...eliminated],
    highlightedIndices: [bestIdx],
    status: 'found',
    metricLabel: 'Minimum Valid Speed',
    metricValue: `K = ${answerSpace[bestIdx]} (${hoursForSpeed(answerSpace[bestIdx])} hrs ≤ ${H})`,
    secondaryLabel: 'Total O(N) Checks',
    secondaryValue: `${steps.length - 1} checks`,
    actionTitle: `Optimal Answer Found: Minimum Speed K = ${answerSpace[bestIdx]}`,
    reasoning: `Speed ${answerSpace[bestIdx]} is the exact minimum threshold where canFinish(K) flips from False to True!`,
  });

  return steps;
}

function generatePrefixSumSteps(arr, K) {
  const steps = [];
  const prefixMap = { 0: 1 };
  let curSum = 0;
  let totalCount = 0;

  const formatMap = (m) =>
    Object.entries(m)
      .map(([k, v]) => `${k}:${v}`)
      .join(', ');

  steps.push({
    array: [...arr],
    pointers: { R: 0 },
    windowRange: null,
    eliminatedIndices: [],
    highlightedIndices: [],
    status: 'init',
    metricLabel: 'Running Prefix Sum',
    metricValue: `curSum = 0 (Target K = ${K})`,
    secondaryLabel: 'HashMap {prefixSum : count}',
    secondaryValue: `{ ${formatMap(prefixMap)} }`,
    actionTitle: 'Seed HashMap with Base Case {0 : 1}',
    reasoning: `Initializing map[0] = 1 handles subarrays starting at index 0 (when curSum itself equals ${K}, curSum - ${K} = 0).`,
  });

  for (let R = 0; R < arr.length; R++) {
    curSum += arr[R];
    const needed = curSum - K;
    const matches = prefixMap[needed] || 0;
    totalCount += matches;
    prefixMap[curSum] = (prefixMap[curSum] || 0) + 1;

    steps.push({
      array: [...arr],
      pointers: { R },
      windowRange: { start: 0, end: R, label: `Prefix [0..${R}] Sum = ${curSum}` },
      eliminatedIndices: [],
      highlightedIndices: [R],
      status: matches > 0 ? 'found' : 'move-left',
      metricLabel: `curSum = ${curSum} | Need: ${curSum} - ${K} = ${needed}`,
      metricValue: matches > 0 ? `Found ${matches} match(es)! (Total = ${totalCount})` : `0 matches (Total = ${totalCount})`,
      secondaryLabel: 'HashMap {prefixSum : count}',
      secondaryValue: `{ ${formatMap(prefixMap)} }`,
      actionTitle:
        matches > 0
          ? `idx ${R} (val ${arr[R]}): curSum=${curSum}. Map has (${needed}) × ${matches} → +${matches} Subarray(s)!`
          : `idx ${R} (val ${arr[R]}): curSum=${curSum}. Complement (${needed}) not in map. Record map[${curSum}]++`,
      reasoning:
        matches > 0
          ? `Because ${matches} earlier prefix(es) had sum = ${needed}, subtracting those prefixes from [0..${R}] (sum ${curSum}) leaves ${matches} contiguous subarray(s) ending at index ${R} with exact sum ${curSum} - (${needed}) = ${K}!`
          : `Checked if needed prefix (${curSum} - ${K} = ${needed}) exists in map (No). Added curSum (${curSum}) into HashMap for future indices.`,
    });
  }

  return steps;
}

function generateDifferenceArraySteps(inputArr, val) {
  const n = Math.max(5, inputArr.length);
  const V = val || 10;
  const diff = Array(n).fill(0);
  const steps = [];

  steps.push({
    array: [...diff],
    pointers: { L: 1, R: 4 },
    windowRange: null,
    eliminatedIndices: [],
    highlightedIndices: [],
    status: 'init',
    metricLabel: 'Difference Array State',
    metricValue: 'All 0s',
    secondaryLabel: 'Planned Range Updates',
    secondaryValue: `Update #1: [1..3] +${V}, Update #2: [2..4] +${V}`,
    actionTitle: 'Initialize Difference Array of Size N',
    reasoning: `Instead of looping over [L..R] for each update, we only touch diff[L] += ${V} and diff[R + 1] -= ${V}!`,
  });

  // Update 1: [1..3] +V
  diff[1] += V;
  if (4 < n) diff[4] -= V;
  steps.push({
    array: [...diff],
    pointers: { L: 1, R: 4 },
    windowRange: { start: 1, end: 3, label: `Range Update #1: [1..3] +${V}` },
    eliminatedIndices: [],
    highlightedIndices: [1, 4],
    status: 'move-left',
    metricLabel: 'O(1) Point Updates Applied',
    metricValue: `diff[1] += ${V}, diff[4] -= ${V}`,
    secondaryLabel: 'Operations Used',
    secondaryValue: 'Just 2 array writes!',
    actionTitle: `Range [1..3] +${V}: Set diff[1] = +${V} and diff[4] = -${V}`,
    reasoning: `+${V} at index 1 starts the increment; -${V} at index 4 (R + 1) cancels it out after index 3!`,
  });

  // Update 2: [2..4] +V
  diff[2] += V;
  if (5 < n) diff[5] -= V;
  steps.push({
    array: [...diff],
    pointers: { L: 2, R: Math.min(n - 1, 5) },
    windowRange: { start: 2, end: 4, label: `Range Update #2: [2..4] +${V}` },
    eliminatedIndices: [],
    highlightedIndices: [2, Math.min(n - 1, 5)],
    status: 'move-left',
    metricLabel: 'O(1) Point Updates Applied',
    metricValue: `diff[2] += ${V}, diff[5] -= ${V}`,
    secondaryLabel: 'Operations Used',
    secondaryValue: '2 more array writes!',
    actionTitle: `Range [2..4] +${V}: Set diff[2] += ${V} and diff[5] -= ${V}`,
    reasoning: `All range updates are now encoded in the Difference Array! Now we do 1 Prefix Sum pass to reveal the final values.`,
  });

  // Prefix sum reconstruction
  for (let i = 1; i < n; i++) {
    diff[i] += diff[i - 1];
    steps.push({
      array: [...diff],
      pointers: { Scan: i },
      windowRange: { start: 0, end: i, label: `Reconstructed Prefix [0..${i}]` },
      eliminatedIndices: [],
      highlightedIndices: [i],
      status: i === n - 1 ? 'found' : 'move-left',
      metricLabel: `Reconstruct idx ${i}`,
      metricValue: `diff[${i}] += diff[${i - 1}] → ${diff[i]}`,
      secondaryLabel: 'Overlap at idx 2 & 3',
      secondaryValue: `${V * 2} (Both updates applied!)`,
      actionTitle: `Prefix Pass idx ${i}: Value is now ${diff[i]}`,
      reasoning: `Accumulating diff[${i}] += diff[${i - 1}] carries active range increments forward automatically!`,
    });
  }

  return steps;
}

function generateComplementHashSteps(arr, target) {
  const steps = [];
  const seen = {};

  steps.push({
    array: [...arr],
    pointers: { i: 0 },
    windowRange: null,
    eliminatedIndices: [],
    highlightedIndices: [],
    status: 'init',
    metricLabel: 'Target Sum',
    metricValue: `${target}`,
    secondaryLabel: 'HashMap {val : index}',
    secondaryValue: '{} (Empty)',
    actionTitle: 'Initialize Empty HashMap for O(1) Complement Lookup',
    reasoning: `Array is unsorted. At each index i, we check if (target - arr[i]) is already in our HashMap!`,
  });

  for (let i = 0; i < arr.length; i++) {
    const x = arr[i];
    const needed = target - x;
    const mapStr = Object.entries(seen)
      .map(([k, v]) => `${k}@idx${v}`)
      .join(', ');

    if (seen[needed] !== undefined) {
      const prevIdx = seen[needed];
      steps.push({
        array: [...arr],
        pointers: { Match: prevIdx, i },
        windowRange: null,
        eliminatedIndices: [],
        highlightedIndices: [prevIdx, i],
        status: 'found',
        metricLabel: `At idx ${i} (val ${x})`,
        metricValue: `Need ${target} - ${x} = ${needed} (FOUND at idx ${prevIdx}!)`,
        secondaryLabel: 'HashMap {val : index}',
        secondaryValue: `{ ${mapStr} }`,
        actionTitle: `Complement ${needed} Found in HashMap at Index ${prevIdx}!`,
        reasoning: `arr[${prevIdx}] (${needed}) + arr[${i}] (${x}) == ${target}! Found in O(1) lookup without sorting!`,
      });
      return steps;
    }

    seen[x] = i;
    const updatedMapStr = Object.entries(seen)
      .map(([k, v]) => `${k}@idx${v}`)
      .join(', ');

    steps.push({
      array: [...arr],
      pointers: { i },
      windowRange: null,
      eliminatedIndices: [],
      highlightedIndices: [i],
      status: 'move-left',
      metricLabel: `At idx ${i} (val ${x})`,
      metricValue: `Need ${target} - ${x} = ${needed} (Not in map yet)`,
      secondaryLabel: 'HashMap {val : index}',
      secondaryValue: `{ ${updatedMapStr} }`,
      actionTitle: `${needed} Not Seen Yet → Store ${x}@idx${i} in HashMap`,
      reasoning: `Saved ${x} -> index ${i} in the HashMap so any future element needing ${x} can find it in O(1) time!`,
    });
  }

  return steps;
}

function generateMonotonicStackSteps(arr) {
  const steps = [];
  const stack = [];
  const result = Array(arr.length).fill('—');

  steps.push({
    array: [...arr],
    cellBadges: [...result],
    pointers: { i: 0 },
    windowRange: null,
    eliminatedIndices: [],
    highlightedIndices: [],
    status: 'init',
    metricLabel: 'Monotonic Decreasing Stack',
    metricValue: 'Empty []',
    secondaryLabel: 'Resolved Next Greater',
    secondaryValue: `[${result.join(', ')}]`,
    actionTitle: 'Initialize Empty Monotonic Stack',
    reasoning: `We scan i from 0 to ${arr.length - 1}. Stack stores indices waiting for a strictly greater element. Badge above each box shows its resolved Next Greater value.`,
  });

  for (let i = 0; i < arr.length; i++) {
    const val = arr[i];
    const poppedList = [];

    while (stack.length > 0 && val > arr[stack[stack.length - 1]]) {
      const topIdx = stack.pop();
      result[topIdx] = `→${val}`;
      poppedList.push(`${arr[topIdx]} (idx ${topIdx})`);
    }

    stack.push(i);
    const stackDisplay = stack.map((idx) => `${arr[idx]}@${idx}`).join(', ');

    steps.push({
      array: [...arr],
      cellBadges: [...result],
      pointers: { Scan: i },
      windowRange: null,
      eliminatedIndices: [],
      highlightedIndices: [...stack],
      status: poppedList.length > 0 ? 'found' : 'move-left',
      metricLabel: 'Stack [val@idx] (Decreasing)',
      metricValue: `[ ${stackDisplay} ]`,
      secondaryLabel: 'Resolved in This Step',
      secondaryValue: poppedList.length > 0 ? poppedList.join(', ') : 'None (Pushed to wait)',
      actionTitle:
        poppedList.length > 0
          ? `arr[${i}] = ${val} > Stack Top! Popped & Resolved [${poppedList.join(', ')}], then Pushed ${val}`
          : `arr[${i}] = ${val} ≤ Stack Top → Push idx ${i} (${val}) onto Stack`,
      reasoning:
        poppedList.length > 0
          ? `${val} is the FIRST element to the right that is larger than ${poppedList.join(' and ')}! We pop them, record ${val} as their Next Greater element, and push ${val}@${i}.`
          : `${val} does not exceed the top of the stack, so it cannot resolve any waiting elements. Push ${val}@${i} onto the decreasing stack to wait for a future warmer day.`,
    });
  }

  return steps;
}

function generateGreedyIntervalSteps(inputEnds, durationInput) {
  const dur = Math.max(1, durationInput || 2);
  const ends = [...inputEnds].sort((a, b) => a - b);
  const starts = ends.map((e, i) => Math.max(0, e - dur - (i % 2)));
  const badges = ends.map((e, i) => `[${starts[i]}..${e}]`);
  const steps = [];

  let lastEnd = -Infinity;
  let kept = 0;
  const keptIndices = [];
  const skippedIndices = [];

  steps.push({
    array: [...ends],
    cellBadges: badges,
    pointers: { i: 0 },
    windowRange: null,
    eliminatedIndices: [],
    highlightedIndices: [],
    status: 'init',
    metricLabel: 'Sorted by End Time',
    metricValue: badges.join(', '),
    secondaryLabel: 'Last End Time (lastEnd)',
    secondaryValue: '-∞ (0 intervals kept)',
    actionTitle: 'Sort Intervals by End Time Ascending',
    reasoning: `Each box shows the End Time of interval [start..end]. Picking the earliest-ending valid interval leaves maximum room for future intervals!`,
  });

  for (let i = 0; i < ends.length; i++) {
    const s = starts[i];
    const e = ends[i];
    if (s >= lastEnd) {
      kept++;
      lastEnd = e;
      keptIndices.push(i);
      steps.push({
        array: [...ends],
        cellBadges: badges,
        pointers: { Pick: i },
        windowRange: null,
        eliminatedIndices: [...skippedIndices],
        highlightedIndices: [...keptIndices],
        status: 'found',
        metricLabel: `Check Interval [${s}..${e}]`,
        metricValue: `start (${s}) >= lastEnd → KEEP!`,
        secondaryLabel: 'Updated State',
        secondaryValue: `lastEnd = ${lastEnd} | Kept = ${kept}`,
        actionTitle: `Keep Interval [${s}..${e}]! Update lastEnd = ${lastEnd}`,
        reasoning: `Because start (${s}) does not overlap with our previous end time, we greedily select it!`,
      });
    } else {
      skippedIndices.push(i);
      steps.push({
        array: [...ends],
        cellBadges: badges,
        pointers: { Skip: i },
        windowRange: null,
        eliminatedIndices: [...skippedIndices],
        highlightedIndices: [...keptIndices],
        status: 'move-right',
        metricLabel: `Check Interval [${s}..${e}]`,
        metricValue: `start (${s}) < lastEnd (${lastEnd}) → OVERLAP!`,
        secondaryLabel: 'Updated State',
        secondaryValue: `lastEnd stays ${lastEnd} | Kept = ${kept}`,
        actionTitle: `Skip Overlapping Interval [${s}..${e}] (Starts at ${s} < ${lastEnd})`,
        reasoning: `Interval [${s}..${e}] conflicts with our already chosen earlier-ending interval (which ended at ${lastEnd}). Skip it!`,
      });
    }
  }

  return steps;
}

function generateBacktrackingSteps(inputArr, target) {
  const nums = inputArr.slice(0, 4);
  const steps = [];
  const current = [];
  const foundSubsets = [];

  steps.push({
    array: [...nums],
    cellBadges: nums.map(() => '—'),
    pointers: { idx: 0 },
    windowRange: null,
    eliminatedIndices: [],
    highlightedIndices: [],
    status: 'init',
    metricLabel: 'Current Path (current[])',
    metricValue: '[] (Empty)',
    secondaryLabel: 'Subsets Recorded',
    secondaryValue: '0',
    actionTitle: 'Start Backtracking at Index 0: Choose → Explore → Unchoose',
    reasoning: `At each index, we first CHOOSE the element (push to current), recurse, and then UNCHOOSE it (pop from current) to explore skipping it!`,
  });

  function dfs(idx, activeSet) {
    if (steps.length > 18) return;
    if (idx === nums.length) {
      const snap = `[${current.join(',')}]`;
      foundSubsets.push(snap);
      steps.push({
        array: [...nums],
        cellBadges: nums.map((_, i) => (activeSet.has(i) ? 'IN' : 'SKIP')),
        pointers: {},
        windowRange: null,
        eliminatedIndices: nums.map((_, i) => i).filter((i) => !activeSet.has(i)),
        highlightedIndices: [...activeSet],
        status: 'found',
        metricLabel: 'Base Case Reached (idx == N)',
        metricValue: `Save Subset: ${snap}`,
        secondaryLabel: 'All Subsets Found',
        secondaryValue: foundSubsets.join(' '),
        actionTitle: `Leaf Node Reached! Recorded Subset ${snap}`,
        reasoning: `Reached the end of the decision tree. Saved snapshot ${snap} and now backtracking up to the nearest fork!`,
      });
      return;
    }

    // Choose
    current.push(nums[idx]);
    activeSet.add(idx);
    steps.push({
      array: [...nums],
      cellBadges: nums.map((_, i) => (activeSet.has(i) ? 'IN' : '—')),
      pointers: { idx },
      windowRange: null,
      eliminatedIndices: [],
      highlightedIndices: [...activeSet],
      status: 'move-left',
      metricLabel: `CHOOSE nums[${idx}] = ${nums[idx]}`,
      metricValue: `current = [${current.join(', ')}]`,
      secondaryLabel: 'Subsets Recorded',
      secondaryValue: foundSubsets.join(' ') || 'None yet',
      actionTitle: `CHOOSE nums[${idx}] (${nums[idx]}) → Recurse dfs(${idx + 1})`,
      reasoning: `Pushed ${nums[idx]} onto current path. Now exploring all completions that include ${nums[idx]}!`,
    });

    dfs(idx + 1, activeSet);

    // Unchoose
    current.pop();
    activeSet.delete(idx);
    steps.push({
      array: [...nums],
      cellBadges: nums.map((_, i) => (activeSet.has(i) ? 'IN' : i === idx ? 'POP' : '—')),
      pointers: { idx },
      windowRange: null,
      eliminatedIndices: [idx],
      highlightedIndices: [...activeSet],
      status: 'move-right',
      metricLabel: `UNCHOOSE (Backtrack) nums[${idx}]`,
      metricValue: `current = [${current.join(', ')}]`,
      secondaryLabel: 'Subsets Recorded',
      secondaryValue: foundSubsets.join(' '),
      actionTitle: `BACKTRACK! Popped ${nums[idx]} → Now Explore SKIPPING nums[${idx}]`,
      reasoning: `Undid the choice of ${nums[idx]} so current path is clean again, and now recursing down the "Skip ${nums[idx]}" branch!`,
    });

    dfs(idx + 1, activeSet);
  }

  dfs(0, new Set());
  return steps;
}

function generateBfsSteps(inputArr) {
  const n = Math.max(5, Math.min(7, inputArr.length));
  const dist = Array(n).fill(-1);
  dist[0] = 0;
  const steps = [];

  // Visual 2D node layout for BFS live SVG Graph
  const layout = [
    { x: 75, y: 125 },
    { x: 185, y: 55 },
    { x: 185, y: 195 },
    { x: 310, y: 55 },
    { x: 310, y: 195 },
    { x: 435, y: 75 },
    { x: 480, y: 185 },
  ].slice(0, n);

  const graphEdges = [];
  for (let u = 0; u < n; u++) {
    if (u + 1 < n) graphEdges.push({ u, v: u + 1 });
    if (u + 2 < n) graphEdges.push({ u, v: u + 2 });
  }

  const makeBfsGraph = (activeNode, newNodes = []) => ({
    directed: false,
    weighted: false,
    nodes: layout.map((pos, id) => ({
      id,
      label: `${id}`,
      x: pos.x,
      y: pos.y,
      sub: dist[id] === -1 ? 'd=?' : `d=${dist[id]}`,
      tone:
        id === activeNode
          ? 'active'
          : newNodes.includes(id)
          ? 'warn'
          : dist[id] !== -1
          ? 'done'
          : 'default',
    })),
    edges: graphEdges.map((e) => ({
      ...e,
      active: (e.u === activeNode && newNodes.includes(e.v)) || (e.v === activeNode && newNodes.includes(e.u)),
    })),
  });

  steps.push({
    array: [...dist],
    cellBadges: dist.map((_, i) => `Node ${i}`),
    pointers: { Front: 0 },
    graphView: makeBfsGraph(0),
    windowRange: null,
    eliminatedIndices: [],
    highlightedIndices: [0],
    status: 'init',
    metricLabel: 'FIFO Queue',
    metricValue: '[ Node 0 ]',
    secondaryLabel: 'Current Wavefront Layer',
    secondaryValue: 'Distance = 0',
    actionTitle: 'Push Start Node 0 into Queue (dist[0] = 0)',
    reasoning: `Unvisited nodes have dist = -1. Watch the BFS wavefront expand outward layer by layer on the graph!`,
  });

  const q = [0];

  while (q.length > 0) {
    const u = q.shift();
    const neighbors = [u + 1, u + 2].filter((v) => v < n && dist[v] === -1);

    for (const v of neighbors) {
      dist[v] = dist[u] + 1;
      q.push(v);
    }

    steps.push({
      array: [...dist],
      cellBadges: dist.map((d, i) => (d === -1 ? `Node ${i}` : `d=${d}`)),
      pointers: { Pop: u },
      graphView: makeBfsGraph(u, neighbors),
      windowRange: null,
      eliminatedIndices: [],
      highlightedIndices: neighbors.length > 0 ? neighbors : [u],
      status: dist[n - 1] !== -1 ? 'found' : 'move-left',
      metricLabel: 'FIFO Queue',
      metricValue: q.length > 0 ? `[ ${q.map((x) => `Node ${x}`).join(', ')} ]` : 'Empty []',
      secondaryLabel: `Popped Node ${u} (d=${dist[u]})`,
      secondaryValue:
        neighbors.length > 0
          ? `Discovered: ${neighbors.map((v) => `Node ${v} (d=${dist[v]})`).join(', ')}`
          : 'All neighbors already visited',
      actionTitle:
        neighbors.length > 0
          ? `Pop Node ${u} → Push Unvisited Neighbor(s) [${neighbors.join(', ')}] at Distance ${dist[u] + 1}`
          : `Pop Node ${u} → All Neighbors Already Visited`,
      reasoning: `Because BFS processes nodes in strict FIFO order, the first time a node is reached is guaranteed to be its shortest path from Node 0!`,
    });
  }

  return steps;
}

function generateDsuSteps(inputArr) {
  const n = Math.max(5, Math.min(6, inputArr.length));
  const parent = Array.from({ length: n }, (_, i) => i);
  const steps = [];
  let comps = n;

  const layout = [
    { x: 95, y: 75 },
    { x: 235, y: 55 },
    { x: 375, y: 75 },
    { x: 475, y: 175 },
    { x: 280, y: 205 },
    { x: 115, y: 195 },
  ].slice(0, n);

  const acceptedEdges = [];

  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };

  const makeDsuGraph = (activePair = null, isCycle = false) => ({
    directed: false,
    weighted: false,
    nodes: layout.map((pos, id) => ({
      id,
      label: `${id}`,
      x: pos.x,
      y: pos.y,
      sub: `root=${find(id)}`,
      tone:
        activePair && activePair.includes(id)
          ? isCycle
            ? 'warn'
            : 'active'
          : find(id) === id
          ? 'done'
          : 'default',
    })),
    edges: [
      ...acceptedEdges.map(([u, v]) => ({
        u,
        v,
        active: activePair && activePair[0] === u && activePair[1] === v,
      })),
      ...(isCycle && activePair
        ? [{ u: activePair[0], v: activePair[1], danger: true, active: true }]
        : []),
    ],
  });

  steps.push({
    array: [...parent],
    cellBadges: parent.map((p) => `root=${p}`),
    pointers: {},
    graphView: makeDsuGraph(),
    windowRange: null,
    eliminatedIndices: [],
    highlightedIndices: [],
    status: 'init',
    metricLabel: 'Connected Components',
    metricValue: `${comps} separate groups`,
    secondaryLabel: 'Parent Array',
    secondaryValue: 'parent[i] == i (Everyone is their own leader)',
    actionTitle: 'Initialize Disjoint Set Union (N Separate Components)',
    reasoning: `Each node starts as its own Group Leader. Watch components merge live on the graph as edges arrive!`,
  });

  const edges = [
    [0, 1],
    [2, 3],
    [1, 3],
    [4, 5 % n],
    [0, 3],
  ];

  for (const [u, v] of edges) {
    if (u >= n || v >= n || u === v) continue;
    const ru = find(u);
    const rv = find(v);

    if (ru === rv) {
      steps.push({
        array: [...parent],
        cellBadges: parent.map((_, i) => `root=${find(i)}`),
        pointers: { u, v },
        graphView: makeDsuGraph([u, v], true),
        windowRange: null,
        eliminatedIndices: [],
        highlightedIndices: [u, v],
        status: 'found',
        metricLabel: `Edge (${u}, ${v})`,
        metricValue: `find(${u}) == find(${v}) == ${ru} (CYCLE!)`,
        secondaryLabel: 'Connected Components',
        secondaryValue: `${comps} (Unchanged)`,
        actionTitle: `unite(${u}, ${v}): Already in Same Group (Root ${ru}) → Cycle Detected!`,
        reasoning: `Both Node ${u} and Node ${v} already share Leader ${ru}, so adding edge (${u}, ${v}) forms a redundant cycle!`,
      });
    } else {
      parent[rv] = ru;
      comps--;
      acceptedEdges.push([u, v]);
      steps.push({
        array: [...parent],
        cellBadges: parent.map((_, i) => `root=${find(i)}`),
        pointers: { u, v },
        graphView: makeDsuGraph([u, v], false),
        windowRange: null,
        eliminatedIndices: [],
        highlightedIndices: [ru, rv],
        status: 'move-left',
        metricLabel: `Unite Edge (${u}, ${v})`,
        metricValue: `parent[${rv}] = ${ru}`,
        secondaryLabel: 'Connected Components',
        secondaryValue: `${comps} groups remaining`,
        actionTitle: `unite(${u}, ${v}): Merged Group ${rv} under Leader ${ru}!`,
        reasoning: `Connected component of ${v} (root ${rv}) attached under root ${ru} in O(1) time!`,
      });
    }
  }

  return steps;
}

function generateDpHouseRobberSteps(arr) {
  const n = arr.length;
  const dp = Array(n).fill(0);
  const steps = [];

  dp[0] = arr[0];
  steps.push({
    array: [...dp],
    cellBadges: arr.map((v) => `$${v}`),
    pointers: { i: 0 },
    windowRange: null,
    eliminatedIndices: [],
    highlightedIndices: [0],
    status: 'init',
    metricLabel: 'Base Case i = 0',
    metricValue: `dp[0] = ${dp[0]}`,
    secondaryLabel: 'House Values',
    secondaryValue: `[${arr.join(', ')}]`,
    actionTitle: `Base Case: dp[0] = ${arr[0]} (Best from House 0 alone)`,
    reasoning: `Badges above each box show the cash inside that house ($${arr.join(', $')}). The box values show our DP table dp[i]!`,
  });

  if (n > 1) {
    dp[1] = Math.max(arr[0], arr[1]);
    steps.push({
      array: [...dp],
      cellBadges: arr.map((v) => `$${v}`),
      pointers: { i: 1 },
      windowRange: null,
      eliminatedIndices: [],
      highlightedIndices: [1],
      status: 'move-left',
      metricLabel: 'Base Case i = 1',
      metricValue: `dp[1] = max(${arr[0]}, ${arr[1]}) = ${dp[1]}`,
      secondaryLabel: 'Decision',
      secondaryValue: dp[1] === arr[1] ? 'Rob House 1' : 'Keep House 0',
      actionTitle: `Base Case: dp[1] = max(${arr[0]}, ${arr[1]}) = ${dp[1]}`,
      reasoning: `For the first two adjacent houses, we simply pick whichever one has more cash.`,
    });
  }

  for (let i = 2; i < n; i++) {
    const skipVal = dp[i - 1];
    const robVal = arr[i] + dp[i - 2];
    dp[i] = Math.max(skipVal, robVal);

    steps.push({
      array: [...dp],
      cellBadges: arr.map((v) => `$${v}`),
      pointers: { 'i-2': i - 2, 'i-1': i - 1, i },
      windowRange: { start: 0, end: i, label: `Solved Prefix dp[0..${i}]` },
      eliminatedIndices: [],
      highlightedIndices: [i],
      status: i === n - 1 ? 'found' : 'move-left',
      metricLabel: `Transition at House ${i} ($${arr[i]})`,
      metricValue: `max(Skip=${skipVal}, Rob=${arr[i]}+${dp[i - 2]}=${robVal}) = ${dp[i]}`,
      secondaryLabel: 'Optimal Choice',
      secondaryValue: robVal >= skipVal ? `Rob House ${i} (+$${arr[i]})` : `Skip House ${i}`,
      actionTitle: `dp[${i}] = max(dp[${i - 1}] (${skipVal}), $${arr[i]} + dp[${i - 2}] (${robVal})) = ${dp[i]}`,
      reasoning: `Without recursion overhead, we looked up dp[${i - 1}] and dp[${i - 2}] in O(1) time from our DP table!`,
    });
  }

  return steps;
}

function generateXorSteps(arr) {
  const steps = [];
  let xorSum = 0;

  steps.push({
    array: [...arr],
    cellBadges: arr.map((v) => v.toString(2).padStart(4, '0')),
    pointers: { i: 0 },
    windowRange: null,
    eliminatedIndices: [],
    highlightedIndices: [],
    status: 'init',
    metricLabel: 'Running XOR Accumulator',
    metricValue: 'xorSum = 0 (0000₂)',
    secondaryLabel: 'XOR Identity',
    secondaryValue: 'x ^ x = 0  |  x ^ 0 = x',
    actionTitle: 'Initialize xorSum = 0 (Badges Show 4-Bit Binary)',
    reasoning: `Watch how every duplicate number cancels out its twin (even when separated!), leaving only the single unique value.`,
  });

  for (let i = 0; i < arr.length; i++) {
    const prev = xorSum;
    xorSum ^= arr[i];

    steps.push({
      array: [...arr],
      cellBadges: arr.map((v) => v.toString(2).padStart(4, '0')),
      pointers: { i },
      windowRange: null,
      eliminatedIndices: [],
      highlightedIndices: [i],
      status: i === arr.length - 1 ? 'found' : 'move-left',
      metricLabel: `Step ${i + 1}: ${prev} ^ ${arr[i]}`,
      metricValue: `xorSum = ${xorSum} (${xorSum.toString(2).padStart(4, '0')}₂)`,
      secondaryLabel: i === arr.length - 1 ? 'Final Unique Answer!' : 'Running Binary State',
      secondaryValue: i === arr.length - 1 ? `Unique Element = ${xorSum}` : `${xorSum.toString(2).padStart(4, '0')}₂`,
      actionTitle:
        i === arr.length - 1
          ? `All Pairs Canceled! Surviving Unique Number = ${xorSum}`
          : `XOR with arr[${i}] (${arr[i]}): ${prev} ^ ${arr[i]} = ${xorSum}`,
      reasoning: `Bitwise XOR toggled the binary switches for ${arr[i]} in 1 CPU cycle using O(1) memory!`,
    });
  }

  return steps;
}
