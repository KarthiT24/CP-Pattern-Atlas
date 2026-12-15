// Chapter 31: Behavioral Interviews, Engineering Leadership Principles & Local STAR Story Bank

export const STAR_STORAGE_KEY = 'cp_atlas_star_stories';

export const STAR_CATEGORIES = [
  'Ownership',
  'Conflict',
  'Failure / Outage',
  'Ambiguity',
  'System Scaling',
  'Mentorship',
];

export const COMPANY_CULTURE_RUBRICS = [
  {
    company: 'Amazon (Leadership Principles)',
    headline: 'Obsess over customers, own failures end-to-end, dive deep with data & back claims with metrics.',
    pillars: [
      'Customer Obsession & Ownership — never say "that’s not my job"; proactively fix broken cross-team UX.',
      'Dive Deep & Bias for Action — quantify root causes with logs/metrics, make reversible two-way-door decisions fast.',
      'Have Backbone; Disagree & Commit — challenge assumptions respectfully with data, then commit 100% once decided.',
      'Deliver Results & Invent and Simplify — show measurable outcomes under tight constraints.',
    ],
  },
  {
    company: 'Google (Googleyness & Leadership)',
    headline: 'Thriving in ambiguity, psychological safety, collaborative humbleness & principled technical leadership.',
    pillars: [
      'Navigating Ambiguity — how you turned a vague 1-sentence goal into crisp milestones & design docs.',
      'Collaborative Conflict Resolution — seeking the best idea rather than winning an ego battle.',
      'Emergent Leadership — elevating teammates through design reviews, docs, and blameless postmortems.',
    ],
  },
  {
    company: 'Meta (Impact & Move Fast)',
    headline: 'High-leverage engineering impact, ruthless prioritization, pragmatic trade-offs & direct feedback.',
    pillars: [
      'Focus on Long-Term Impact — picking the 20% engineering bet that moves top-line reliability or growth.',
      'Constructive Feedback — giving & receiving candid code/design critique without defensiveness.',
      'Pragmatic Execution — shipping incrementally with guardrails/feature flags instead of over-engineering.',
    ],
  },
  {
    company: 'Microsoft / Apple / Stripe',
    headline: 'Growth mindset, obsessive engineering craft, API simplicity & customer trust.',
    pillars: [
      'Growth Mindset — turning a missed deadline or bug into a systemic automated check.',
      'Craft & Empathy — obsessing over latency p99, clear error messages, and backwards compatibility.',
    ],
  },
];

export const WEAK_VS_STRONG_EXAMPLES = [
  {
    topic: 'Handling Technical Conflict',
    weak: '"My teammate wanted MongoDB and I wanted Postgres. We argued for a week, and eventually our manager told us to use Postgres."',
    strong: '"Situation: Two services needed shared billing writes. Action: Instead of debating opinions, I wrote a 1-page RFC benchmarking ACID consistency & query patterns for both DBs, invited my teammate to co-author failure modes, and proposed a phased migration. Result: Both teams aligned in 48 hours and shipped zero-downtime billing with 99.99% reconciliation accuracy."',
    signal: 'Data-driven RFC + empathy + alignment without escalating to management!',
  },
  {
    topic: 'Biggest Production Failure',
    weak: '"Once I pushed a bad config and the server went down. We reverted it quickly and I promised to be more careful next time."',
    strong: '"Situation: My schema migration locked a hot orders table for 6 minutes during peak traffic. Action: I immediately rolled back within 90s, communicated status updates every 5m, led a blameless postmortem, and implemented an automated CI lint check blocking non-concurrent index locks. Result: Zero migration-related outages across the next 140+ releases."',
    signal: '"Being more careful" is NOT a fix — senior engineers build systemic guardrails!',
  },
  {
    topic: 'Delivering Under Ambiguity',
    weak: '"The product requirements weren’t clear so I waited until the PM finalized the Figma designs before starting."',
    strong: '"Situation: Leadership asked for a fraud dashboard in 4 weeks with no spec. Action: I interviewed 4 ops analysts to identify their top 3 daily bottlenecks, built a clickable API + UI prototype in week 1 to validate scope, and cut 5 nice-to-have filters. Result: Launched 3 days early and cut manual fraud triage time by 42%."',
    signal: 'Proactive customer discovery + rapid prototype + ruthless scope management!',
  },
];

export const DEFAULT_STAR_STORIES = [
  {
    id: 'story-sample-scale',
    title: 'Cut Checkout API p99 Latency by 78% Under Peak Load',
    category: 'System Scaling',
    situation: 'During seasonal flash sales, our checkout service spiked from 200ms to 1.9s p99, causing 4% cart abandonment.',
    task: 'I owned diagnosing the bottleneck and stabilizing latency below 350ms before the next release window in 2 weeks.',
    action: 'I added OpenTelemetry spans, spotted an N+1 query fetching tax rules per item, introduced a Redis cache-aside layer with 5m TTL + batch SQL reads, and load-tested at 3× peak QPS.',
    result: 'Dropped p99 latency from 1.9s to 210ms (-78%), cut DB CPU from 92% to 28%, and recovered an estimated $180k/month in completed checkouts.',
  },
  {
    id: 'story-sample-failure',
    title: 'Recovered From a Cache-Stampede Outage & Added Coalescing',
    category: 'Failure / Outage',
    situation: 'A hot homepage Redis key expired simultaneously across 40 app pods, flooding Postgres with 12k duplicate reads.',
    task: 'Restore availability immediately and prevent thundering-herd regressions permanently.',
    action: 'I served stale fallback data via feature flag to restore 200 OK in 4 minutes, then implemented single-flight request coalescing + jittered TTLs in the shared cache library.',
    result: 'Eliminated cache-stampede incidents across 12 downstream services and improved monthly availability from 99.82% to 99.97%.',
  },
];

export const BEHAVIORAL_CHECK = {
  question: 'In a Behavioral interview round, what is the #1 mistake candidates make during the "Action" part of a STAR story?',
  options: [
    {
      id: 'a',
      text: 'Saying "we did X, we built Y" without clarifying their own specific technical decisions, trade-offs, and measurable Result!',
      correct: true,
    },
    {
      id: 'b',
      text: 'Keeping the answer concise (~2 minutes) and quantifying the Result with concrete metrics.',
      correct: false,
    },
  ],
  explanation: 'Interviewers hire YOU, not your whole team. Spend ~60% of your 2-minute story on "I diagnosed / I designed / I negotiated" and end with a concrete metric.',
};

export function loadStarStories() {
  try {
    const raw = localStorage.getItem(STAR_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
    return DEFAULT_STAR_STORIES;
  } catch {
    return DEFAULT_STAR_STORIES;
  }
}

export function saveStarStories(stories) {
  try {
    localStorage.setItem(STAR_STORAGE_KEY, JSON.stringify(stories));
  } catch {
    // ignore storage errors
  }
}
