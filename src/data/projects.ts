export interface ProjectLink {
  label: "GitHub Repository" | "Live Demo" | "Research Paper" | "Documentation";
  url: string;
}

export interface ProjectLayoutConfig {
  rotate: number;
  offsetY: number;
  tabAlign: "left" | "center" | "right";
  entranceOffset: { x: number; y: number };
  annotation?: string;
}

export interface ProjectData {
  id: string;
  index: string;
  title: string;
  tagline: string;
  shortDesc: string;
  category: string;
  status?: string;
  timeline?: string;
  color: string; // Preserved portfolio palette colors
  tags: string[];
  layout: ProjectLayoutConfig;
  overview: {
    what: string;
    why: string;
    audience: string;
  };
  problemStatement: string;
  approachAndSolution: string[];
  technicalImplementation: {
    workflow: string[];
    languages: string[];
    frameworks: string[];
    apisAndDatabases: string[];
    aiModels?: string[];
    myContributions: string[];
  };
  keyFeatures: { title: string; detail: string }[];
  challengesAndLearnings: string[];
  links: ProjectLink[];
}

export const PROJECTS: ProjectData[] = [
  {
    id: "peerup",
    index: "01",
    title: "PeerUp",
    tagline: "AI-ready peer matching and real-time accountability platform — Top 40 Startup Finalist at IIT Madras E-Summit.",
    shortDesc: "Peer-learning & accountability platform with skill-alias matching and P2P audio.",
    category: "Startup / Product",
    status: "Top 40 Finalist · IIT Madras E-Summit",
    timeline: "Dec 2025 – Present",
    color: "#D1E8E2", // Pastel Sage
    tags: ["Next.js 15", "Firebase", "WebRTC", "Zod"],
    layout: {
      rotate: -2.4,
      offsetY: 6,
      tabAlign: "left",
      entranceOffset: { x: -16, y: 26 },
      annotation: "Top 40 @ IIT-M",
    },
    overview: {
      what: "PeerUp is an AI-ready peer-learning and accountability platform that pairs learners by complementary goals and skills, backed by real-time chat and peer-to-peer audio rooms.",
      why: "Self-learners and builders often drop off when studying alone; finding an accountability partner with aligned schedules, roles, and skill levels manually is slow and noisy.",
      audience: "Students, developers, and independent builders looking for structured peer accountability and live study/build sessions.",
    },
    problemStatement:
      "Generic community forums overwhelm users with unranked introductions. Matching learners accurately requires normalizing inconsistent skill names (e.g., 'Next' vs 'Next.js 15') and protecting LLM goal-breakdown endpoints from abuse while keeping collaboration real-time.",
    approachAndSolution: [
      "Built a peer matching engine computing Jaccard Similarity over normalized skill aliases combined with dynamic role-based weighting.",
      "Implemented real-time chat synchronization over Firebase Firestore onSnapshot (HTTP/2 SSE) so match updates and messages appear instantaneously.",
      "Integrated peer-to-peer WebRTC audio calling via STUN signaling for low-latency study/accountability calls without heavy media servers.",
      "Protected LLM goal-breakdown API routes using Zod validation and an in-memory token-bucket rate limiter.",
    ],
    technicalImplementation: {
      workflow: [
        "1. User onboarding captures goals, learning role, and skills validated with Zod.",
        "2. Skill normalizer maps aliases to canonical tokens before Jaccard Similarity + role weighting.",
        "3. Matched peers enter a live workspace synced via Firestore onSnapshot (HTTP/2 SSE).",
        "4. P2P WebRTC audio sessions negotiate ICE candidates via STUN signaling.",
        "5. Token-bucket rate limiter throttles burst calls to LLM goal-breakdown endpoints.",
      ],
      languages: ["TypeScript", "JavaScript"],
      frameworks: ["Next.js 15", "React 18", "Zod"],
      apisAndDatabases: ["Firebase Firestore (onSnapshot HTTP/2 SSE)", "WebRTC + STUN Signaling"],
      aiModels: [
        "Jaccard Similarity over Normalized Skill Aliases with Dynamic Role-Based Weighting",
        "LLM Goal-Breakdown Endpoint with Token-Bucket Rate Limiting",
      ],
      myContributions: [
        "Architected the end-to-end matching engine, skill alias normalization, and role-weighted scoring.",
        "Engineered real-time Firestore chat sync, P2P WebRTC audio signaling, and in-memory token-bucket rate limiting.",
        "Pitched PeerUp at IIT Madras E-Summit Grand Finale, placing Top 40 among national startup competitors.",
      ],
    },
    keyFeatures: [
      {
        title: "Alias-Normalized Jaccard Matching",
        detail: "Normalizes skill variants and applies role-based weights so mentors, peers, and study partners pair accurately.",
      },
      {
        title: "Firestore onSnapshot Sync",
        detail: "Real-time chat and accountability check-in updates streamed over HTTP/2 SSE.",
      },
      {
        title: "P2P WebRTC Audio",
        detail: "Browser-native peer-to-peer audio calls coordinated through STUN signaling.",
      },
      {
        title: "Token-Bucket Rate Limiter",
        detail: "In-memory API protection preventing burst abuse on LLM goal-breakdown endpoints.",
      },
    ],
    challengesAndLearnings: [
      "Handling skill-tag fragmentation ('JS' vs 'JavaScript', 'Next' vs 'Next.js'): solved via a canonical alias dictionary prior to set intersection.",
      "Managing WebRTC signaling race conditions and Firestore listener cleanup across Next.js route transitions.",
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/pratibha1304/PeerUp" },
    ],
  },
  {
    id: "debugdiary",
    index: "02",
    title: "DebugDiary 2.0",
    tagline: "AI-powered incident knowledge platform with <3ms hybrid search and secret-safe LLM postmortems.",
    shortDesc: "Hybrid search & Knowledge Graph turning GitHub bug fixes into searchable team memory.",
    category: "AI Search & Graph",
    status: "Completed",
    timeline: "Aug 2026 – Nov 2026",
    color: "#DBC1E8", // Pastel Lavender
    tags: ["Next.js 15", "TypeScript", "BM25 + RRF", "D3.js"],
    layout: {
      rotate: 1.6,
      offsetY: -8,
      tabAlign: "left",
      entranceOffset: { x: -8, y: 32 },
      annotation: "<3ms RRF search",
    },
    overview: {
      what: "DebugDiary 2.0 is a multi-tenant engineering incident knowledge platform that automatically ingests bug-fix commits from GitHub, extracts structured postmortems using LLMs, and maps recurring debugging patterns in an interactive Knowledge Graph.",
      why: "Developers repeatedly lose hours debugging runtime errors that someone on the team already fixed months earlier—because the fix lives buried inside an old commit diff or closed PR.",
      audience: "Software engineering teams managing multiple repositories who want fast, conceptual recall of past root causes without exposing secrets to external AI APIs.",
    },
    problemStatement:
      "Traditional keyword search fails when an engineer searches by error symptom (e.g., 'login redirect loop after timeout') while the original fix used different terminology ('attach refreshed token to retry interceptor'). Meanwhile, piping raw code diffs straight to an LLM risks leaking API keys, JWTs, and private keys.",
    approachAndSolution: [
      "Split ingestion into a deterministic Relevance Engine (filtering commits for bug-fix intent and ignoring non-code assets) followed by a Security Gate regex pipeline that redacts secrets before any LLM sees the diff.",
      "Enforced strict Zod schema validation (ExtractedIncidentSchema) on LLM JSON responses to guarantee structured Title, Category, Symptom, Root Cause, Resolution, and Tags.",
      "Implemented an in-memory RAM embedding cache (incidentEmbeddingCache) keyed by updatedAt timestamps, paired with Hybrid Search combining BM25-style lexical scoring and 384-d cosine similarity via Reciprocal Rank Fusion (k = 60).",
      "Built a Human-in-the-Loop Review Queue allowing engineers to verify, edit, or merge PRs directly on GitHub before incidents enter the Knowledge Graph mesh.",
    ],
    technicalImplementation: {
      workflow: [
        "1. GitHub Push / PR Event verified via X-Hub-Signature-256 HMAC SHA-256.",
        "2. Relevance Engine filters commits for bug-fix keywords and source file types.",
        "3. Security Gate strips GitHub tokens, Stripe keys, AWS keys, JWTs, and RSA keys → [REDACTED_SECRET].",
        "4. AI Service extracts structured JSON postmortem validated by Zod ExtractedIncidentSchema.",
        "5. Incident saved to PostgreSQL via Prisma with status 'pending_review' and workspaceId isolation.",
        "6. Engineer verifies in Review Queue (optionally merging PR via GitHub REST API).",
        "7. Embedding & Similarity services index 384-d L2 unit vectors into RAM and compute graph edges.",
        "8. Knowledge Graph renders 6 spatial category islands and Hybrid Search serves queries in <3ms.",
      ],
      languages: ["TypeScript", "SQL"],
      frameworks: ["Next.js 15", "Node.js", "Express", "Prisma", "Zod", "D3.js", "date-fns"],
      apisAndDatabases: ["PostgreSQL", "GitHub REST API & Webhooks (HMAC SHA-256)", "JWT Authentication"],
      aiModels: [
        "384-d L2-Normalized Dense Embeddings (with offline deterministic polynomial bit-shift localFeatureVector fallback)",
        "BM25-style Weighted Lexical Scoring + Reciprocal Rank Fusion (k = 60)",
        "LLM Structured JSON Extraction (ExtractedIncidentSchema)",
      ],
      myContributions: [
        "Owned the AI, Security, and Information Retrieval core across 7 files: embedding.service.ts, similarity.service.ts, search.service.ts, security.service.ts, ai.service.ts, search.routes.ts, and search.tsx.",
        "Designed the 384-d vector normalization + dot-product cosine similarity engine and timestamp-validated RAM cache achieving <3ms query latency across 1,000+ incidents.",
        "Built the regex secret-redaction pipeline and Zod-guarded AI extraction flow (collaborating with Ketan on multi-tenant ingestion/Prisma and Manika on the Knowledge Graph UI).",
      ],
    },
    keyFeatures: [
      {
        title: "Hybrid Search (BM25 + RRF)",
        detail: "Fuses exact lexical phrase/token matches with 384-d cosine similarity using Reciprocal Rank Fusion (k = 60).",
      },
      {
        title: "Secret-Safe AI Gate",
        detail: "Automatically redacts GitHub, Stripe, AWS, JWT, and RSA private key patterns before diffs leave the server.",
      },
      {
        title: "<3ms RAM Vector Cache",
        detail: "In-memory Map caches 384-d vectors with updatedAt freshness checks to eliminate redundant embedding API calls.",
      },
      {
        title: "Knowledge Graph Mesh",
        detail: "Composite pairwise similarity across category & tag overlap with sparse edge pruning (top 2 neighbors guaranteed).",
      },
    ],
    challengesAndLearnings: [
      "Preventing isolated floating nodes vs. dense tangled graphs: solved by connecting every verified incident to at least its top 2 closest neighbors while pruning excess edges.",
      "Zero-network local & test reliability: built a deterministic 384-d polynomial bit-shift localFeatureVector fallback so unit tests and offline environments run identically.",
      "Cache invalidation correctness: guarding RAM vector hits with cached.updatedAt >= incident.updatedAt prevents stale embeddings after incident edits.",
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/pratibha1304/DebugDiary" },
    ],
  },
  {
    id: "hindi-rag",
    index: "03",
    title: "Voice Hindi RAG",
    tagline: "Out-of-core 55GB Hindi retrieval API achieving <15ms query latency on 512MB RAM serverless runtimes.",
    shortDesc: "Streaming 55GB MSMARCO-XI via PyArrow with Devnagari chunking & 3-gram cache.",
    category: "Voice AI & RAG",
    status: "Completed",
    timeline: "Aug 2026",
    color: "#E8C1C5", // Pastel Rose
    tags: ["FastAPI", "Python", "PyArrow", "Parquet"],
    layout: {
      rotate: -1.4,
      offsetY: 8,
      tabAlign: "center",
      entranceOffset: { x: 0, y: 34 },
      annotation: "<15ms · 512MB RAM",
    },
    overview: {
      what: "A voice-driven Hindi retrieval API built in FastAPI that streams and searches the 55GB ai4bharat/MSMARCO-XI dataset without exceeding tight 512MB RAM serverless limits.",
      why: "Standard in-memory vector pipelines crash with memory reallocation exceptions when loading multi-gigabyte multilingual corpora on constrained serverless instances.",
      audience: "Hindi-first voice applications and low-resource serverless deployments needing sub-15ms retrieval and resilient LLM fallbacks.",
    },
    problemStatement:
      "Loading a 55GB Parquet dataset into memory causes immediate OOM crashes on 512MB RAM runtimes, while naive whitespace/period chunking breaks Devnagari sentence boundaries (Devnagari danda '।') and external LLM APIs frequently hit 429 quota limits.",
    approachAndSolution: [
      "Streamed the 55GB ai4bharat/MSMARCO-XI Parquet corpus out-of-core via PyArrow to eliminate memory realloc exceptions.",
      "Designed quad-strategy chunking featuring semantic sentence splits on Devnagari danda ('।') and parent-child hierarchical search.",
      "Combined vector embeddings with a precomputed 3-gram character set cache to deliver <15ms retrieval inside 512MB RAM.",
      "Implemented single-roundtrip guardrails using Gemini structured outputs (Pydantic), heuristic score short-circuiting (<0.22), and automatic local extractive fallback when 429 quota exhaustion occurs.",
    ],
    technicalImplementation: {
      workflow: [
        "1. Voice query enters FastAPI endpoint and triggers dual-mode hybrid search.",
        "2. Precomputed 3-gram character set cache + PyArrow out-of-core Parquet streaming score candidates in <15ms.",
        "3. Quad-strategy chunker preserves Devnagari danda boundaries and parent-child context.",
        "4. Heuristic threshold (<0.22) short-circuits low-relevance queries before calling Gemini.",
        "5. Single-roundtrip Gemini Pydantic guardrail formats answer—or falls back locally on HTTP 429.",
      ],
      languages: ["Python"],
      frameworks: ["FastAPI", "Pydantic", "SentenceTransformers"],
      apisAndDatabases: ["PyArrow", "Apache Parquet (ai4bharat/MSMARCO-XI 55GB)", "Gemini API"],
      aiModels: [
        "SentenceTransformers Vector Embeddings + Precomputed 3-Gram Character Set Cache",
        "Quad-Strategy Devnagari Danda Chunking & Parent-Child Hierarchical Retrieval",
        "Gemini Structured Outputs (Pydantic) + Extractive Fallback",
      ],
      myContributions: [
        "Engineered the out-of-core PyArrow/Parquet streaming pipeline eliminating memory realloc failures.",
        "Built the quad-strategy Devnagari chunker, 3-gram cache (<15ms), <0.22 heuristic short-circuit, and 429 extractive fallback.",
      ],
    },
    keyFeatures: [
      {
        title: "Out-of-Core 55GB Streaming",
        detail: "Reads ai4bharat/MSMARCO-XI via PyArrow streaming within a strict 512MB RAM footprint.",
      },
      {
        title: "Devnagari Quad-Strategy Chunking",
        detail: "Splits cleanly on Devnagari danda boundaries with parent-child hierarchical retrieval.",
      },
      {
        title: "Sub-15ms 3-Gram Hybrid Cache",
        detail: "Dual-mode retrieval pairing dense embeddings with a precomputed 3-gram character set cache.",
      },
      {
        title: "429-Resilient Guardrails",
        detail: "Heuristic short-circuiting (<0.22) and automatic local extractive fallback on quota exhaustion.",
      },
    ],
    challengesAndLearnings: [
      "Fitting retrieval structures for a 55GB dataset into 512MB RAM without triggering OS OOM kills or realloc spikes.",
      "Designing graceful degradation so users still receive accurate extractive Hindi answers even during upstream 429 rate limits.",
    ],
    links: [],
  },
  {
    id: "sheshield",
    index: "04",
    title: "SheShield",
    tagline: "Real-time SOS emergency pipeline broadcasting geo-referenced camera frames within 2.5 seconds.",
    shortDesc: "Women's safety SOS pipeline with 500m geofencing & volunteer routing (SIH).",
    category: "Safety & CV",
    status: "Smart India Hackathon Project",
    color: "#FFF1B5", // Buttermilk
    tags: ["Python", "OpenCV", "Twilio", "MySQL"],
    layout: {
      rotate: 2.2,
      offsetY: -6,
      tabAlign: "left",
      entranceOffset: { x: 10, y: 30 },
      annotation: "2.5s SOS trigger",
    },
    overview: {
      what: "SheShield is a women's safety platform built for Smart India Hackathon featuring an instant SOS trigger that captures camera evidence, attaches GPS coordinates, and dispatches alerts to nearby verified volunteers.",
      why: "In emergency scenarios, every second counts—manual phone calls and unrouted alerts delay responder arrival.",
      audience: "Commuters, campus safety networks, and rapid-response volunteer cohorts.",
    },
    problemStatement:
      "Traditional SOS apps only send a static text message without visual context or proximity-aware responder routing, slowing down emergency response.",
    approachAndSolution: [
      "Built an OpenCV capture + Twilio dispatch pipeline that grabs and broadcasts geo-referenced camera frames within 2.5 seconds of an SOS trigger.",
      "Implemented 500m geofencing and volunteer geo-routing algorithms over MySQL spatial/coordinate records, reducing simulated response times by 30%.",
    ],
    technicalImplementation: {
      workflow: [
        "1. SOS trigger fires camera frame capture via OpenCV and GPS coordinate tagging.",
        "2. 500m geofence query selects nearest available volunteers in MySQL.",
        "3. Twilio dispatches geo-referenced alerts and routing updates within 2.5s.",
      ],
      languages: ["Python", "SQL"],
      frameworks: ["OpenCV", "Twilio SDK"],
      apisAndDatabases: ["MySQL", "Twilio Messaging API"],
      myContributions: [
        "Developed the OpenCV frame capture pipeline, Twilio alert integration, and 500m geofencing geo-routing logic.",
      ],
    },
    keyFeatures: [
      {
        title: "<2.5s SOS Frame Broadcast",
        detail: "Captures and dispatches geo-tagged OpenCV camera frames immediately on trigger.",
      },
      {
        title: "500m Geofence Routing",
        detail: "Identifies and routes the closest nearby volunteers, improving response times by 30%.",
      },
    ],
    challengesAndLearnings: [
      "Minimizing camera initialization and frame-encoding latency so end-to-end dispatch stays under 2.5 seconds.",
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/pratibha1304/SheShield" },
    ],
  },
  {
    id: "rsa-crypt",
    index: "05",
    title: "RSA Cryptanalysis",
    tagline: "Benchmarking 5 RSA attack vectors — cracking 1024-bit keys in 75s via Coppersmith's lattice reduction.",
    shortDesc: "Lattice-based RSA cryptanalysis toolkit with CRT decryption optimizations.",
    category: "Cryptography",
    status: "Completed",
    color: "#C1DBE8", // Pastel Blue
    tags: ["Python", "gmpy2", "sympy", "Lattice"],
    layout: {
      rotate: -2.0,
      offsetY: 6,
      tabAlign: "right",
      entranceOffset: { x: 18, y: 26 },
      annotation: "75s · 1024-bit",
    },
    overview: {
      what: "An experimental cryptography benchmark suite implementing and profiling 5 distinct RSA attack methods, including Coppersmith's lattice basis reduction and Chinese Remainder Theorem (CRT) optimizations.",
      why: "Demonstrates how improper RSA key generation, small exponents, or partial key exposure collapse 1024-bit security guarantees in seconds.",
      audience: "Security researchers and cryptography students studying practical lattice reduction and RSA side-channel/implementation pitfalls.",
    },
    problemStatement:
      "While textbook RSA appears intractable at 1024+ bits, real-world parameter shortcuts and partial bit leaks create exploitable algebraic structure that naive brute force misses.",
    approachAndSolution: [
      "Implemented 5 distinct RSA attack strategies in Python backed by arbitrary-precision arithmetic (gmpy2, sympy).",
      "Constructed Coppersmith small-root lattice basis reduction pipelines resolving 1024-bit keys in 75 seconds.",
      "Applied Chinese Remainder Theorem (CRT) modular optimizations to speed up decryption benchmarks by 30%.",
    ],
    technicalImplementation: {
      workflow: [
        "1. Generate or load vulnerable 1024-bit RSA moduli and exponent configurations.",
        "2. Construct polynomial modular relations and build lattice basis matrices.",
        "3. Run lattice basis reduction to recover small roots and factor N in ~75s.",
        "4. Benchmark CRT-accelerated modular exponentiation across key sizes.",
      ],
      languages: ["Python"],
      frameworks: ["gmpy2", "sympy"],
      apisAndDatabases: ["Arbitrary-Precision Modular Arithmetic"],
      myContributions: [
        "Implemented all 5 RSA attack modules, lattice reduction scripts, and CRT optimization benchmarks.",
      ],
    },
    keyFeatures: [
      {
        title: "5 Benchmarked Attack Vectors",
        detail: "Profiles multiple classical and lattice-based RSA weaknesses side by side.",
      },
      {
        title: "75s 1024-Bit Key Recovery",
        detail: "Uses Coppersmith's lattice basis reduction for fast small-root factor recovery.",
      },
      {
        title: "30% Faster CRT Decryption",
        detail: "Chinese Remainder Theorem decomposition reduces modular exponentiation overhead.",
      },
    ],
    challengesAndLearnings: [
      "Balancing lattice dimension parameters against runtime memory and precision overhead in Python.",
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/pratibha1304/RSA-Cryptanalysis" },
    ],
  },
];
