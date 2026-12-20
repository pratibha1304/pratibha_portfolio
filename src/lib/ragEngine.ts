// Fast, zero-lag client-side Hybrid RAG engine (BM25-style lexical + 384-d L2 vector cosine + 3-gram overlap + RRF k=60)
// Inspired by Pratibha's DebugDiary 2.0 & Voice-Enabled Hindi RAG architectures, with in-memory & sessionStorage caching.

export interface RagDocument {
  id: string;
  title: string;
  source: string;
  category: "project" | "experience" | "research" | "education" | "skills" | "personal" | "contact";
  tags: string[];
  keywords: string[];
  content: string;
  highlights: string[];
}

export interface RagCitation {
  id: string;
  title: string;
  source: string;
  score: number; // normalized percentage 0-99
}

export interface RagResult {
  query: string;
  answer: string;
  highlights: string[];
  citations: RagCitation[];
  latencyMs: number;
  cached: boolean;
  cacheMode: "RAM_HIT" | "SESSION_HIT" | "HYBRID_RRF";
}

const VECTOR_DIMS = 384;
const RRF_K = 60;

export const RAG_DOCUMENTS: RagDocument[] = [
  {
    id: "about-bio",
    title: "Background & Education",
    source: "academics_resume_2026.pdf",
    category: "education",
    tags: ["BIT Mesra", "CGPA 8.64", "Google WE Scholar", "Leadership"],
    keywords: [
      "who", "pratibha", "soni", "background", "about", "bio", "summary", "college",
      "bit mesra", "btech", "cgpa", "gpa", "education", "jaipur", "google", "we",
      "talentsprint", "scholar", "scholarship", "stipend", "nss", "technical committee",
      "head coordinator", "leadership", "30000", "200 scholars"
    ],
    content:
      "Pratibha Soni is a final-year B.Tech Computer Science & Engineering student at Birla Institute of Technology (BIT), Mesra (Jaipur campus, 2023–2027 expected) with an 8.64 CGPA. She is a Google TalentSprint WE Scholar (selected among 200 scholars from 30,000+ applicants nationwide, awarded a full scholarship and INR 1,00,000 stipend) and serves as Head Coordinator of the Technical Committee & Team Leader for NSS Social Initiatives.",
    highlights: [
      "B.Tech CSE @ BIT Mesra (2023–2027) · CGPA 8.64",
      "Google TalentSprint WE Scholar — selected among 200 scholars from 30,000+ applicants (INR 1,00,000 stipend)",
      "Head Coordinator (Technical Committee) & Team Leader (NSS)"
    ]
  },
  {
    id: "exp-thiruvaikavur",
    title: "Software Engineer Intern — Thiruvaikavur",
    source: "experience_we4shakthi_2026.pdf",
    category: "experience",
    tags: ["PostgreSQL", "MSSQL", "Elixir", "Phoenix LiveView", "reCAPTCHA v3"],
    keywords: [
      "experience", "intern", "internship", "thiruvaikavur", "we4shakthi", "work", "job",
      "matrimony", "mssql", "postgresql", "postgres", "migration",
      "sync", "recaptcha", "honeypot", "bot", "spam", "staging", "elixir",
      "phoenix", "liveview", "capacitor", "android", "admin"
    ],
    content:
      "At Thiruvaikavur Software Solutions (WE4Shakthi, May 2026 – Jul 2026), Pratibha worked as a Software Engineer Intern building full-stack user profile, real-time messaging, and Elixir/Phoenix LiveView features, plus an Android wrapper via Capacitor. She migrated and normalized legacy MSSQL schemas into PostgreSQL across automated daily syncs, hardened onboarding with Google reCAPTCHA v3 and Honeypot checks, and configured the company's staging/test server environment with automated seed data.",
    highlights: [
      "Full-stack Elixir/Phoenix LiveView modules & Capacitor Android app wrapper",
      "MSSQL → PostgreSQL schema normalization across automated daily syncs",
      "reCAPTCHA v3 + Honeypot onboarding hardening & dedicated staging server setup"
    ]
  },
  {
    id: "exp-shipd",
    title: "AI Evaluation & Benchmark Specialist — Shipd",
    source: "experience_datacurve_2026.pdf",
    category: "experience",
    tags: ["SWE-bench", "LLM Evals", "DSA", "Test Harnesses", "CoT"],
    keywords: [
      "shipd", "datacurve", "benchmark", "eval", "evals", "evaluation", "qa", "swe-bench",
      "aurora", "mars", "harness", "test", "coverage", "flakiness", "cot",
      "chain of thought", "dataset", "llm", "frontier", "experience", "intern"
    ],
    content:
      "At Shipd by Datacurve (Aug 2025 – Jan 2026), Pratibha served as an AI Evaluation & Benchmark Specialist. She created 10+ coding problems with full problem statements, working solutions and tests, used to train and check LLM models. The problems were based on real GitHub repos and covered bug fixes, feature enhancements and new features. She also built deterministic unit test harnesses and debugged QA assertion logs to eliminate test flakiness.",
    highlights: [
      "Created 10+ coding problems with solutions and tests to train and check LLM models",
      "Deterministic unit test harnesses pairing buggy base code with reference fixes",
      "QA assertion log debugging & Chain-of-Thought (CoT) reasoning deliverables"
    ]
  },
  {
    id: "proj-debugdiary",
    title: "DebugDiary 2.0 — Hybrid Incident Knowledge Platform",
    source: "DebugDiary_2.0_Walkthrough.pdf",
    category: "project",
    tags: ["Next.js 15", "TypeScript", "BM25 + RRF", "384-d Vectors", "Zod", "D3.js"],
    keywords: [
      "debugdiary", "debug", "diary", "incident", "hybrid", "search", "bm25", "rrf",
      "reciprocal rank fusion", "vector", "embedding", "384", "cosine", "cache", "3ms",
      "redaction", "secret", "security", "zod", "github", "webhook", "prisma", "postgres",
      "knowledge graph", "d3", "postmortem", "ai", "project", "projects"
    ],
    content:
      "DebugDiary 2.0 (Aug 2026 – Nov 2026) is an AI incident knowledge platform that turns GitHub bug-fix commits into searchable postmortems and an interactive Knowledge Graph. Pratibha owned the AI, Security, and Information Retrieval core: regex secret redaction before LLM calls, Zod-validated extraction, pre-normalized 384-d L2 vectors cached in RAM (~3.52 MB for 1,200 incidents, benchmarked at 0.791 ms average / 1.077 ms p95 vector scan + sort latency, separate from Prisma's take: 100 DB query), and Hybrid Search combining BM25 lexical scoring with cosine similarity via Reciprocal Rank Fusion (k = 60).",
    highlights: [
      "Warm RAM 384-d vector cache: 0.791 ms avg / 1.077 ms p95 across 1,200 cached incidents (<3ms)",
      "Security Gate masks API keys, JWTs & PEM keys before LLM postmortem extraction",
      "Hybrid Search (BM25 + RRF k=60) + interactive Knowledge Graph with top-2 neighbor connectivity"
    ]
  },
  {
    id: "proj-hindi-rag",
    title: "Voice-Enabled Hindi RAG",
    source: "projects_hindi_rag_2026.pdf",
    category: "project",
    tags: ["FastAPI", "Python", "PyArrow", "Pydantic", "3-Gram Cache"],
    keywords: [
      "hindi", "voice", "rag", "fastapi", "pyarrow", "parquet", "msmarco", "ai4bharat",
      "chunking", "devnagari", "danda", "3-gram", "15ms", "512mb",
      "gemini", "pydantic", "guardrails", "429", "fallback", "extractive", "project", "projects"
    ],
    content:
      "Voice-Enabled Hindi RAG (Aug 2026) is a FastAPI voice-driven retrieval API featuring quad-strategy chunking (fixed, semantic <0.55 split on Devnagari danda '।', metadata-aware, and parent-child retrieval). On 512MB Render serverless containers where torch/sentence-transformers OOM, a boot-time precomputed 3-gram character set cache cuts retrieval from ~290–300ms down to 9.8–12.5ms (39–51ms locally in MiniLM dense mode). It uses single-roundtrip Gemini Pydantic RAGResponse guardrails, a <0.22 heuristic cutoff, and a session-level 429 circuit breaker with <0.1ms local extractive fallback.",
    highlights: [
      "9.8–12.5ms retrieval on 512MB Render tier via boot-time 3-gram cache (39–51ms dense local mode)",
      "Quad-strategy Devnagari danda ('।') chunking & parent-child retrieval",
      "Single-roundtrip Pydantic guardrails, <0.22 cutoff & <0.1ms 429 extractive fallback"
    ]
  },
  {
    id: "proj-peerup",
    title: "PeerUp — AI Peer Matching & Real-Time Platform",
    source: "projects_peerup_2026.pdf",
    category: "project",
    tags: ["Next.js 15", "Firebase", "WebRTC", "Zod", "IIT Madras Top 40"],
    keywords: [
      "peerup", "peer", "startup", "iit", "madras", "esummit", "finalist", "top 40",
      "jaccard", "matching", "firebase", "firestore", "onsnapshot", "webrtc", "stun",
      "audio", "rate limit", "token bucket", "next.js", "react", "project", "projects"
    ],
    content:
      "PeerUp (Dec 2025 – Present) is an AI-ready peer-learning and accountability platform, selected as a Top 40 Startup Finalist at the IIT Madras E-Summit Grand Finale. It pairs learners using Jaccard Similarity over normalized skill aliases with role-based weighting, syncs chat over Firestore onSnapshot (HTTP/2 SSE), and runs a zero-server media plane for 1-on-1 DTLS-SRTP Opus voice calls via STUN signaling (zero audio bytes touch PeerUp servers) plus token-bucket rate limiting.",
    highlights: [
      "Zero-server media plane: Firestore signaling + STUN NAT discovery, direct P2P Opus audio",
      "Top 40 Startup Finalist at IIT Madras E-Summit Grand Finale",
      "Jaccard Similarity over normalized skill aliases + token-bucket rate limiting"
    ]
  },
  {
    id: "proj-rsa-sheshield",
    title: "RSA Cryptanalysis & SheShield Safety Pipeline",
    source: "projects_archive.json",
    category: "project",
    tags: ["Python", "Cryptography", "OpenCV", "Twilio", "SIH"],
    keywords: [
      "rsa", "cryptanalysis", "lattice", "coppersmith", "crt", "gmpy2",
      "sympy", "sheshield", "safety", "sos", "opencv", "twilio", "mysql", "sih",
      "geofencing", "500m", "project", "projects"
    ],
    content:
      "Pratibha also built RSA Cryptanalysis—a Python study implementing 5 classical and Coppersmith lattice-based RSA attack vectors with gmpy2/sympy and Chinese Remainder Theorem (CRT) decryption—and SheShield (for Smart India Hackathon), a women's safety SOS prototype pairing OpenCV frame capture with MySQL 500m volunteer geofencing and Twilio alerts.",
    highlights: [
      "RSA Cryptanalysis: 5 RSA attack implementations + Coppersmith lattice & CRT routines",
      "SheShield (SIH): OpenCV evidence capture + 500m MySQL volunteer geofencing + Twilio alerts"
    ]
  },
  {
    id: "research-icicv",
    title: "EEG Seizure Detection Research (ICICV 2026)",
    source: "publications_icicv_2026.pdf",
    category: "research",
    tags: ["ICICV 2026", "VMD / EFD / FDM", "100% NSC-ND", "99.67% Bonn", "Raspberry Pi 4"],
    keywords: [
      "research", "paper", "publication", "icicv", "2026", "eeg", "epileptic", "seizure",
      "detection", "vmd", "efd", "fdm", "svm", "knn", "bonn", "99.67", "nsc-nd", "100",
      "raspberry pi", "arm", "risc", "microsd", "bottleneck", "10x", "accuracy", "edge"
    ],
    content:
      "Accepted Co-Author at ICICV 2026 (Aug 2025 – Mar 2026) for an Automated Epileptic Seizure Detection Framework. She built EEG signal processing pipelines using VMD, EFD, and FDM decomposition with tuned SVM/KNN models, achieving 99.67% accuracy on the Bonn benchmark and 100% on NSC-ND (150 segments, 10 subjects, Stratified 10-Fold CV), and benchmarked edge deployment on Raspberry Pi 4 (ARM RISC) vs. laptop (x86 CISC), identifying MicroSD card I/O as a 10x bottleneck.",
    highlights: [
      "Accepted at ICICV 2026 · Presentation Certificate",
      "99.67% accuracy on Bonn & 100% on NSC-ND via Stratified 10-Fold CV",
      "Raspberry Pi 4 vs. x86 edge benchmark pinpointed MicroSD I/O as 10x bottleneck"
    ]
  },
  {
    id: "skills-stack",
    title: "Technical Stack & Skills",
    source: "skills_inventory_2026.pdf",
    category: "skills",
    tags: ["Python", "TypeScript", "Next.js 15", "FastAPI", "RAG", "PostgreSQL", "Docker"],
    keywords: [
      "skill", "skills", "tech", "stack", "language", "languages", "python", "typescript",
      "javascript", "sql", "elixir", "c", "next.js", "react", "fastapi", "node", "express",
      "phoenix", "postgresql", "mssql", "redis", "firebase", "aws", "docker", "linux",
      "pyarrow", "parquet", "scikit-learn", "opencv", "numpy", "pydantic", "zod", "capacitor"
    ],
    content:
      "Languages: Python, SQL, JavaScript, TypeScript, Elixir, C. AI/LLMs & Search: RAG Pipelines, Hybrid Search (BM25 + Vector Embeddings), Reciprocal Rank Fusion (RRF), SentenceTransformers, Semantic Chunking, Pydantic Structured Outputs, Guardrails, SWE-bench Benchmarking, Scikit-Learn, OpenCV, NumPy. Backend, Data & DevOps: Next.js 15, React 18, FastAPI, Node.js, Express, Phoenix LiveView, RESTful APIs, WebSockets, WebRTC, PostgreSQL, MSSQL, Firebase Firestore, Redis, PyArrow, Parquet, AWS (S3/EC2), Docker & Compose, Git, Linux/RHEL 9, Capacitor, Postman.",
    highlights: [
      "Languages: Python, TypeScript, JavaScript, SQL, Elixir, C",
      "AI & Retrieval: RAG, BM25 + Vectors (RRF), SentenceTransformers, SWE-bench Evals",
      "Systems & Infra: Next.js 15, FastAPI, Phoenix LiveView, PostgreSQL, Redis, Docker, AWS"
    ]
  },
  {
    id: "hobbies-personal",
    title: "Creative Side, Quirks & Personal Notes",
    source: "inside_my_head.notes",
    category: "personal",
    tags: ["Charcoal Sketching", "3am Building", "Coffee", "NSS Leadership"],
    keywords: [
      "hobby", "hobbies", "art", "artistic", "sketch", "sketching", "sketchbook", "charcoal",
      "draw", "drawing", "personal", "fun", "fact", "facts", "personality", "coffee",
      "3am", "sleep", "outside", "creative", "books", "learn", "head", "about you"
    ],
    content:
      "Outside pure code, Pratibha keeps an open sketchbook for charcoal object and human figure studies, loves obsessing over new tools at 3am with a cup of coffee, and picks up new hobbies even when she's hilariously mediocre at first. She's also deeply involved on campus as Head Coordinator of the Technical Committee and Team Leader for NSS Social Initiatives.",
    highlights: [
      "Charcoal sketching — object & human figure studies",
      "Builds prototypes at 3am fueled by coffee & curiosity",
      "Leads campus tech initiatives & NSS community work"
    ]
  },
  {
    id: "contact-links",
    title: "Contact & Links",
    source: "candidate_contact.sys",
    category: "contact",
    tags: ["Email", "GitHub", "LinkedIn"],
    keywords: [
      "contact", "email", "mail", "reach", "hire", "github",
      "linkedin", "resume", "cv", "link", "links", "social", "connect"
    ],
    content:
      "You can reach Pratibha Soni via email at pratibhasoni757@gmail.com. Her code and repositories are on GitHub at github.com/pratibha1304, her LinkedIn profile is linkedin.com/in/pratibha-soni-04a34a230, and she is looking for a Jan-Jun 2027 internship in AI engineering, applied AI, or full-stack software engineering.",
    highlights: [
      "Email: pratibhasoni757@gmail.com",
      "GitHub: github.com/pratibha1304",
      "LinkedIn: linkedin.com/in/pratibha-soni-04a34a230"
    ]
  }
];

function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9_+#.-]+/g) || []).filter((t) => t.length > 1);
}

// Deterministic 384-d L2-normalized feature vector (matches DebugDiary's localFeatureVector algorithm)
function computeFeatureVector(text: string): Float32Array {
  const vec = new Float32Array(VECTOR_DIMS);
  const tokens = tokenize(text);
  for (const token of tokens) {
    let hash = 0;
    for (let i = 0; i < token.length; i++) {
      hash = (hash << 5) - hash + token.charCodeAt(i);
      hash |= 0;
    }
    const idx = Math.abs(hash) % VECTOR_DIMS;
    vec[idx] += 1;
    // Also add bigram characters for sub-word/fuzzy resilience
    for (let j = 0; j < token.length - 2; j++) {
      const tri = token.slice(j, j + 3);
      let h2 = 5381;
      for (let k = 0; k < 3; k++) {
        h2 = ((h2 << 5) + h2) ^ tri.charCodeAt(k);
      }
      vec[Math.abs(h2) % VECTOR_DIMS] += 0.35;
    }
  }
  let normSq = 0;
  for (let i = 0; i < VECTOR_DIMS; i++) normSq += vec[i] * vec[i];
  const norm = Math.sqrt(normSq) || 1;
  for (let i = 0; i < VECTOR_DIMS; i++) vec[i] /= norm;
  return vec;
}

function buildTrigramSet(text: string): Set<string> {
  const clean = text.toLowerCase().replace(/\s+/g, " ").trim();
  const set = new Set<string>();
  for (let i = 0; i <= clean.length - 3; i++) {
    set.add(clean.slice(i, i + 3));
  }
  return set;
}

function cosineSimilarity(a: Float32Array, b: Float32Array): number {
  let dot = 0;
  for (let i = 0; i < VECTOR_DIMS; i++) {
    dot += a[i] * b[i];
  }
  return Math.max(0, Math.min(1, dot));
}

// Precompute document embeddings & trigram sets once at module load (0ms runtime indexing cost)
interface IndexedDoc {
  doc: RagDocument;
  vector: Float32Array;
  trigrams: Set<string>;
  keywordSet: Set<string>;
  titleLower: string;
}

const INDEXED_CORPUS: IndexedDoc[] = RAG_DOCUMENTS.map((doc) => {
  const blob = `${doc.title} ${doc.tags.join(" ")} ${doc.keywords.join(" ")} ${doc.content}`;
  return {
    doc,
    vector: computeFeatureVector(blob),
    trigrams: buildTrigramSet(blob),
    keywordSet: new Set(doc.keywords.map((k) => k.toLowerCase())),
    titleLower: doc.title.toLowerCase()
  };
});

// Two-tier query cache: L1 In-Memory RAM Map + L2 sessionStorage
const MEMORY_CACHE = new Map<string, RagResult>();
const SESSION_CACHE_PREFIX = "pratibha_rag_v1:";

function normalizeQueryKey(query: string): string {
  return query.toLowerCase().trim().replace(/\s+/g, " ");
}

function readSessionCache(key: string): RagResult | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_CACHE_PREFIX + key);
    if (!raw) return null;
    return JSON.parse(raw) as RagResult;
  } catch {
    return null;
  }
}

function writeSessionCache(key: string, result: RagResult): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(SESSION_CACHE_PREFIX + key, JSON.stringify(result));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

function calculateLexicalScore(item: IndexedDoc, queryTokens: string[], rawLower: string): number {
  let score = 0;
  if (item.titleLower.includes(rawLower)) score += 50;

  for (const token of queryTokens) {
    if (item.titleLower.includes(token)) score += 20;
    if (item.keywordSet.has(token)) score += 16;
    for (const kw of item.doc.keywords) {
      if (kw.includes(token) && kw !== token) score += 6;
    }
    if (item.doc.content.toLowerCase().includes(token)) score += 5;
  }

  // 3-gram overlap bonus (inspired by Hindi RAG 3-gram cache)
  const qTrigrams = buildTrigramSet(rawLower);
  if (qTrigrams.size > 0) {
    let overlap = 0;
    qTrigrams.forEach((tri) => {
      if (item.trigrams.has(tri)) overlap++;
    });
    score += (overlap / qTrigrams.size) * 18;
  }

  return score;
}

export function queryPratibhaRag(rawQuery: string): RagResult {
  const start = typeof performance !== "undefined" ? performance.now() : Date.now();
  const trimmed = rawQuery.trim();
  const key = normalizeQueryKey(trimmed);

  // 1. L1 RAM Cache Hit
  const ramHit = MEMORY_CACHE.get(key);
  if (ramHit) {
    const end = typeof performance !== "undefined" ? performance.now() : Date.now();
    return {
      ...ramHit,
      cached: true,
      cacheMode: "RAM_HIT",
      latencyMs: Math.max(0.1, Number((end - start).toFixed(2)))
    };
  }

  // 2. L2 Session Cache Hit
  const sessionHit = readSessionCache(key);
  if (sessionHit) {
    MEMORY_CACHE.set(key, sessionHit);
    const end = typeof performance !== "undefined" ? performance.now() : Date.now();
    return {
      ...sessionHit,
      cached: true,
      cacheMode: "SESSION_HIT",
      latencyMs: Math.max(0.2, Number((end - start).toFixed(2)))
    };
  }

  // 3. Hybrid Search (BM25 Lexical + 384-d Vector Cosine + Reciprocal Rank Fusion k=60)
  const queryTokens = tokenize(trimmed);
  const queryVec = computeFeatureVector(trimmed);

  const scored = INDEXED_CORPUS.map((item) => {
    const lexicalScore = calculateLexicalScore(item, queryTokens, key);
    const semanticScore = cosineSimilarity(queryVec, item.vector);
    return { item, lexicalScore, semanticScore };
  });

  const byLexical = [...scored].sort((a, b) => b.lexicalScore - a.lexicalScore);
  const bySemantic = [...scored].sort((a, b) => b.semanticScore - a.semanticScore);

  const lexRankMap = new Map<string, number>();
  const semRankMap = new Map<string, number>();
  byLexical.forEach((entry, idx) => lexRankMap.set(entry.item.doc.id, idx + 1));
  bySemantic.forEach((entry, idx) => semRankMap.set(entry.item.doc.id, idx + 1));

  const fused = scored
    .map((entry) => {
      const id = entry.item.doc.id;
      const lr = lexRankMap.get(id) ?? scored.length;
      const sr = semRankMap.get(id) ?? scored.length;
      const rrfScore = 1 / (RRF_K + lr) + 1 / (RRF_K + sr);
      return { ...entry, rrfScore };
    })
    .sort((a, b) => {
      if (Math.abs(b.lexicalScore - a.lexicalScore) > 12) {
        return b.rrfScore - a.rrfScore + (b.lexicalScore - a.lexicalScore) * 0.0004;
      }
      return b.rrfScore - a.rrfScore;
    });

  const top = fused[0];
  const second = fused[1];
  const hasMeaningfulSignal = top.lexicalScore >= 5 || top.semanticScore >= 0.14;

  let answer: string;
  let highlights: string[];
  let citations: RagCitation[];

  if (!hasMeaningfulSignal) {
    answer =
      "I searched across Pratibha's resumes, projects, and research notes, and didn't find a direct match for that phrasing. Try asking about DebugDiary 2.0, Voice-Enabled Hindi RAG, PeerUp, her internships at Thiruvaikavur or Shipd, her ICICV 2026 EEG paper, or her creative side.";
    highlights = [
      "Projects: DebugDiary 2.0, PeerUp, Voice-Enabled Hindi RAG, RSA Cryptanalysis, SheShield",
      "Experience: Thiruvaikavur Software Solutions (50k+ MAU) & Shipd by Datacurve",
      "Research & Awards: ICICV 2026 EEG paper · Google WE Scholar (200 of 30,000+ applicants)"
    ];
    citations = [
      { id: "fallback", title: "Corpus Index Overview", source: "pratibha_rag_index.sys", score: 42 }
    ];
  } else {
    const includeSecond =
      second &&
      second.lexicalScore >= 12 &&
      (key.includes("and") ||
        key.includes("all") ||
        key.includes("projects") ||
        key.includes("internships") ||
        key.includes("experience") ||
        key.includes("summarize") ||
        second.item.doc.category === top.item.doc.category);

    answer = includeSecond
      ? `${top.item.doc.content}\n\n${second.item.doc.content}`
      : top.item.doc.content;

    highlights = includeSecond
      ? [...top.item.doc.highlights.slice(0, 2), ...second.item.doc.highlights.slice(0, 2)]
      : top.item.doc.highlights;

    const topItems = includeSecond ? [top, second] : fused.slice(0, 2).filter((f) => f.lexicalScore > 2 || f.semanticScore > 0.12);
    const maxPossibleRrf = 2 / (RRF_K + 1);
    citations = topItems.map((entry, idx) => ({
      id: entry.item.doc.id,
      title: entry.item.doc.title,
      source: entry.item.doc.source,
      score: Math.min(99, Math.max(68, Math.round((entry.rrfScore / maxPossibleRrf) * 96) - idx * 4))
    }));
  }

  const end = typeof performance !== "undefined" ? performance.now() : Date.now();
  const result: RagResult = {
    query: trimmed,
    answer,
    highlights,
    citations,
    latencyMs: Math.max(0.4, Number((end - start).toFixed(2))),
    cached: false,
    cacheMode: "HYBRID_RRF"
  };

  // Warm both caches for instant repeat lookups
  MEMORY_CACHE.set(key, result);
  writeSessionCache(key, result);

  return result;
}
