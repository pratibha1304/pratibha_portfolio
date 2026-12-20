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
  headline: string;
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
  evaluationAndResults: {
    methodology: string;
    outcomes: string[];
  };
  keyFeatures: { title: string; detail: string }[];
  challengesAndLearnings: string[];
  links: ProjectLink[];
}

export const PROJECTS: ProjectData[] = [
  {
    id: "peerup",
    index: "03",
    title: "PeerUp",
    tagline: "AI-ready peer matching and real-time accountability platform with zero-server P2P WebRTC audio.",
    shortDesc: "Peer-learning & accountability platform with skill-alias matching and P2P audio.",
    headline: "Top 40 at IIT Madras E-Summit. WebRTC peer matching and audio.",
    category: "Startup / Product",
    status: "Top 40 Finalist · IIT Madras E-Summit",
    timeline: "Dec 2025 - Present",
    color: "#D1E8E2", // Pastel Sage
    tags: ["Next.js 15", "Firebase", "WebRTC", "Zod"],
    layout: {
      rotate: -2.4,
      offsetY: 6,
      tabAlign: "left",
      entranceOffset: { x: -16, y: 26 },
      annotation: "Zero-server P2P",
    },
    overview: {
      what: "PeerUp is an AI-ready peer-learning and accountability platform that pairs learners by complementary goals and skills, backed by real-time chat and 1-on-1 peer-to-peer WebRTC voice sessions.",
      why: "Self-learners and builders often drop off when studying alone; finding an accountability partner with aligned schedules, roles, and skill levels manually is slow and noisy.",
      audience: "Students, developers, and independent builders looking for structured peer accountability and live 1-on-1 study/build sessions.",
    },
    problemStatement:
      "Generic community forums overwhelm users with unranked introductions. Matching learners accurately requires normalizing inconsistent skill names (e.g., 'Next' vs 'Next.js 15'), maintaining live call/chat state without expensive media servers (SFU/TURN), and protecting LLM goal-breakdown endpoints from burst abuse.",
    approachAndSolution: [
      "Built an interpretable matching engine using Jaccard Similarity over normalized skill aliases with dynamic role-based weighting (chosen for deterministic explainability and zero inference latency).",
      "Separated Control Plane from Media Plane in calling.ts: Firestore coordinates ephemeral SDP/ICE signaling under callRooms/{partnershipId} and public STUN servers resolve NAT bindings (iceCandidatePoolSize: 10), while encrypted DTLS-SRTP Opus audio flows directly browser-to-browser with zero TURN/SFU servers.",
      "Prioritized the Opus codec via transceiver.setCodecPreferences and enforced bidirectional sendrecv tracks for 1-on-1 dyadic rooms (getPartnershipId).",
      "Protected LLM goal-breakdown API routes with Zod validation and an in-memory token-bucket rate limiter.",
    ],
    technicalImplementation: {
      workflow: [
        "1. User onboarding captures goals, learning role, and skills validated with Zod.",
        "2. Canonical alias mapper normalizes skill tokens prior to Jaccard Similarity + role weighting.",
        "3. Matched peers enter a live workspace synced via Firestore onSnapshot (HTTP/2 SSE).",
        "4. Control Plane writes SDP offer/answer & ICE candidates to Firestore; STUN resolves public IP:port bindings.",
        "5. Media Plane streams encrypted DTLS-SRTP Opus audio directly peer-to-peer (O(1) server media bandwidth = $0).",
      ],
      languages: ["TypeScript", "JavaScript"],
      frameworks: ["Next.js 15", "React 18", "Zod"],
      apisAndDatabases: ["Firebase Firestore (onSnapshot HTTP/2 SSE)", "WebRTC + Public STUN Signaling"],
      aiModels: [
        "Normalized Skill-Alias Jaccard Similarity + Dynamic Role-Based Weighting",
        "LLM Goal-Breakdown Endpoint guarded by Zod & Token-Bucket Rate Limiting",
      ],
      myContributions: [
        "Designed and implemented the skill-alias normalization dictionary, Jaccard + role-weighted matching logic, and rate-limited API routes.",
        "Engineered the STUN-only RTCPeerConnection signaling pipeline (lib/calling.ts) with cleanup on endCall() and pc.restartIce() recovery.",
        "Co-built and pitched PeerUp at the IIT Madras E-Summit Grand Finale, reaching Top 40 among national competitors.",
      ],
    },
    evaluationAndResults: {
      methodology:
        "Audited the WebRTC media vs. signaling plane in lib/calling.ts (verifying STUN-only RTCConfiguration with zero TURN/SFU relays, Opus codec preference, and Firestore candidate cleanup) and validated dyadic call setup across browser sessions.",
      outcomes: [
        "Zero-server media plane for 1-on-1 voice calls: zero audio bytes touch a PeerUp application server, keeping media bandwidth cost O(1) = $0 regardless of call duration.",
        "Honest architectural trade-off: omits a paid TURN relay today (symmetric NATs or strict corporate UDP blocks would require adding a metered coturn fallback, and 4+ group rooms would require an SFU like LiveKit).",
        "Selected as Top 40 Startup Finalist at IIT Madras E-Summit Grand Finale.",
      ],
    },
    keyFeatures: [
      {
        title: "Zero-Server P2P Media Plane",
        detail: "Direct browser-to-browser DTLS-SRTP Opus audio using Firestore signaling and STUN NAT traversal only.",
      },
      {
        title: "Alias-Normalized Jaccard Matching",
        detail: "Normalizes skill variants and applies role-based weights for deterministic mentor/peer pairing.",
      },
      {
        title: "Firestore onSnapshot Sync",
        detail: "Real-time chat and ephemeral call-room signaling streamed over HTTP/2 SSE.",
      },
      {
        title: "Token-Bucket Rate Limiter",
        detail: "In-memory API protection preventing burst abuse on LLM goal-breakdown endpoints.",
      },
    ],
    challengesAndLearnings: [
      "Symmetric NAT / firewall caveat: STUN reflexive candidates can fail on restrictive university/corporate networks; implemented pc.restartIce() on failed ICE state, with metered TURN documented as the production upgrade path.",
      "Dyadic scaling boundary: full-mesh P2P requires N(N-1) streams, so room IDs are scoped to 1-on-1 partnerships (getPartnershipId) where each browser encodes/decodes just 1 stream.",
    ],
    links: [
      { label: "Live Demo", url: "https://peerup152.netlify.app" },
    ],
  },
  {
    id: "debugdiary",
    index: "01",
    title: "DebugDiary 2.0",
    tagline: "AI-powered incident knowledge platform with ~0.79ms warm vector scoring (<3ms) and secret-safe LLM postmortems.",
    shortDesc: "Hybrid search & Knowledge Graph turning GitHub bug fixes into searchable team memory.",
    headline: "Hybrid BM25 and vector search. Under 3ms over 1,000+ cached incidents.",
    category: "AI Search & Graph",
    status: "Completed",
    timeline: "Aug 2026 - Nov 2026",
    color: "#DBC1E8", // Pastel Lavender
    tags: ["Next.js 15", "TypeScript", "BM25 + RRF", "D3.js"],
    layout: {
      rotate: 1.6,
      offsetY: -8,
      tabAlign: "left",
      entranceOffset: { x: -8, y: 32 },
      annotation: "~0.8ms RAM search",
    },
    overview: {
      what: "DebugDiary 2.0 is a multi-tenant engineering incident knowledge platform that automatically ingests bug-fix commits from GitHub, extracts structured postmortems using LLMs, and maps recurring debugging patterns in an interactive Knowledge Graph.",
      why: "Developers repeatedly lose hours debugging runtime errors that someone on the team already fixed months earlier, because the fix lives buried inside an old commit diff or closed PR.",
      audience: "Software engineering teams managing multiple repositories who want fast, conceptual recall of past root causes without exposing secrets to external AI APIs.",
    },
    problemStatement:
      "Traditional keyword search fails when an engineer searches by error symptom (e.g., 'login redirect loop after timeout') while the original fix used different terminology ('attach refreshed token to retry interceptor'). Generating remote HTTP embeddings per query takes 200-500ms per incident, while piping raw code diffs straight to an LLM risks leaking API keys, JWTs, and private keys.",
    approachAndSolution: [
      "Eliminated remote embedding bottlenecks via getOrComputeIncidentEmbedding in search.service.ts: stores 384-d L2-normalized vectors in an in-memory Map (incidentEmbeddingCache) keyed by incident.id with cached.updatedAt.getTime() === incident.updatedAt.getTime() validation.",
      "Pre-normalized every vector at write time (||v|| = 1.0) in localFeatureVector so cosineSimilarity runs as a single dot-product loop with no square roots or magnitude divisions during search.",
      "Combined BM25-style weighted lexical scoring with semantic cosine similarity using Reciprocal Rank Fusion (k = 60), backed by a Security Gate regex pipeline (security.service.ts) stripping secrets before any LLM extraction.",
      "Enforced strict Zod schema validation (ExtractedIncidentSchema) and guaranteed zero isolated graph nodes by retaining at least each verified incident's top 2 closest neighbors.",
    ],
    technicalImplementation: {
      workflow: [
        "1. GitHub Push / PR Event verified via X-Hub-Signature-256 HMAC SHA-256.",
        "2. Relevance Engine filters commits for bug-fix keywords and ignores non-code assets.",
        "3. Security Gate (security.service.ts) strips GitHub, Stripe, AWS, JWT, and PEM patterns → [REDACTED_SECRET].",
        "4. AI Service (ai.service.ts) extracts structured JSON postmortem validated by Zod ExtractedIncidentSchema.",
        "5. Incident saved to PostgreSQL via Prisma with status pending_review and workspaceId isolation.",
        "6. Engineer verifies in Review Queue (optionally merging PR via GitHub REST API).",
        "7. Embedding & Similarity services cache 384-d L2 unit vectors in RAM (~3 KB each) and build graph edges.",
        "8. Hybrid Search fuses BM25 lexical rank + cosine semantic rank via RRF (k = 60).",
      ],
      languages: ["TypeScript", "SQL"],
      frameworks: ["Next.js 15", "Node.js", "Express", "Prisma", "Zod", "D3.js", "date-fns"],
      apisAndDatabases: ["PostgreSQL", "GitHub REST API & Webhooks (HMAC SHA-256)", "JWT Authentication"],
      aiModels: [
        "384-d L2-Normalized Dense Embeddings (localFeatureVector offline encoder; 768/1536-d when external LLM_API_KEY is active)",
        "BM25-style Weighted Lexical Scoring + Reciprocal Rank Fusion (k = 60)",
        "LLM Structured JSON Extraction (ExtractedIncidentSchema)",
      ],
      myContributions: [
        "Owned the AI, Security, and Information Retrieval core across 7 files: embedding.service.ts, similarity.service.ts, search.service.ts, security.service.ts, ai.service.ts, search.routes.ts, and search.tsx.",
        "Built the pre-normalized 384-d dot-product similarity engine, lazy RAM cache with timestamp invalidation, and RRF (k = 60) hybrid ranker.",
        "Implemented regex secret redaction and Zod-validated postmortem extraction (collaborating with Ketan on ingestion/Prisma and Manika on the Knowledge Graph UI).",
      ],
    },
    evaluationAndResults: {
      methodology:
        "Benchmarked generateEmbedding and cosineSimilarity from backend/src/services/embedding.service.ts across 1,200 warm cached 384-d vectors in an in-memory Map matching incidentEmbeddingCache in search.service.ts.",
      outcomes: [
        "1,200 cached 384-d vectors (~3.52 MB raw vector RAM, fitting in CPU L3 cache): 0.791 ms average query scan + sort latency, 0.723 ms median (p50), and 1.077 ms p95 (well under <3ms).",
        "Honest caveat #1 (DB candidate cap): <3ms measures the in-memory vector cache & similarity scoring latency; the PostgreSQL prisma.incident.findMany query in search.service.ts is separately bounded with take: 100 candidates per workspace.",
        "Honest caveat #2 (Dimensions): benchmarked with the 384-d offline localFeatureVector encoder; external OpenAI/Gemini API mode outputs 768/1536 dimensions.",
      ],
    },
    keyFeatures: [
      {
        title: "O(1) Warm Vector Cache (<3ms)",
        detail: "1,200 384-d vectors occupy ~3.52 MB RAM and scan/sort in 0.791 ms avg (1.077 ms p95) via pre-normalized dot products.",
      },
      {
        title: "Hybrid Search (BM25 + RRF)",
        detail: "Fuses exact lexical phrase/token matches with semantic cosine similarity using Reciprocal Rank Fusion (k = 60).",
      },
      {
        title: "Secret-Safe AI Gate",
        detail: "Masks GitHub, Stripe, AWS, JWT, and RSA private keys before diffs leave the server.",
      },
      {
        title: "Timestamp Invalidation",
        detail: "Automatically recomputes vectors when incident.updatedAt changes without manual cache flushes.",
      },
    ],
    challengesAndLearnings: [
      "Eliminating network latency from search: scanning 1,000+ 384-d vectors is only ~384,000 V8 JIT multiply-add ops (<1ms) once HTTP embedding calls are moved out of the hot path.",
      "Preventing isolated floating nodes vs. dense tangled graphs: solved by connecting every verified incident to at least its top 2 closest neighbors while pruning excess edges.",
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/pratibha1304/debugdiary2.0" },
    ],
  },
  {
    id: "hindi-rag",
    index: "02",
    title: "Voice Hindi RAG",
    tagline: "FastAPI Hindi retrieval achieving 9.8-12.5ms cached retrieval on 512MB RAM serverless containers.",
    shortDesc: "Quad-strategy Devnagari chunking, boot-time 3-gram cache (<15ms), & 429 fallback.",
    headline: "Hindi voice RAG. 55GB dataset read in parts, runs on a 512MB server, retrieval under 15ms.",
    category: "Voice AI & RAG",
    status: "Completed",
    timeline: "Aug 2026",
    color: "#E8C1C5", // Pastel Rose
    tags: ["FastAPI", "Python", "PyArrow", "Pydantic"],
    layout: {
      rotate: -1.4,
      offsetY: 8,
      tabAlign: "center",
      entranceOffset: { x: 0, y: 34 },
      annotation: "9.8-12.5ms · 512MB",
    },
    overview: {
      what: "A voice-driven Hindi retrieval API built in FastAPI with four selectable chunking strategies, boot-time 3-gram character set caching for 512MB RAM serverless tiers, single-roundtrip Gemini Pydantic guardrails, and automatic local extractive fallback.",
      why: "Importing PyTorch and sentence-transformers on a 512MB Render free-tier container immediately triggered OOM crashes, while dynamic 3-gram slicing on CPU took ~290-300ms per query and naive chunking broke Devnagari sentences.",
      audience: "Hindi-first voice applications and memory-constrained serverless deployments needing low-latency Devnagari retrieval with resilient quota fallback.",
    },
    problemStatement:
      "Running neural embedding models inside 512MB RAM serverless containers causes Out-of-Memory crashes, computing character 3-grams dynamically across 3,000+ chunks takes ~290-300ms on a single-core CPU, multi-call LLM guardrails blow latency budgets, and Gemini HTTP 429 retries stall queries for >3 seconds.",
    approachAndSolution: [
      "Built quad-strategy chunking in ingest.py: fixed sliding window (300 chars / 50 overlap), semantic discontinuity splitting (cosine similarity < 0.55 on MiniLM embeddings after splitting on Devnagari danda '।' and '.?!|'), metadata-aware prefixing, and parent-child retrieval (db_parents.json).",
      "Added conditional PyTorch/sentence-transformers detection (HAS_SENTENCE_TRANSFORMERS) in rag.py: on 512MB Render instances without torch, load_resources() precomputes character 3-gram sets into self.ngram_cache at boot, cutting retrieval from ~290-300ms down to 9.8-12.5ms.",
      "Used a single Gemini response_schema pass via Pydantic RAGResponse (answer, is_on_topic, is_grounded, citations) to combine generation, guardrails, and citations in one network hop.",
      "Added a <0.22 heuristic similarity short-circuit and a session-level 429 circuit breaker (self.llm_disabled = True) that falls back to local 2-sentence extractive synthesis in <0.1ms.",
    ],
    technicalImplementation: {
      workflow: [
        "1. Ingest splits Hindi text on Devnagari danda ('।') and supports fixed, semantic, metadata-aware, and parent-child strategies.",
        "2. At boot, load_resources() builds self.ngram_cache (3-gram sets) for 512MB RAM mode, or loads MiniLM embeddings locally.",
        "3. Query hits retrieve(): computes 3-gram overlap (9.8-12.5ms) or dense np.dot cosine (39-51ms locally).",
        "4. Heuristic cutoff (<0.22) short-circuits off-topic queries with zero LLM tokens.",
        "5. Single-roundtrip Gemini Pydantic RAGResponse generates & self-checks, or latches self.llm_disabled on 429 for <0.1ms extractive fallback.",
      ],
      languages: ["Python"],
      frameworks: ["FastAPI", "Pydantic", "SentenceTransformers (local dense mode)"],
      apisAndDatabases: ["PyArrow / Parquet", "Render 512MB Serverless", "Gemini API (response_schema)"],
      aiModels: [
        "paraphrase-multilingual-MiniLM-L12-v2 (local dense mode, 39-51ms)",
        "Precomputed Boot-Time 3-Gram Character Set Cache (512MB lightweight mode, 9.8-12.5ms)",
        "Gemini Pydantic RAGResponse Guardrails + <0.1ms Extractive Fallback",
      ],
      myContributions: [
        "Implemented quad-strategy Devnagari chunking (ingest.py), conditional torch fallback, and boot-time 3-gram caching (rag.py).",
        "Engineered single-roundtrip Pydantic guardrails, <0.22 heuristic short-circuiting, and the 429 circuit breaker.",
      ],
    },
    evaluationAndResults: {
      methodology:
        "Measured steady-state query latency on both a 512MB Render serverless container (lightweight 3-gram mode) and local runtime (dense MiniLM mode), logging retrieval, LLM, and fallback timings in query_response.json and RAG_Learning_Guide.md.",
      outcomes: [
        "9.8ms - 12.5ms steady-state retrieval on 512MB RAM Render container with precomputed 3-gram cache (vs. ~290-300ms uncached dynamic slicing).",
        "39ms - 51ms full dense retrieval locally (including MiniLM query encoding + np.dot), and 0.07-0.08ms (<0.1ms) fallback generation after 429 latch (vs. 3,024.5ms retry stall).",
        "Honest trade-offs: 3-gram mode trades cross-lingual English-to-Hindi semantics for 512MB survival and scans linearly O(N); <0.22 cutoff is shared across cosine and 3-gram modes; self.llm_disabled latches for process lifetime.",
      ],
    },
    keyFeatures: [
      {
        title: "9.8-12.5ms 3-Gram Cache (512MB)",
        detail: "Precomputes character 3-gram sets at server boot so Render 512MB containers run without PyTorch OOMs.",
      },
      {
        title: "Devnagari Quad-Strategy Chunking",
        detail: "Splits on Devnagari danda ('।') with fixed, semantic (<0.55), metadata-aware, and parent-child modes.",
      },
      {
        title: "Single-Roundtrip Pydantic Guardrails",
        detail: "Enforces answer, is_on_topic, is_grounded, and citations in one Gemini response_schema call.",
      },
      {
        title: "<0.1ms 429 Circuit Breaker",
        detail: "Latches self.llm_disabled on quota exhaustion to serve top-chunk extractive answers cleanly.",
      },
    ],
    challengesAndLearnings: [
      "Memory-vs-recall trade-off: dropping torch saved the 512MB container from OOMs at the cost of cross-lingual semantic recall, while an inverted 3-gram posting list would scale past 100k+ chunks.",
      "Calibration refinement: separating COSINE_THRESHOLD and NGRAM_THRESHOLD and adding a timed half-open cooldown to self.llm_disabled.",
    ],
    links: [
      { label: "Live Demo", url: "https://rag-hhgoa.vercel.app/" },
      { label: "GitHub Repository", url: "https://github.com/pratibha1304/rag_hhgoa" },
    ],
  },
  {
    id: "sheshield",
    index: "04",
    title: "SheShield",
    tagline: "Smart India Hackathon women's safety SOS pipeline pairing OpenCV capture with geofenced volunteer alerts.",
    shortDesc: "Women's safety SOS pipeline with OpenCV capture & 500m volunteer geofencing (SIH).",
    headline: "Women's safety SOS with OpenCV capture and 500m geofencing.",
    category: "Safety & CV",
    status: "Smart India Hackathon Project",
    color: "#FFF1B5", // Buttermilk
    tags: ["Python", "OpenCV", "Twilio", "MySQL"],
    layout: {
      rotate: 2.2,
      offsetY: -6,
      tabAlign: "left",
      entranceOffset: { x: 10, y: 30 },
    },
    overview: {
      what: "SheShield is a women's safety prototype built for Smart India Hackathon featuring an SOS trigger that captures camera frames via OpenCV, attaches location coordinates, and dispatches alerts to nearby registered volunteers.",
      why: "Standard SOS triggers send static text without visual context or proximity-filtered responder alerts.",
      audience: "Commuters, campus safety networks, and rapid-response volunteer cohorts.",
    },
    problemStatement:
      "Traditional SOS apps broadcast generic alerts blindly without visual context or proximity-based volunteer filtering.",
    approachAndSolution: [
      "Built an OpenCV frame-capture and Twilio alert dispatch pipeline triggered on SOS activation.",
      "Implemented a 500m radius geofence query over MySQL volunteer coordinate records to notify nearby responders rather than broadcasting globally.",
    ],
    technicalImplementation: {
      workflow: [
        "1. SOS trigger fires camera frame capture via OpenCV and attaches GPS coordinates.",
        "2. 500m geofence query selects nearby registered volunteers in MySQL.",
        "3. Twilio dispatches location-tagged SOS alerts to matched responders.",
      ],
      languages: ["Python", "SQL"],
      frameworks: ["OpenCV", "Twilio SDK"],
      apisAndDatabases: ["MySQL", "Twilio Messaging API"],
      myContributions: [
        "Developed the OpenCV frame capture pipeline, Twilio alert integration, and 500m MySQL geofence query logic.",
      ],
    },
    evaluationAndResults: {
      methodology:
        "Verified end-to-end SOS trigger flow in hackathon prototype demonstrations across OpenCV camera capture, MySQL 500m coordinate filtering, and Twilio alert delivery.",
      outcomes: [
        "Successfully demonstrated integrated OpenCV capture + 500m MySQL geofencing + Twilio alert dispatch for Smart India Hackathon.",
      ],
    },
    keyFeatures: [
      {
        title: "OpenCV Evidence Capture",
        detail: "Captures camera frames alongside location coordinates upon SOS trigger.",
      },
      {
        title: "500m Geofence Filtering",
        detail: "Queries MySQL coordinates to target nearby volunteers instead of broadcasting globally.",
      },
    ],
    challengesAndLearnings: [
      "Coordinating camera capture, database spatial filtering, and external Twilio messaging within a single trigger workflow.",
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/pratibha1304/SheShield" },
    ],
  },
  {
    id: "rsa-crypt",
    index: "05",
    title: "RSA Cryptanalysis",
    tagline: "Cryptography study implementing 5 RSA attack vectors including Coppersmith lattice reduction and CRT optimization.",
    shortDesc: "Python implementation of 5 RSA attack methods & CRT decryption optimization.",
    headline: "5 RSA attack methods implemented in Python.",
    category: "Cryptography",
    status: "Completed",
    color: "#C1DBE8", // Pastel Blue
    tags: ["Python", "gmpy2", "sympy", "Lattice"],
    layout: {
      rotate: -2.0,
      offsetY: 6,
      tabAlign: "right",
      entranceOffset: { x: 18, y: 26 },
    },
    overview: {
      what: "An experimental cryptography toolkit implementing 5 distinct RSA attack methods, including Coppersmith's lattice basis reduction, alongside Chinese Remainder Theorem (CRT) decryption optimization.",
      why: "Explores how improper RSA parameter selection (small exponents, weak primes, or partial key leakage) compromises RSA security in practice.",
      audience: "Security students and engineers studying applied number theory and RSA implementation pitfalls.",
    },
    problemStatement:
      "Textbook RSA relies on integer factorization hardness, yet real-world parameter shortcuts and partial bit exposure introduce algebraic weaknesses exploitable via lattice reduction.",
    approachAndSolution: [
      "Implemented 5 distinct RSA attack strategies in Python backed by arbitrary-precision arithmetic (gmpy2, sympy).",
      "Constructed Coppersmith small-root lattice basis reduction scripts for recovering weak-parameter RSA keys.",
      "Implemented Chinese Remainder Theorem (CRT) modular exponentiation to accelerate private-key decryption.",
    ],
    technicalImplementation: {
      workflow: [
        "1. Generate vulnerable RSA test moduli and weak exponent configurations.",
        "2. Construct modular polynomial relations and lattice basis matrices.",
        "3. Apply lattice basis reduction to recover small roots and factor N.",
        "4. Compare CRT modular exponentiation against standard modular exponentiation.",
      ],
      languages: ["Python"],
      frameworks: ["gmpy2", "sympy"],
      apisAndDatabases: ["Arbitrary-Precision Modular Arithmetic"],
      myContributions: [
        "Implemented all 5 RSA attack modules, Coppersmith lattice reduction scripts, and CRT decryption routines.",
      ],
    },
    evaluationAndResults: {
      methodology:
        "Tested all 5 attack vectors and CRT decryption routines against synthetic weak-parameter RSA test fixtures in Python.",
      outcomes: [
        "Verified working end-to-end recovery across 5 classical and Coppersmith lattice-based RSA attack implementations.",
        "Demonstrated faster private-key exponentiation using CRT decomposition relative to naive full-modulus exponentiation.",
      ],
    },
    keyFeatures: [
      {
        title: "5 RSA Attack Implementations",
        detail: "Covers classical parameter attacks alongside Coppersmith small-root lattice reduction.",
      },
      {
        title: "Arbitrary-Precision Math",
        detail: "Built with gmpy2 and sympy for multi-hundred-bit modular arithmetic and lattice construction.",
      },
      {
        title: "CRT Decryption Routine",
        detail: "Applies Chinese Remainder Theorem decomposition to reduce modular exponentiation cost.",
      },
    ],
    challengesAndLearnings: [
      "Tuning lattice matrix dimensions and polynomial bounds in Python to keep basis reduction practical.",
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/pratibha1304/rsa" },
    ],
  },
];
