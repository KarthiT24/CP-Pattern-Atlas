// Beyond-DSA Technical Interview Tracks:
// Chapter 26: System Design Architecture
// Chapter 27: Core CS (OS, Networks, DBMS) & SQL Mastery
// Chapter 28: Modern AI Engineering (LLM/RAG) & DevOps (Docker/K8s/CI-CD)

export const SYSTEM_DESIGN_DATA = {
  buildingBlocks: [
    {
      name: 'Load Balancer (L4 / L7)',
      role: 'Distributes traffic across stateless app servers using Round-Robin, Least-Connections, or Consistent Hashing.',
      tip: 'Eliminates single points of failure and terminates TLS cleanly at the edge.',
    },
    {
      name: 'Caching Layer (Redis / CDN)',
      role: 'Serves hot reads from RAM in ~1–2ms instead of hitting disk databases (~30–80ms).',
      tip: 'Know Cache-Aside vs Write-Through, TTL expiration, and Thundering Herd protection (request coalescing).',
    },
    {
      name: 'Database Sharding & Replication',
      role: 'Read replicas scale read-heavy traffic; horizontal sharding splits writes across partitions by Shard Key.',
      tip: 'Use Consistent Hashing with virtual nodes so adding a shard only moves ~1/N of keys!',
    },
    {
      name: 'Async Message Queue (Kafka / SQS)',
      role: 'Decouples slow background work (video encoding, notifications, analytics) from synchronous user requests.',
      tip: 'Absorbs traffic spikes (backpressure) and guarantees at-least-once delivery with idempotent consumers.',
    },
  ],
  caseStudies: [
    {
      title: '1. URL Shortener (TinyURL / Bitly)',
      scale: '100M writes/month · 100:1 Read-Heavy · ~4,000 Read QPS',
      architecture: 'CDN/Redis Cache (80/20 rule) → Stateless API → Base62 Counter / Snowflake ID Generator → Key-Value Store (DynamoDB/Cassandra).',
      keyInsight: 'Base62 with 7 characters gives 62⁷ ≈ 3.5 Trillion unique short URLs—use 302 Redirect for click analytics or 301 for browser caching.',
    },
    {
      title: '2. Distributed Rate Limiter (Stripe / API Gateway)',
      scale: '1M req/sec · < 2ms latency overhead',
      architecture: 'API Gateway → Atomic Redis Lua Script implementing Token Bucket or Sliding Window Counter.',
      keyInsight: 'Plain GET-then-SET in Redis suffers race conditions under concurrency—wrap check+decrement in ONE atomic Lua script!',
    },
    {
      title: '3. Real-Time Chat (WhatsApp / Slack)',
      scale: '50M DAU · Persistent low-latency duplex connections',
      architecture: 'Stateful WebSocket Gateways + Redis Pub/Sub Routing + Cassandra/HBase (partitioned by channel_id, clustered by message_id).',
      keyInsight: 'Deliver offline messages via Push Notification Service + sequence IDs for guaranteed ordering & deduplication.',
    },
    {
      title: '4. News Feed / Video Streaming (Instagram / YouTube)',
      scale: 'Fan-out challenge: normal user (500 followers) vs celebrity (50M followers)',
      architecture: 'Hybrid Fan-out! Push (pre-compute feed in Redis) for normal users → Pull (merge at read time) for celebrities → Global CDN for media.',
      keyInsight: 'Hybrid Fan-out avoids the "Celebrity Write Storm" while keeping timeline reads under 50ms!',
    },
    {
      title: '5. Geo-Spatial Ride Dispatch (Uber / Lyft)',
      scale: '1M active drivers · Location updates every 4s (~250k writes/sec)',
      architecture: 'Driver GPS Ping → Location Ingest Service → In-Memory GeoHash / S2 Cell Index (Redis Geo) → Dispatch Matcher → Push Notification.',
      keyInsight: 'Querying raw lat/lon in SQL is O(N). Indexing drivers by hierarchical GeoHash / Google S2 cells makes finding nearby drivers within 3km an O(1) cell lookup!',
    },
    {
      title: '6. Global Video Streaming (Netflix / YouTube)',
      scale: '200M+ subscribers · Massive egress bandwidth (> 100 Tbps)',
      architecture: 'Upload API → S3 Raw Blob → Async Kafka Queue → DAG Transcoding Workers (HLS/DASH 480p–4K chunks) → ISP Edge CDN (Open Connect).',
      keyInsight: 'Adaptive Bitrate Streaming (HLS/DASH) slices video into 4-second chunks at multiple resolutions so the player switches smoothly without buffering when Wi-Fi drops!',
    },
    {
      title: '7. Search Typeahead / Autocomplete (Google)',
      scale: '100k QPS · Must respond within < 50ms per keystroke',
      architecture: 'Client Debounce (150ms) → Edge CDN Cache → Sharded Trie Servers (each node caches Top-5 queries) ← Offline Spark/MapReduce Aggregator.',
      keyInsight: 'Never update the Trie synchronously on every search! Aggregate query frequencies asynchronously in batch/stream pipelines and push fresh Top-K Trie snapshots.',
    },
    {
      title: '8. Idempotent Payment Engine (Stripe / PayPal)',
      scale: 'Strict ACID financial consistency · Zero double-charges allowed',
      architecture: 'Checkout API (Idempotency-Key header) → Payment Service → ACID SQL Double-Entry Ledger + Transactional Outbox → Async PSP Worker.',
      keyInsight: 'Network retries happen constantly! Enforcing a UNIQUE `idempotency_key` constraint inside the same DB transaction guarantees a retried charge executes at most once.',
    },
  ],
  tradeoffs: [
    {
      pair: 'CAP Theorem (CP vs AP)',
      summary: 'During a Network Partition (P), pick Consistency (CP — banking ledger rejects stale reads) or Availability (AP — shopping cart stays up and resolves conflicts later).',
    },
    {
      pair: 'SQL (ACID) vs NoSQL (Horizontal Scale)',
      summary: 'SQL shines for complex joins & strict financial ACID transactions; NoSQL excels at massive write throughput, flexible schemas, and simple key/partition access.',
    },
    {
      pair: 'Push (WebSocket/SSE) vs Polling',
      summary: 'Short polling wastes bandwidth; WebSockets give true bidirectional real-time frames; SSE is ideal for unidirectional LLM token streaming!',
    },
  ],
  check: {
    question: 'Why does Instagram/X use a HYBRID Fan-Out architecture instead of pure Push (Fan-Out-On-Write) for every user?',
    options: [
      { id: 'a', text: 'Because when a celebrity with 50M followers posts, pure Push triggers 50M immediate cache writes (hot-key write storm)—Pulling celebrity posts at read time prevents backlog!', correct: true },
      { id: 'b', text: 'Because Redis cannot store more than 1,000 user feeds.', correct: false },
    ],
    explanation: 'Hybrid Fan-Out combines O(1) precomputed feeds for 99% of users with on-demand read merging for high-follower accounts.',
  },
};

export const CORE_CS_SQL_DATA = {
  corePillars: [
    {
      domain: 'Operating Systems',
      topics: [
        'Process (isolated RAM) vs Thread (shared Heap, separate Stack) & Context Switching cost.',
        'Deadlock 4 Coffman Conditions (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait)—break any ONE (e.g., lock ordering) to prevent deadlock!',
        'Virtual Memory, Page Tables & TLB cache hits (why contiguous arrays beat pointer-heavy linked lists!).',
      ],
    },
    {
      domain: 'Computer Networks',
      topics: [
        'TCP (reliable, 3-way handshake SYN → SYN-ACK → ACK, congestion control) vs UDP (fast, connectionless—gaming/VoIP/QUIC).',
        'Full "What happens when you type a URL": DNS lookup → TCP + TLS handshake → HTTP/2 or HTTP/3 request → CDN/LB → Browser DOM render.',
        'HTTP Status Codes: 2xx OK, 301/302 Redirect, 401 Unauthorized vs 403 Forbidden, 429 Rate Limited, 502/503/504 Gateway/Overload.',
      ],
    },
    {
      domain: 'DBMS & Indexing',
      topics: [
        'B+ Tree Indexes turn O(N) full table scans into O(log N) range/point seeks—watch leftmost-prefix rule on composite indexes `(a, b)`!',
        'ACID Transactions (Atomicity, Consistency, Isolation, Durability) & Isolation Levels (Read Committed vs Repeatable Read vs Serializable).',
        'Write-Ahead Logging (WAL) ensures crash recovery before dirty pages flush to disk.',
      ],
    },
  ],
  isolationLevels: [
    {
      level: 'Read Uncommitted',
      dirtyRead: 'Possible',
      nonRepeatable: 'Possible',
      phantom: 'Possible',
      note: 'Fastest, zero read locks — almost never used in production finance/apps.',
    },
    {
      level: 'Read Committed',
      dirtyRead: 'Prevented',
      nonRepeatable: 'Possible',
      phantom: 'Possible',
      note: 'Default in PostgreSQL & Oracle. Reads only committed MVCC snapshots per statement.',
    },
    {
      level: 'Repeatable Read',
      dirtyRead: 'Prevented',
      nonRepeatable: 'Prevented',
      phantom: 'Prevented (MVCC PG)',
      note: 'Default in MySQL InnoDB. Holds transaction-wide MVCC snapshot for consistent reads.',
    },
    {
      level: 'Serializable',
      dirtyRead: 'Prevented',
      nonRepeatable: 'Prevented',
      phantom: 'Prevented',
      note: 'Strictest ACID isolation (SSI / 2PL). Prevents Write Skew at the cost of retry overhead.',
    },
  ],
  sqlPatterns: [
    {
      category: 'Window',
      title: '1. N-th Highest Salary (DENSE_RANK Window Function)',
      why: 'Handles ties cleanly without breaking like naive `LIMIT 1 OFFSET 1`.',
      sql: `WITH ranked AS (
    SELECT emp_name, salary,
           DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
    FROM employees
)
SELECT emp_name, salary
FROM ranked
WHERE rnk = 2;`,
    },
    {
      category: 'Window',
      title: '2. Top-3 Earners Per Department (PARTITION BY)',
      why: 'Classic Google/Meta SQL round—partitions rankings independently inside each group.',
      sql: `WITH dept_ranks AS (
    SELECT dept_id, emp_name, salary,
           DENSE_RANK() OVER (
               PARTITION BY dept_id ORDER BY salary DESC
           ) AS rnk
    FROM employees
)
SELECT dept_id, emp_name, salary
FROM dept_ranks
WHERE rnk <= 3;`,
    },
    {
      category: 'Time-Series',
      title: '3. Rolling 7-Day Revenue Moving Average',
      why: 'Uses window frames (`ROWS BETWEEN 6 PRECEDING AND CURRENT ROW`) in a single scan.',
      sql: `SELECT sale_date,
       SUM(revenue) AS daily_rev,
       AVG(SUM(revenue)) OVER (
           ORDER BY sale_date
           ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
       ) AS rolling_7d_avg
FROM orders
GROUP BY sale_date
ORDER BY sale_date;`,
    },
    {
      category: 'Joins & CTE',
      title: '4. Find Customers With Zero Orders (Anti-Join)',
      why: 'LEFT JOIN + `WHERE right.id IS NULL` (or `NOT EXISTS`) avoids NULL traps of `NOT IN`.',
      sql: `SELECT c.id, c.name
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
WHERE o.id IS NULL;`,
    },
    {
      category: 'Time-Series',
      title: '5. Month-over-Month Revenue Growth % (LAG)',
      why: '`LAG()` reads the previous period row cleanly without an expensive self-join; `NULLIF` guards against divide-by-zero.',
      sql: `WITH monthly AS (
    SELECT DATE_TRUNC('month', sale_date) AS mth,
           SUM(revenue) AS rev
    FROM orders
    GROUP BY 1
)
SELECT mth, rev,
       ROUND(100.0 * (rev - LAG(rev) OVER (ORDER BY mth))
             / NULLIF(LAG(rev) OVER (ORDER BY mth), 0), 2) AS mom_pct
FROM monthly;`,
    },
    {
      category: 'Time-Series',
      title: '6. Consecutive Active Days / Gaps & Islands',
      why: 'Subtracting `ROW_NUMBER()` from each unique login date creates a constant group key (`grp`) for every unbroken streak!',
      sql: `WITH uniq AS (
    SELECT DISTINCT user_id, login_date FROM logins
),
streaks AS (
    SELECT user_id, login_date,
           login_date - INTERVAL '1 day' * ROW_NUMBER() OVER (
               PARTITION BY user_id ORDER BY login_date
           ) AS grp
    FROM uniq
)
SELECT user_id, MIN(login_date) AS start_dt, COUNT(*) AS streak_days
FROM streaks
GROUP BY user_id, grp
HAVING COUNT(*) >= 3;`,
    },
    {
      category: 'Window',
      title: '7. Compute Exact Median Without Built-in MEDIAN()',
      why: 'Pairs `ROW_NUMBER()` with `COUNT(*) OVER ()` to select the middle 1 (odd) or 2 (even) rows and average them.',
      sql: `WITH ordered AS (
    SELECT salary,
           ROW_NUMBER() OVER (ORDER BY salary) AS rn,
           COUNT(*) OVER () AS cnt
    FROM employees
)
SELECT AVG(salary) AS median_salary
FROM ordered
WHERE rn IN (FLOOR((cnt + 1) / 2.0), CEIL((cnt + 1) / 2.0));`,
    },
    {
      category: 'Joins & CTE',
      title: '8. Org-Chart Reporting Hierarchy (Recursive CTE)',
      why: 'Traverses arbitrary tree depth in SQL — essential for categories, folders, or management chains.',
      sql: `WITH RECURSIVE org AS (
    SELECT id, emp_name, manager_id, 1 AS depth
    FROM employees
    WHERE manager_id IS NULL
    UNION ALL
    SELECT e.id, e.emp_name, e.manager_id, o.depth + 1
    FROM employees e
    JOIN org o ON e.manager_id = o.id
)
SELECT * FROM org ORDER BY depth, emp_name;`,
    },
    {
      category: 'Joins & CTE',
      title: '9. Employees Earning More Than Their Manager (Self-Join)',
      why: 'Classic Amazon/Meta warm-up testing table aliasing on a single table.',
      sql: `SELECT e.emp_name AS employee, e.salary, m.emp_name AS manager
FROM employees e
JOIN employees m ON e.manager_id = m.id
WHERE e.salary > m.salary;`,
    },
    {
      category: 'Analytics',
      title: '10. Product Funnel Conversion Rate (Conditional Aggregation)',
      why: 'Computes multi-step funnel drop-offs in ONE single pass over the events table using `COUNT(DISTINCT CASE WHEN ...)`.',
      sql: `SELECT
    COUNT(DISTINCT CASE WHEN event = 'view' THEN user_id END) AS viewers,
    COUNT(DISTINCT CASE WHEN event = 'cart' THEN user_id END) AS added_cart,
    COUNT(DISTINCT CASE WHEN event = 'buy'  THEN user_id END) AS buyers,
    ROUND(100.0 * COUNT(DISTINCT CASE WHEN event = 'buy' THEN user_id END)
          / NULLIF(COUNT(DISTINCT CASE WHEN event = 'view' THEN user_id END), 0), 2) AS conv_pct
FROM user_events;`,
    },
    {
      category: 'Window',
      title: '11. Deduplicate Rows Keeping Latest Update (ROW_NUMBER)',
      why: 'When upstream Kafka pipelines emit duplicates, `ROW_NUMBER() = 1` keeps only the newest event per key.',
      sql: `WITH dedup AS (
    SELECT *,
           ROW_NUMBER() OVER (
               PARTITION BY user_id, email
               ORDER BY updated_at DESC
           ) AS rn
    FROM user_profiles
)
SELECT id, user_id, email, updated_at
FROM dedup
WHERE rn = 1;`,
    },
    {
      category: 'Analytics',
      title: '12. First-Touch Marketing Attribution (FIRST_VALUE)',
      why: 'Credits the very first campaign channel that brought a converting user without subqueries.',
      sql: `SELECT DISTINCT user_id,
       FIRST_VALUE(channel) OVER (
           PARTITION BY user_id ORDER BY event_ts ASC
       ) AS first_touch_channel
FROM marketing_touches;`,
    },
  ],
  check: {
    question: 'You have a composite B+ Tree index on `(user_id, created_at)`. Which query CANNOT efficiently use this index via the leftmost-prefix rule?',
    options: [
      { id: 'a', text: '`WHERE created_at >= "2026-01-01"` (filtering ONLY by the second column without `user_id` forces a full scan!).', correct: true },
      { id: 'b', text: '`WHERE user_id = 42 AND created_at >= "2026-01-01"`.', correct: false },
    ],
    explanation: 'Think of a phone book sorted by (LastName, FirstName): searching by LastName works in O(log N), but searching ONLY by FirstName requires scanning the whole book!',
  },
};

export const AI_DEVOPS_DATA = {
  aiConcepts: [
    {
      title: 'RAG (Retrieval-Augmented Generation)',
      detail: 'Embeds private docs into dense vectors, retrieves Top-K chunks via Cosine Similarity / HNSW vector index, and injects them into the LLM context window to ground answers and slash hallucinations.',
      interviewTip: 'Improve RAG recall with Hybrid Search (BM25 keyword + dense vector) + Cross-Encoder Reranking + smart semantic chunking!',
    },
    {
      title: 'Transformers, Context Window & KV-Cache',
      detail: 'Self-attention compares tokens across the context window (`O(L²)` prefill cost). During autoregressive decoding, the KV-Cache stores prior Key/Value projections so generating each new token is O(L) instead of O(L²)!',
      interviewTip: 'Stream responses to users with Server-Sent Events (SSE) to minimize Time-To-First-Token (TTFT).',
    },
    {
      title: 'LLM Evals, Guardrails & Structured Output',
      detail: 'Production AI systems run deterministic JSON schema validation, golden-dataset eval suites (faithfulness, groundedness, latency p95), and prompt-injection guardrails before deploying prompt changes.',
      interviewTip: 'Never ship prompt tweaks on "vibes"—measure precision/recall on an automated eval set!',
    },
  ],
  devopsConcepts: [
    {
      title: 'Docker Containers & Multi-Stage Builds',
      detail: 'Containers share the host Linux kernel via namespaces & cgroups (milliseconds startup vs full VM gigabytes). Multi-stage Dockerfiles compile in a builder stage and ship only a tiny distroless/alpine runtime binary.',
      interviewTip: 'Order Dockerfile layers from least-frequently changed (`package.json` install) to most-frequently changed (`COPY src/`) to maximize layer cache hits!',
    },
    {
      title: 'Kubernetes (Pods, Deployments & Zero-Downtime Rollouts)',
      detail: 'Deployments manage ReplicaSets of Pods using Rolling Updates: spin up new Pod → wait for Readiness Probe HTTP 200 → shift Service traffic → drain old Pod gracefully (`SIGTERM`).',
      interviewTip: 'Know Liveness Probe (restarts deadlocked container) vs Readiness Probe (removes unready pod from Load Balancer traffic)!',
    },
    {
      title: 'CI/CD, SRE SLIs / SLOs & Observability',
      detail: 'Automated CI runs lint, unit tests & container security scans on every PR. SRE tracks the 3 Pillars of Observability (Logs, Metrics, Distributed Traces) against Error Budgets (e.g., 99.9% SLO = 43.8 min/month allowed downtime).',
      interviewTip: 'Canary releases route 5% of live traffic to v2 first and auto-rollback if p99 latency or 5xx rate spikes!',
    },
  ],
  check: {
    question: 'In Kubernetes, what is the critical difference between a `Readiness Probe` and a `Liveness Probe`?',
    options: [
      { id: 'a', text: '`Readiness` pauses incoming Service traffic until the pod is ready to serve requests; `Liveness` kills and restarts a deadlocked container!', correct: true },
      { id: 'b', text: 'Both probes delete the Kubernetes cluster on failure.', correct: false },
    ],
    explanation: 'Using Readiness Probes properly prevents 502 errors during rolling deployments while the app warms caches or connects to databases.',
  },
};
