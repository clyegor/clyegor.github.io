// ============================================================
// portfolio/src/data/data.ts
// Single source of truth for all portfolio content.
// No strings should be hardcoded in components — import from here.
// ============================================================

// ─── Tag Unions ──────────────────────────────────────────────────────────────

export type TechTag =
  // Languages
  | 'Python' | 'C' | 'C++' | 'Java' | 'TypeScript' | 'JavaScript'
  | 'Haskell' | 'OCaml' | 'SQL'
  // Frameworks / Libraries
  | 'FastAPI' | 'React' | 'Next.js'
  | 'NumPy' | 'Pandas' | 'scikit-learn' | 'TensorFlow' | 'PyMC'
  | 'Selenium' | 'BeautifulSoup'
  // Infrastructure
  | 'Redis' | 'MySQL' | 'Docker' | 'Kubernetes'
  // HPC / Low-level
  | 'OpenMP' | 'SIMD' | 'MPI'
  // Algorithms / CS
  | 'Minimax' | "Dijkstra's" | 'Prolog' | 'A*'
  // Hardware / HDL
  | 'Verilog';

export type SectorTag =
  | 'Quant Research'
  | 'HFT / Low-Latency'
  | 'Systems / HPC'
  | 'AI / ML'
  | 'Infrastructure'
  | 'DeFi / Blockchain'
  | 'Full-Stack';

// ─── Attachments ─────────────────────────────────────────────────────────────

/**
 * A single media item attached to an experience or project detail page.
 * Files live in /public/assets/{experience|projects}/{slug}/
 */
export type AttachmentType = 'pdf' | 'image' | 'video' | 'markdown';

export interface MediaAttachment {
  type: AttachmentType;
  /** Path relative to /public, e.g. "/assets/projects/lbm/report.pdf" */
  url: string;
  caption?: string;
  /** Optional thumbnail for pdf/video previews */
  thumbnailUrl?: string;
  /** Used for image grid alt text */
  alt?: string;
}

// ─── Recommendations ─────────────────────────────────────────────────────────

/**
 * Pure scoring function — no library required.
 * +2 per shared SectorTag, +1 per shared TechTag.
 * Call this in page.tsx or a server component.
 */
export function getRecommendations(
  current: { id: string; sector: SectorTag[]; techStack: TechTag[] },
  pool: Array<{ id: string; sector: SectorTag[]; techStack: TechTag[]; slug: string }>,
  limit = 3
): typeof pool {
  return pool
    .filter((item) => item.id !== current.id)
    .map((item) => ({
      item,
      score:
        item.sector.filter((s) => current.sector.includes(s)).length * 2 +
        item.techStack.filter((t) => current.techStack.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.item);
}

// ─── Experience ──────────────────────────────────────────────────────────────

export interface ExperienceItem {
  id: string;
  slug: string; // URL: /experience/[slug]
  company: string;
  companyUrl?: string;
  role: string;
  location: string;
  period: string;
  sector: SectorTag[];
  /** Short bullets shown on the homepage timeline card (max 3) */
  highlights: string[];
  /** Surfaced as <ImpactBadge /> on the card */
  topAchievement?: string;
  techStack: TechTag[];
  // ── Detail page content ──
  detail: {
    /** Full STAR write-up — supports markdown */
    fullDescription: string;
    attachments?: MediaAttachment[];
  };
}

export const experience: ExperienceItem[] = [
  {
    id: 'exp-man-group',
    slug: 'man-group-swe-intern',
    company: 'Man Group',
    companyUrl: 'https://www.man.com',
    role: 'Software Engineering Intern',
    location: 'City of London, UK',
    period: 'Jun – Sep 2025',
    sector: ['Infrastructure', 'AI / ML', 'HFT / Low-Latency'],
    highlights: [
      'Built an end-to-end internal automation platform (FastAPI, MySQL, Redis/RQ) processing unstructured change-request data under real latency constraints.',
      'Designed low-latency structured-data pipelines and deployed production services via Docker & Kubernetes.',
      'Developed internal React dashboard enabling fast decision-making by quant researchers and platform engineers.',
    ],
    topAchievement: '#1 Intern · All Tech Interns',
    techStack: ['Python', 'FastAPI', 'MySQL', 'Redis', 'Docker', 'Kubernetes', 'React', 'TypeScript'],
    detail: {
      fullDescription: `
## Situation
Man Group is one of the world's largest publicly traded hedge funds. Their internal engineering teams support quantitative researchers, risk platforms, and operations across multiple asset classes. Change-request workflows were handled manually, creating bottlenecks for platform engineers and quant teams.

## Task
As an SWE Intern embedded within a platform engineering team, I was tasked with designing and shipping an automation platform from scratch — covering data ingestion, processing, and decision-support tooling — within a three-month internship window.

## Action
- Architected a **FastAPI** backend with a **MySQL** persistence layer to capture, classify, and route unstructured change-request data submitted by internal stakeholders.
- Designed **Redis/RQ job queues** to handle asynchronous processing under latency and throughput constraints, ensuring tasks were dispatched without blocking the API layer.
- Integrated **AI-driven data processing** to classify and extract structured fields from free-text change requests, reducing manual triage time.
- Deployed all services to the internal infrastructure using **Docker** and **Kubernetes**, including health checks, rolling deploys, and environment parity between staging and production.
- Built an internal **React** dashboard that surfaced processed change-request data in real time, enabling platform engineers and quant researchers to act on operational signals faster.
- Collaborated daily with quantitative researchers and senior platform engineers, iterating on requirements against real trading workflow constraints.

## Result
- Recognised as the **#1 ranked intern** across all technology interns based on manager feedback.
- Delivered a production-deployed system within the internship period — from design to Kubernetes deployment.
- Dashboard adoption by the quant research team within weeks of release; reduced manual triage overhead for platform engineers.
      `,
      attachments: [
        // Placeholder — replace url with real asset path when available
        // {
        //   type: 'image',
        //   url: '/assets/experience/man-group/dashboard-screenshot.png',
        //   caption: 'Internal React dashboard (anonymised)',
        //   alt: 'Screenshot of the internal change-request dashboard',
        // },
      ],
    },
  },

  {
    id: 'exp-data-annotation',
    slug: 'data-annotation-ai-trainee',
    company: 'DataAnnotation',
    companyUrl: 'https://www.dataannotation.tech',
    role: 'AI Trainee',
    location: 'Remote',
    period: 'May – Sep 2024',
    sector: ['AI / ML'],
    highlights: [
      'Evaluated and improved model outputs across coding and mathematical reasoning tasks in Python, JS, Java, C/C++, and SQL.',
      'Specialised in Computer Science and Mathematics — providing ground-truth annotations for complex algorithmic problems.',
      'Developed rapid-learning discipline by mastering new problem domains and programming concepts under tight turnaround constraints.',
    ],
    techStack: ['Python', 'JavaScript', 'Java', 'C++', 'SQL'],
    detail: {
      fullDescription: `
## Situation
DataAnnotation supplies training data to frontier AI labs. High-quality annotations on complex coding and reasoning tasks are critical inputs into RLHF pipelines for large language models.

## Task
Evaluate, critique, and rewrite model-generated solutions across a diverse set of algorithmic and mathematical problems, ensuring correctness, efficiency, and clarity of reasoning.

## Action
- Annotated and ranked model responses across Python, JavaScript, Java, C/C++, and SQL tasks — including dynamic programming, graph algorithms, and numerical methods.
- Specialised in mathematics reasoning tasks: proofs, combinatorics, and probability — domains requiring precise step-by-step verification.
- Maintained high throughput by rapidly internalising new problem domains, often encountering unfamiliar algorithms and adapting within the same session.

## Result
- Contributed annotations across hundreds of tasks spanning five programming languages and advanced mathematics.
- Built a versatile, fast-learning engineering discipline that translates directly to ramping up in new codebases and problem spaces.
      `,
      attachments: [],
    },
  },

  {
    id: 'exp-ancova',
    slug: 'ancova-quant-research-intern',
    company: 'Ancova Capital Management',
    companyUrl: undefined,
    role: 'Quantitative Research Intern',
    location: 'London, UK',
    period: 'Jul – Sep 2023',
    sector: ['Quant Research', 'AI / ML'],
    highlights: [
      'Built a multi-exchange financial data pipeline (Python, Selenium, BeautifulSoup) for correlation-based strategy research.',
      'Engineered features and trained regression, SVM, and LSTM models to analyse cross-asset dependencies and short-horizon predictive signals.',
      'Identified statistically significant market relationships adopted by the fund co-founder for live strategy improvements.',
    ],
    topAchievement: 'Findings adopted by fund co-founder',
    techStack: ['Python', 'Selenium', 'BeautifulSoup', 'NumPy', 'Pandas', 'scikit-learn', 'TensorFlow', 'SQL'],
    detail: {
      fullDescription: `
## Situation
Ancova Capital Management is a systematic fund researching correlation-based trading strategies across multiple asset classes. The research team lacked a unified, reliable pipeline for ingesting and normalising cross-exchange market data at the pace required for hypothesis testing.

## Task
Design and build a production-ready data pipeline from scratch, then use the clean data to engineer signals and build predictive models for short-horizon cross-asset strategies.

## Action
- Engineered a **multi-exchange data pipeline** using Python, Selenium, and BeautifulSoup to scrape, normalise, and store tick-level and OHLCV data across exchanges. Built robust error handling and retry logic to ensure data completeness.
- Performed **exploratory correlation analysis** across asset pairs to identify candidate relationships worthy of modelling.
- **Feature engineered** lagged returns, rolling statistics, cross-asset spreads, and volatility-adjusted signals.
- Trained and evaluated **Regression, SVM, and LSTM models** on engineered features, applying walk-forward validation to avoid lookahead bias.
- Documented statistical significance rigorously — ensuring findings were defensible and actionable for the research team.

## Result
- Delivered a repeatable, clean data pipeline that accelerated the research team's iteration speed.
- Identified statistically significant cross-asset relationships; **findings were directly adopted by the fund co-founder** for strategy improvements.
- Received top feedback across the intern cohort.
      `,
      attachments: [],
    },
  },
];

// ─── Projects ────────────────────────────────────────────────────────────────

export interface ProjectItem {
  id: string;
  slug: string; // URL: /projects/[slug]
  title: string;
  /** One-line hook shown under the title on the index card */
  subtitle: string;
  /** 2–3 sentence STAR summary shown on the index card */
  description: string;
  /** The single most impressive metric — shown in <ImpactBadge /> */
  impact: string;
  /** Optional module/coursework grade — rendered as a green badge on the card */
  mark?: string;
  techStack: TechTag[];
  sector: SectorTag[];
  githubUrl?: string;
  liveUrl?: string;
  /** Which display subsection this project belongs to */
  category: 'systems-hpc' | 'applied-ai-quant';
  /** Featured projects render with a larger title (unused in subsection layout but kept for ProjectCard sizing) */
  featured: boolean;
  // ── Detail page content ──
  detail: {
    fullDescription: string;
    attachments?: MediaAttachment[];
  };
}

export const projects: ProjectItem[] = [

  // ── Systems & HPC ───────────────────────────────────────────────────────────

  {
    id: 'proj-lbm',
    slug: 'lbm-fluid-simulation',
    title: 'LBM Fluid Simulation',
    subtitle: 'HPC · C · OpenMP · SIMD vectorisation',
    description:
      'Optimised a Lattice Boltzmann Method fluid dynamics simulation in C using cache-aware data layout, SIMD intrinsics, and OpenMP multi-threading — achieving substantial execution speedups over the baseline sequential implementation.',
    impact: 'Multi-threaded SIMD speedup vs sequential',
    techStack: ['C', 'OpenMP', 'SIMD'],
    sector: ['Systems / HPC'],
    category: 'systems-hpc',
    githubUrl: 'https://github.com/clyegor',
    featured: false,
    detail: {
      fullDescription: `
## Situation
The Lattice Boltzmann Method is a computational fluid dynamics technique used in academic research and industrial simulation. Naïve implementations are computationally expensive — bottlenecked by memory bandwidth and under-utilisation of modern CPU vector units.

## Task
As part of the High Performance Computing course at the University of Bristol, optimise a provided sequential LBM implementation in C to maximise throughput on a multi-core CPU, targeting both memory-level and instruction-level parallelism.

## Action
- **Cache-aware data restructuring**: Reorganised the fluid grid's data layout (AoS → SoA) to improve spatial locality and reduce cache miss rates during the streaming and collision steps.
- **SIMD vectorisation**: Applied SSE/AVX intrinsics to the collision kernel, enabling the CPU to process multiple lattice cells per clock cycle.
- **OpenMP parallelisation**: Added OpenMP pragmas to the outer grid loop, distributing work across all available CPU cores with careful attention to false sharing and thread synchronisation overhead.
- **Profiling-driven iteration**: Used \`gprof\` and \`perf\` to identify bottlenecks before and after each optimisation pass.

## Result
- Achieved significant execution speedups relative to the baseline sequential implementation.
- Demonstrated mastery of hardware-level performance engineering: memory hierarchy, vectorisation, and multi-core parallelism.
      `,
      attachments: [],
    },
  },

  {
    id: 'proj-lbm-mpi',
    slug: 'distributed-lbm-mpi',
    title: 'Distributed Memory LBM',
    subtitle: 'HPC · C · MPI · SPMD · Isambard 3',
    description:
      'Extending the shared-memory LBM simulation to distributed memory parallelism using MPI (SPMD pattern). Targeting execution on the Isambard 3 supercomputer, scaling across up to 576 cores with domain decomposition and halo exchange.',
    impact: 'Scaling to 576 cores on Isambard 3',
    techStack: ['C', 'MPI', 'OpenMP', 'SIMD'],
    sector: ['Systems / HPC'],
    category: 'systems-hpc',
    featured: false,
    detail: {
      fullDescription: `
## Situation
Distributed memory parallelism with MPI is the dominant paradigm for HPC workloads on multi-node supercomputers. The LBM simulation (previously optimised with OpenMP and SIMD) needed to scale beyond the limits of shared memory onto Isambard 3's distributed infrastructure.

## Task
Implement MPI-based domain decomposition for the LBM grid, enabling the simulation to scale across hundreds of CPU cores on the University of Bristol's Isambard 3 Arm-based supercomputer.

## Action
- Applied the **SPMD (Single Program Multiple Data)** programming model — each MPI rank owns a sub-domain of the fluid grid.
- Implemented **halo exchange** between neighbouring ranks to synchronise boundary cells at each timestep.
- Tuned communication patterns to minimise MPI synchronisation overhead relative to compute time.

## Result
- Successfully scaling to 576 cores on Isambard 3, demonstrating strong scaling characteristics of the distributed implementation.
      `,
      attachments: [],
    },
  },

  {
    id: 'proj-des',
    slug: 'des-cryptography-accelerator',
    title: 'DES Cryptography Accelerator',
    subtitle: 'Hardware Engineering · Verilog · Digital Architecture',
    description:
      'Engineered a hardware implementation of the DES block cipher in Verilog. Explored and benchmarked three distinct micro-architectures: combinatorial (fully unrolled), iterative (single datapath, looped), and fully pipelined (16-stage).',
    impact: '3 micro-architectures: combinatorial, iterative, pipelined',
    mark: '95%',
    techStack: ['Verilog'],
    sector: ['Systems / HPC'],
    category: 'systems-hpc',
    featured: false,
    detail: {
      fullDescription: `
## Situation
The DES (Data Encryption Standard) block cipher is a classic cryptographic algorithm requiring 16 rounds of Feistel permutations. Implementing it in hardware (rather than software) demands careful architectural trade-offs between latency, throughput, and logic area.

## Task
Design and evaluate three hardware implementations of DES in Verilog, analysing the performance and area trade-offs of each micro-architecture.

## Action
- **Combinatorial**: Fully unrolled all 16 rounds — maximum throughput (one block per cycle), highest logic area.
- **Iterative**: Single shared datapath reused across 16 cycles — minimal area, 16× latency vs. combinatorial.
- **Pipelined**: 16-stage pipeline with registered interstage — balanced latency and throughput, enabling one new block per cycle after fill.

## Result
- All three architectures synthesised and functionally verified against DES test vectors.
- Clear quantitative trade-offs documented across clock frequency, area, and throughput for each design.
      `,
      attachments: [],
    },
  },

  // ── Applied Math & Data ─────────────────────────────────────────────────────

  {
    id: 'proj-defi',
    slug: 'encode-defi-analysis',
    title: 'DeFi Swap Flow Analysis',
    subtitle: 'Hackathon · Blockchain data · Time-series · Regression',
    description:
      'At Encode London 2024, analysed on-chain DEX swap data to extract statistical flow patterns and anomalies. Applied regression modelling and time-series analysis to identify characteristic transaction behaviours — ranked 2nd across all competing teams.',
    impact: '2nd Place · Encode London 2024',
    techStack: ['Python', 'Pandas', 'NumPy', 'scikit-learn'],
    sector: ['DeFi / Blockchain', 'Quant Research'],
    category: 'applied-ai-quant',
    featured: false,
    detail: {
      fullDescription: `
## Situation
Encode London is a competitive hackathon focused on blockchain and DeFi engineering. The DeFi Data Analysis track challenged teams to extract actionable insights from raw on-chain swap transaction data from a major DEX protocol.

## Task
Within a 24-hour window, ingest, clean, and analyse a large dataset of blockchain swap transactions — identifying statistically meaningful patterns and building predictive models to characterise transaction behaviour.

## Action
- **Data ingestion and cleaning**: Parsed raw on-chain swap event logs, normalising token amounts, addresses, and timestamps into a clean analytical dataset.
- **Exploratory analysis**: Computed flow statistics (volume distributions, inter-arrival times, address clustering) to form hypotheses about market-maker vs. retail behaviour.
- **Feature engineering**: Derived time-series features including rolling volume imbalances, swap size percentiles, and address frequency signals.
- **Modelling**: Applied regression models to predict swap size from behavioural features; evaluated statistical significance of identified patterns rigorously.
- **Presentation**: Delivered findings to a technical judging panel, emphasising model robustness and analytical depth over superficial visualisations.

## Result
- **Ranked 2nd** among all competing teams for depth of analysis and modelling robustness.
      `,
      attachments: [],
    },
  },

  {
    id: 'proj-prolog-pathfinding',
    slug: 'multi-agent-pathfinding-prolog',
    title: 'Multi-Agent Pathfinding',
    subtitle: 'Prolog · A* · State-Space Search',
    description:
      'Engineered a multi-agent maze-solving AI in Prolog. Implemented A* and branching search logic across agents. Currently integrating ray-casting and dead-end pruning heuristics to aggressively optimise state-space exploration.',
    impact: 'Multi-agent A* with dead-end pruning',
    mark: '80%',
    techStack: ['Prolog', 'A*'],
    sector: ['AI / ML'],
    category: 'applied-ai-quant',
    featured: false,
    detail: {
      fullDescription: `
## Situation
Multi-agent pathfinding is a core problem in AI planning — agents must navigate complex environments concurrently without collision. Prolog's logic-programming paradigm makes it a natural fit for declarative, constraint-driven search.

## Task
Design and implement a multi-agent maze-solving system in Prolog with advanced search heuristics to minimise explored state-space.

## Action
- Implemented A* search with branching logic for concurrent agent coordination across a shared grid.
- Integrated ray-casting to detect dead-ends before state expansion, eliminating wasteful exploration.
- Applied dead-end pruning heuristics to aggressively reduce the state-space size.

## Result
- Successfully solved multi-agent mazes with significantly reduced state-space exploration versus naïve BFS/DFS approaches.
      `,
      attachments: [],
    },
  },

  {
    id: 'proj-pathfinding',
    slug: 'scotland-yard-ai',
    title: 'Scotland Yard AI',
    subtitle: 'Java · Minimax · Dijkstra\'s Algorithm · Game AI',
    description:
      'Built a Scotland Yard board-game AI in Java. Implemented a Minimax decision tree for the detective agents and Dijkstra\'s algorithm for shortest-path routing, enabling adversarial multi-agent play with optimal move selection.',
    impact: 'Minimax + Dijkstra adversarial AI',
    mark: '80%',
    techStack: ['Java', 'Minimax', "Dijkstra's"],
    sector: ['AI / ML'],
    category: 'applied-ai-quant',
    featured: false,
    detail: {
      fullDescription: `
## Situation
Scotland Yard is a classic adversarial board game where detective agents must co-operatively track and capture an evading fugitive across a map of London. Implementing a strong AI player requires both adversarial search (to model the fugitive's evasion) and efficient pathfinding (for detective routing).

## Task
Design and implement a complete AI system for Scotland Yard in Java, capable of playing both the detective and fugitive roles using principled search algorithms.

## Action
- Implemented a **Minimax** decision tree for the fugitive agent, modelling detectives as adversarial opponents and selecting moves that maximise the minimum distance to capture.
- Used **Dijkstra's algorithm** for detective agents to compute optimal shortest paths to candidate fugitive positions across the transport graph (taxi, bus, underground).
- Represented the London transport network as a weighted graph and implemented move generation, scoring, and game-state propagation logic in Java.

## Result
- AI detectives consistently converged on the fugitive's position using shortest-path routing.
- Fugitive agent demonstrated evasion behaviour that extended game length beyond random-move baselines.
      `,
      attachments: [],
    },
  },

  {
    id: 'proj-math-olympiad',
    slug: 'mathematics-olympiad',
    title: 'Mathematics Olympiads',
    subtitle: 'Combinatorics · Number Theory · Proof-based Competition',
    description:
      'Gold and Silver medallist in university-hosted regional Mathematics Olympiads (Russia, 2021–22). Competed in combinatorics, number theory, and proof-based problem sets requiring rigorous formal reasoning under time constraints.',
    impact: 'Gold & Silver · Regional Olympiad Champion',
    techStack: [],
    sector: ['Quant Research'],
    category: 'applied-ai-quant',
    featured: false,
    detail: {
      fullDescription: `
## Situation
Regional Mathematics Olympiads (university-hosted, high-school level) are proof-based competitions requiring deep mathematical intuition across combinatorics, number theory, and real analysis — with no calculators or computational aids.

## Task
Compete and place in the top tier across two consecutive years of regional olympiad rounds.

## Action
- Prepared rigorously in combinatorics (counting arguments, pigeonhole, generating functions), number theory (modular arithmetic, Diophantine equations), and proof technique (induction, contradiction, construction).
- Competed under strict time constraints with formal proof-writing requirements.

## Result
- **Gold medal** (2021) and **Silver medal** (2022) in university-hosted regional rounds.
- Built formal mathematical reasoning discipline that directly informs statistical inference, algorithm analysis, and system correctness proofs.
      `,
      attachments: [],
    },
  },
];

// ─── Quant Skills ────────────────────────────────────────────────────────────

export interface QuantSkill {
  /** Label shown on the radar/bar chart */
  category: string;
  /** 0–100, drives chart rendering */
  level: number;
}

export const quantSkills: QuantSkill[] = [
  { category: 'Time-Series Analysis', level: 88 },
  { category: 'Feature Engineering', level: 85 },
  { category: 'ML Modelling', level: 82 },
  { category: 'Statistical Inference', level: 80 },
  { category: 'Numerical Methods', level: 75 },
  { category: 'Data Pipeline Design', level: 90 },
  { category: 'Low-Latency Systems', level: 78 },
];

// ─── Education ───────────────────────────────────────────────────────────────

export interface CourseGrade {
  name: string;
  grade: number;
  /** Optional short label for chart display */
  shortName?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  institutionUrl: string;
  degree: string;
  period: string;
  classification: string;
  courses: CourseGrade[];
}

export const education: EducationItem[] = [
  {
    id: 'edu-bristol',
    institution: 'University of Bristol',
    institutionUrl: 'https://www.bristol.ac.uk',
    degree: 'BEng Computer Science with Innovation',
    period: 'Sep 2022 – Jun 2026',
    classification: 'First Class Average across all modules',
    courses: [
      { name: 'Algorithms & Data Structures', shortName: 'A&DS', grade: 85 },
      { name: 'Computer Architecture', shortName: 'CompArch', grade: 85 },
      { name: 'Artificial Intelligence', shortName: 'AI', grade: 81 },
      { name: 'Mathematics', shortName: 'Maths', grade: 81 },
      { name: 'Machine Learning', shortName: 'ML', grade: 79 },
      { name: 'C / Java / Haskell / OCaml', shortName: 'Programming', grade: 75 },
    ],
  },
];

// ─── Site Meta ───────────────────────────────────────────────────────────────

export interface StatItem {
  value: string;
  label: string;
  sublabel: string;
}

export interface SiteMeta {
  name: string;
  tagline: string;
  bio: string;
  email: string;
  phone: string;
  github: string;
  linkedin?: string;
  availability: string;
  /** Path to CV PDF in /public */
  cvUrl: string;
  stats: StatItem[];
}

export const meta: SiteMeta = {
  name: 'Egor Solomin',
  tagline: 'Scalable Infrastructure × Applied AI.',
  bio: 'First Class CS student at the University of Bristol. Former SWE Intern at Man Group. I build high-performance systems across the stack — from hardware-accelerated HPC and distributed architectures to production data pipelines and predictive ML models.',
  email: 'lyc.yegor@gmail.com',
  phone: '+44 7930 140942',
  github: 'https://github.com/clyegor',
  linkedin: undefined, // Add when ready
  availability: 'London · Bristol',
  cvUrl: '/assets/cv/egor-solomin-cv.pdf',
  stats: [
    {
      value: '#1',
      label: 'Ranked Tech Intern',
      sublabel: 'Man Group · All Tech',
    },
    {
      value: 'Gold',
      label: 'Maths Olympiad',
      sublabel: 'Gold & Silver · 2021–22',
    },
    {
      value: '85%',
      label: 'Algorithms & Arch.',
      sublabel: 'University of Bristol',
    },
    {
      value: '2nd',
      label: 'Encode London',
      sublabel: 'Hackathon · 2024',
    },
  ],
};

// ─── Combined pool for recommendation engine ─────────────────────────────────

/**
 * Flat pool of all recommendable items — used by getRecommendations().
 * Each item has the minimal shape the scorer needs.
 */
export const recommendationPool = [
  ...experience.map((e) => ({
    id: e.id,
    slug: e.slug,
    title: e.role,
    subtitle: e.company,
    sector: e.sector,
    techStack: e.techStack,
    type: 'experience' as const,
    impact: e.topAchievement,
  })),
  ...projects.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    subtitle: p.subtitle,
    sector: p.sector,
    techStack: p.techStack,
    type: 'project' as const,
    impact: p.impact,
  })),
];