export interface PullRequestItem {
  number: number
  title: string
  url: string
  date: string
}

export interface OpenSourceRepo {
  repo: string
  repoUrl: string
  name: string
  org: string
  language: string
  category: string
  summary: string
  prCount: number
  prs: PullRequestItem[]
}

export interface ProjectItem {
  id: string
  name: string
  badge: string
  tagline: string
  description: string
  highlights: string[]
  stack: string[]
  metrics: { label: string; value: string }[]
  githubUrl: string
  liveUrl?: string
  releaseUrl?: string
  images?: string[]
  featured: boolean
}

export const PROFILE = {
  name: 'Kunal Dadlani',
  handle: 'Kayd-06',
  role: 'Systems, Cloud Native & AI Engineer',
  headline: 'Building Kubernetes operators, reliable AI systems, and shipping code across open source.',
  subcopy:
    'I write Go, Python, TypeScript, and Rust. Most of my work sits at the intersection of cloud-native infrastructure, evaluated AI pipelines, and full-stack software shipped to real users.',
  location: 'India',
  links: {
    github: 'https://github.com/Kayd-06',
    linkedin: 'https://www.linkedin.com/in/kunal-dadlani-79b995369/',
    leetcode: 'https://leetcode.com/u/kunal_d2506/',
    codechef: 'https://www.codechef.com/users/kunalp25',
  },
}

export const CORE_STACK = [
  {
    group: 'Languages',
    items: ['Go', 'Python', 'TypeScript', 'JavaScript', 'C++', 'Rust', 'SQL'],
  },
  {
    group: 'Cloud Native & Infra',
    items: ['Kubernetes Operators', 'Gateway API', 'Prometheus', 'OpenTelemetry', 'Helm OCI', 'Docker', 'Cosign', 'GitHub Actions'],
  },
  {
    group: 'AI & Data Systems',
    items: ['FastAPI', 'Custom Text-to-SQL', 'sqlglot', 'ChromaDB', 'LoRA Fine-Tuning', 'PyTorch', 'Eval Harnesses'],
  },
  {
    group: 'Full-Stack Web',
    items: ['React', 'Vite', 'NestJS', 'Prisma 7', 'PostgreSQL', 'Three.js', 'Tailwind CSS', 'Vercel'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rolloutguard',
    name: 'RolloutGuard',
    badge: 'v1.2.0 / Flagship',
    tagline: 'Progressive canary delivery and automated SLO rollback Kubernetes operator in Go.',
    description:
      'A pure-Go Kubernetes operator that runs statistical canary analysis directly against Prometheus metrics, supports Blue-Green deployments, and rolls back automatically when SLOs regress.',
    highlights: [
      'Pure-Go Mann-Whitney U and Welch t-test engine verified within 1e-9 of SciPy.',
      'Kayenta-style weighted multi-metric scoring, Blue-Green traffic shifts, and kubectl rolloutguard undo.',
      'Embedded live Web UI, keyless Cosign-signed multi-arch images, OCI Helm chart, and a one-command local kind demo.',
      'Benchmarked at 100 concurrent rollouts with 351.2 reconciles/sec and 0 errors.',
    ],
    stack: ['Go', 'Kubernetes Operator', 'Gateway API', 'Prometheus', 'OpenTelemetry', 'Helm OCI', 'Cosign'],
    metrics: [
      { label: 'Scale Benchmark', value: '351.2 rec/s' },
      { label: 'SciPy Parity', value: '1e-9' },
      { label: 'Error Rate', value: '0 / 100' },
    ],
    githubUrl: 'https://github.com/Kayd-06/rolloutguard',
    releaseUrl: 'https://github.com/Kayd-06/rolloutguard/releases/tag/v1.2.0',
    featured: true,
  },
  {
    id: 'kube-copilot',
    name: 'Kube Copilot',
    badge: 'v1.1.0 / Flagship',
    tagline: 'AI Kubernetes incident copilot with runbook citations and human-approved remediation.',
    description:
      'Diagnoses live Kubernetes incidents using anomaly detection and cited runbooks, then gates every remediation step behind human-in-the-loop approvals and a full audit log.',
    highlights: [
      'Scored 12/12 on held-out remediation evals (7/7 rollback cases and 5/5 rollback traps avoided, vs 8/12 baseline).',
      'Scored 17/17 on held-out root-cause analysis evals.',
      'Built with FastAPI backend, React/TypeScript incident console, Groq LLM routing, and Docker/GHCR delivery.',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Kubernetes', 'Groq LLM', 'Docker'],
    metrics: [
      { label: 'Remediation Eval', value: '12 / 12' },
      { label: 'Root-Cause Eval', value: '17 / 17' },
      { label: 'Traps Avoided', value: '5 / 5' },
    ],
    githubUrl: 'https://github.com/Kayd-06/kube-copilot',
    releaseUrl: 'https://github.com/Kayd-06/kube-copilot/releases/tag/v1.1.0',
    featured: true,
  },
  {
    id: 'puchoo-si',
    name: 'Puchoo.si',
    badge: 'Live App / Flagship',
    tagline: 'Multilingual voice and text data analytics for Indian businesses and schools.',
    description:
      'Upload CSV, Excel, or Tally XML files and ask questions in English or 9 Indian languages by typing or speaking. Powered by a custom text-to-SQL pipeline built without LangChain.',
    highlights: [
      'Schema-aware query planning with sqlglot read-only guardrails, self-repair retries, and answer verification.',
      'Clarification prompts for ambiguous questions so users get clear answers instead of silent guesses.',
      'Role-based workspace access supporting owner, admin, editor, and viewer permissions.',
      'Multilingual translation via Sarvam AI, voice STT/TTS via Gnani, DeepSeek reasoning, and ChromaDB retrieval.',
    ],
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'DeepSeek', 'Sarvam AI', 'Gnani', 'ChromaDB', 'sqlglot'],
    metrics: [
      { label: 'Languages', value: '10 (EN + 9)' },
      { label: 'File Formats', value: 'CSV / XLSX / XML' },
      { label: 'Workspace Roles', value: '4 Tiers' },
    ],
    githubUrl: 'https://github.com/Kayd-06/Puchoo.si',
    liveUrl: 'https://puchoo-si.vercel.app',
    images: ['/images/puchoo-landing.webp', '/images/puchoo-ask.webp'],
    featured: true,
  },
  {
    id: 'tracetrade',
    name: 'TraceTrade',
    badge: 'AI & Quant',
    tagline: 'AI paper-trading agent that shows its receipts and self-checks every trade.',
    description:
      'Separates proposal from execution: the model proposes trades while deterministic, tested rule checks approve or reject every order with a full auditable trail.',
    highlights: [
      'Deterministic guardrails validate position limits, risk bounds, and order sanity before execution.',
      'Shows full reasoning receipts alongside live market data for every paper trade.',
    ],
    stack: ['TypeScript', 'React', 'Market Data', 'Rule Engine'],
    metrics: [
      { label: 'Architecture', value: 'Model Proposes' },
      { label: 'Guardrails', value: 'Code Decides' },
    ],
    githubUrl: 'https://github.com/Kayd-06/tracetrade',
    featured: false,
  },
  {
    id: 'kubescape-manifest-fixer',
    name: 'Kubescape Manifest Fixer',
    badge: 'Fine-Tuning',
    tagline: 'LoRA adapter for Qwen3.5-4B that fixes Kubescape findings in Kubernetes manifests.',
    description:
      'A specialized fine-tuned LoRA adapter trained to patch real Kubernetes workload security findings reported by Kubescape while preserving valid YAML structure.',
    highlights: [
      'Targets real Kubescape security posture controls on Kubernetes manifests.',
      'Lightweight LoRA adaptation on Qwen3.5-4B for local and low-latency remediation.',
    ],
    stack: ['Python', 'PyTorch', 'LoRA', 'Qwen3.5-4B', 'Kubernetes', 'Kubescape'],
    metrics: [
      { label: 'Base Model', value: 'Qwen3.5-4B' },
      { label: 'Method', value: 'LoRA' },
    ],
    githubUrl: 'https://github.com/Kayd-06/kubescape-manifest-fixer',
    featured: false,
  },
  {
    id: 'customer-request-router',
    name: 'Customer Request Router',
    badge: 'NLP Systems',
    tagline: 'NLP intent routing with MiniLM, FastAPI, and a SQLite human-review queue.',
    description:
      'Routes incoming customer requests by embedding similarity using MiniLM and sends low-confidence edge cases into a lightweight SQLite human-review queue.',
    highlights: [
      'Fast local semantic classification with MiniLM embeddings behind a FastAPI service.',
      'Confidence thresholding automatically escalates uncertain requests to human review.',
    ],
    stack: ['Python', 'FastAPI', 'MiniLM', 'SQLite', 'NLP'],
    metrics: [
      { label: 'Encoder', value: 'MiniLM' },
      { label: 'Fallback', value: 'HITL Queue' },
    ],
    githubUrl: 'https://github.com/Kayd-06/customer-request-router',
    featured: false,
  },
  {
    id: 'urban-heat-ai',
    name: 'Urban Heat AI',
    badge: 'Geospatial ML',
    tagline: 'Physics-informed geospatial ML for urban heat hotspot detection and cooling plans.',
    description:
      'Combines Landsat, Sentinel, and ERA5 Earth Engine datasets to locate urban heat islands, analyze physical drivers, and optimize cooling interventions.',
    highlights: [
      'Multi-sensor satellite pipeline fusing Landsat, Sentinel, and ERA5 climate data.',
      'Actionable hotspot scoring and cooling-intervention planning.',
    ],
    stack: ['Python', 'Earth Engine', 'Geospatial ML', 'Landsat', 'Sentinel', 'ERA5'],
    metrics: [
      { label: 'Data Sources', value: '3 Satellites' },
      { label: 'Focus', value: 'Heat Mitigation' },
    ],
    githubUrl: 'https://github.com/Kayd-06/urban-heat-ai',
    featured: false,
  },
  {
    id: 'cloud-removal-lissiv',
    name: 'LISS-IV Cloud Removal',
    badge: 'Computer Vision',
    tagline: 'Cloud removal and surface reconstruction for LISS-IV satellite imagery.',
    description:
      'Reconstructs obscured ground pixels in high-resolution LISS-IV satellite scenes affected by dense cloud cover.',
    highlights: [
      'Built for Indian Remote Sensing LISS-IV multispectral imagery.',
      'Focuses on preserving sharp terrain boundaries under reconstructed cloud masks.',
    ],
    stack: ['Python', 'Computer Vision', 'Satellite Imagery', 'Deep Learning'],
    metrics: [
      { label: 'Sensor', value: 'LISS-IV' },
      { label: 'Task', value: 'Reconstruction' },
    ],
    githubUrl: 'https://github.com/Kayd-06/cloud-removal-lissiv',
    featured: false,
  },
  {
    id: 'legalargue',
    name: 'LegalArgue',
    badge: 'RL / Agents',
    tagline: 'Adversarial debate environment for LLM legal argument construction.',
    description:
      'An evaluation and training environment where LLM agents build, test, and counter legal arguments across structured adversarial debate rounds.',
    highlights: [
      'Structured multi-round debate protocol for testing argument consistency and rebuttals.',
      'Designed for benchmarking reasoning depth under direct counter-arguments.',
    ],
    stack: ['Python', 'LLM Agents', 'Adversarial Eval'],
    metrics: [
      { label: 'Format', value: 'Multi-Round' },
      { label: 'Domain', value: 'Legal Debate' },
    ],
    githubUrl: 'https://github.com/Kayd-06/LegalArgue',
    featured: false,
  },
]

export const FREELANCE_PROJECT = {
  name: 'EduAdmin-Pro',
  period: 'Oct to Dec 2026',
  role: 'Full-Stack & Release Engineer (Freelance)',
  tagline: 'Full rebuild of an Academic Planning System with custom auth, 86 e2e tests, and an automated Go release pipeline.',
  githubUrl: 'https://github.com/Ayush-Patel-56/EduAdmin-Pro',
  liveUrl: 'https://eduadmin-web.vercel.app',
  stack: [
    'TypeScript',
    'React (Vite)',
    'NestJS',
    'Prisma 7',
    'PostgreSQL (Neon)',
    'Cloudflare R2',
    'Vercel',
    'Go',
  ],
  stats: [
    { label: 'Merged PRs', value: '23' },
    { label: 'Audit Issues Filed & Fixed', value: '64' },
    { label: 'API E2E Tests Passing', value: '86' },
    { label: 'Grouped Audit Fix PRs', value: '6' },
  ],
  highlights: [
    {
      title: 'Custom Session Security',
      detail: 'Implemented cookie-session authentication backed by argon2 password hashing and email OTP verification.',
    },
    {
      title: 'End-to-End Desktop & Mobile Audit',
      detail: 'Audited the entire platform across desktop (1280px) and mobile screens, filing 64 issues and shipping 6 grouped fix PRs covering validation, responsive layouts, IST formatting, and UI polish.',
    },
    {
      title: 'Automated Go Release Pipeline',
      detail: 'Built a Go release tool with live post-deploy smoke tests and automatic rollback on failure.',
    },
    {
      title: 'Verified Against Real Postgres',
      detail: 'Backed core workflows, CSV/UTF-16 Excel imports, and API endpoints with 86 API end-to-end tests running on local PostgreSQL.',
    },
  ],
}

export const OPEN_SOURCE_REPOS: OpenSourceRepo[] = [
  {
    "repo": "kubescape/kubescape",
    "repoUrl": "https://github.com/kubescape/kubescape",
    "name": "Kubescape",
    "org": "CNCF",
    "language": "Go",
    "category": "Cloud Native",
    "summary": "Fixed RBAC false positives, restored image CVEs in combined PDF reports, built native CSV and YAML printers, and added Azure AKS resource mapping.",
    "prCount": 16,
    "prs": [
      {
        "number": 4872,
        "title": "fix(rules): do not treat resourceNames [\"\"] as a named secret",
        "url": "https://github.com/kubescape/kubescape/pull/4872",
        "date": "2026-11-14"
      },
      {
        "number": 4862,
        "title": "fix(printer): return an error when CSV or JSON has no posture report",
        "url": "https://github.com/kubescape/kubescape/pull/4862",
        "date": "2026-11-13"
      },
      {
        "number": 4086,
        "title": "fix(csv): include delete paths in the failed paths column",
        "url": "https://github.com/kubescape/kubescape/pull/4086",
        "date": "2026-10-09"
      },
      {
        "number": 3949,
        "title": "fix(pdf): include image CVEs in combined scan reports",
        "url": "https://github.com/kubescape/kubescape/pull/3949",
        "date": "2026-09-28"
      },
      {
        "number": 3598,
        "title": "refactor: remove deprecated FailedPath from codebase",
        "url": "https://github.com/kubescape/kubescape/pull/3598",
        "date": "2026-08-27"
      },
      {
        "number": 3498,
        "title": "fix: initialize all vulnerability severities with placeholders",
        "url": "https://github.com/kubescape/kubescape/pull/3498",
        "date": "2026-08-24"
      },
      {
        "number": 3435,
        "title": "feat: support downloading all controls when no ID is specified",
        "url": "https://github.com/kubescape/kubescape/pull/3435",
        "date": "2026-08-21"
      },
      {
        "number": 3380,
        "title": "test(httphandler): skip directory permission test on Windows",
        "url": "https://github.com/kubescape/kubescape/pull/3380",
        "date": "2026-08-19"
      },
      {
        "number": 3012,
        "title": "feat: add Azure AKS support to ListEntitiesForPolicies resource mapping",
        "url": "https://github.com/kubescape/kubescape/pull/3012",
        "date": "2026-08-11"
      },
      {
        "number": 2957,
        "title": "chore: remove deprecated SA2WLIDmap from RBAC utils",
        "url": "https://github.com/kubescape/kubescape/pull/2957",
        "date": "2026-08-10"
      },
      {
        "number": 2743,
        "title": "feat: add CSV output format printer for scan results",
        "url": "https://github.com/kubescape/kubescape/pull/2743",
        "date": "2026-08-07"
      },
      {
        "number": 2625,
        "title": "feat: support yaml as an output format",
        "url": "https://github.com/kubescape/kubescape/pull/2625",
        "date": "2026-08-03"
      },
      {
        "number": 2581,
        "title": "feat(scan): support parsing apiVersion in workload identifier",
        "url": "https://github.com/kubescape/kubescape/pull/2581",
        "date": "2026-07-31"
      },
      {
        "number": 2032,
        "title": "fix(core): add warning logs for dropped workloads in local file scans",
        "url": "https://github.com/kubescape/kubescape/pull/2032",
        "date": "2026-05-06"
      },
      {
        "number": 2029,
        "title": "feat(httphandler): support TLS key configuration via env vars",
        "url": "https://github.com/kubescape/kubescape/pull/2029",
        "date": "2026-05-05"
      },
      {
        "number": 2025,
        "title": "test: mock GitHub API calls and restore repository scanner tests",
        "url": "https://github.com/kubescape/kubescape/pull/2025",
        "date": "2026-05-04"
      }
    ]
  },
  {
    "repo": "openstreetmap/iD",
    "repoUrl": "https://github.com/openstreetmap/iD",
    "name": "OpenStreetMap iD",
    "org": "OpenStreetMap",
    "language": "JavaScript",
    "category": "Web & Geo",
    "summary": "Fixed Safari edit-saving failures caused by XHTML namespaces, resolved an async custom background crash, and tightened map validation rules.",
    "prCount": 6,
    "prs": [
      {
        "number": 11974,
        "title": "Fix potential TypeError parsing lane_number in vegbilder.js",
        "url": "https://github.com/openstreetmap/iD/pull/11974",
        "date": "2026-03-09"
      },
      {
        "number": 11964,
        "title": "Fix buggy non-global string replacements",
        "url": "https://github.com/openstreetmap/iD/pull/11964",
        "date": "2026-03-04"
      },
      {
        "number": 11959,
        "title": "Fix buggy non-global string replacements",
        "url": "https://github.com/openstreetmap/iD/pull/11959",
        "date": "2026-03-03"
      },
      {
        "number": 11865,
        "title": "Skip disconnected_way validation for Golf Walking Paths",
        "url": "https://github.com/openstreetmap/iD/pull/11865",
        "date": "2026-03-03"
      },
      {
        "number": 11862,
        "title": "Fix custom background crash due to early source capture",
        "url": "https://github.com/openstreetmap/iD/pull/11862",
        "date": "2026-02-10"
      },
      {
        "number": 11843,
        "title": "Ensure XML elements are created without namespace in JXON",
        "url": "https://github.com/openstreetmap/iD/pull/11843",
        "date": "2026-02-10"
      }
    ]
  },
  {
    "repo": "mofa-org/mofa",
    "repoUrl": "https://github.com/mofa-org/mofa",
    "name": "MoFA",
    "org": "MoFA Org",
    "language": "Rust",
    "category": "AI & Agents",
    "summary": "Implemented local persistent CLI state for agent tracking, added LLM provider tests, and cleaned up scheduler and CLI logic.",
    "prCount": 4,
    "prs": [
      {
        "number": 842,
        "title": "fix: resolve clippy warnings and add tests for LLM providers",
        "url": "https://github.com/mofa-org/mofa/pull/842",
        "date": "2026-03-04"
      },
      {
        "number": 777,
        "title": "fix(scheduler): simplify absolute difference calculation using abs_diff",
        "url": "https://github.com/mofa-org/mofa/pull/777",
        "date": "2026-03-03"
      },
      {
        "number": 768,
        "title": "fix(cli): collapse unnecessarily nested if blocks",
        "url": "https://github.com/mofa-org/mofa/pull/768",
        "date": "2026-03-03"
      },
      {
        "number": 229,
        "title": "feat(cli): implement local persistent state for agent tracking",
        "url": "https://github.com/mofa-org/mofa/pull/229",
        "date": "2026-02-23"
      }
    ]
  },
  {
    "repo": "Coder-s-OG-s/Global_Notes-workspace",
    "repoUrl": "https://github.com/Coder-s-OG-s/Global_Notes-workspace",
    "name": "Global Notes Workspace",
    "org": "Coder-s-OG-s",
    "language": "TypeScript",
    "category": "Web & Geo",
    "summary": "Fixed AI suggestion and flowchart visualization bugs and refined signup UI styling.",
    "prCount": 2,
    "prs": [
      {
        "number": 176,
        "title": "style: update signup page colors to indigo",
        "url": "https://github.com/Coder-s-OG-s/Global_Notes-workspace/pull/176",
        "date": "2026-08-27"
      },
      {
        "number": 175,
        "title": "Fix AI suggest and flowchart visualization bugs",
        "url": "https://github.com/Coder-s-OG-s/Global_Notes-workspace/pull/175",
        "date": "2026-08-27"
      }
    ]
  },
  {
    "repo": "aneek22112007-tech/SocraticRL",
    "repoUrl": "https://github.com/aneek22112007-tech/SocraticRL",
    "name": "SocraticRL",
    "org": "Community",
    "language": "TypeScript",
    "category": "AI & Agents",
    "summary": "Built and shipped the landing page interface for the reinforcement learning project.",
    "prCount": 1,
    "prs": [
      {
        "number": 1,
        "title": "feat: add premium landing page UI",
        "url": "https://github.com/aneek22112007-tech/SocraticRL/pull/1",
        "date": "2026-04-25"
      }
    ]
  },
  {
    "repo": "Apicurio/apicurio-registry",
    "repoUrl": "https://github.com/Apicurio/apicurio-registry",
    "name": "Apicurio Registry",
    "org": "Apicurio",
    "language": "TypeScript",
    "category": "Cloud Native",
    "summary": "Prevented component name collisions when importing schemas in the UI editor.",
    "prCount": 1,
    "prs": [
      {
        "number": 8857,
        "title": "fix(ui-editors): Prevent name collisions when importing components",
        "url": "https://github.com/Apicurio/apicurio-registry/pull/8857",
        "date": "2026-07-28"
      }
    ]
  },
  {
    "repo": "c2siorg/tensormap",
    "repoUrl": "https://github.com/c2siorg/tensormap",
    "name": "TensorMap",
    "org": "C2SI",
    "language": "Python",
    "category": "AI & Agents",
    "summary": "Replaced bare exception handlers in project and data upload services with explicit error handling.",
    "prCount": 1,
    "prs": [
      {
        "number": 183,
        "title": "Fix bare exceptions in project and data upload services",
        "url": "https://github.com/c2siorg/tensormap/pull/183",
        "date": "2026-03-10"
      }
    ]
  },
  {
    "repo": "Coder-s-OG-s/Trajectory-IR",
    "repoUrl": "https://github.com/Coder-s-OG-s/Trajectory-IR",
    "name": "Trajectory-IR",
    "org": "Coder-s-OG-s",
    "language": "Go",
    "category": "AI & Agents",
    "summary": "Hardened CLI argument parsing to reject stray positional export paths and accept flags after the pack path.",
    "prCount": 1,
    "prs": [
      {
        "number": 680,
        "title": "fix(cli): reject positional export paths and accept flags after the pack path",
        "url": "https://github.com/Coder-s-OG-s/Trajectory-IR/pull/680",
        "date": "2026-12-26"
      }
    ]
  },
  {
    "repo": "conda/rattler",
    "repoUrl": "https://github.com/conda/rattler",
    "name": "Conda Rattler",
    "org": "Conda",
    "language": "Rust",
    "category": "Systems",
    "summary": "Resolved a concurrency data race in BarrierCell inside the package gateway.",
    "prCount": 1,
    "prs": [
      {
        "number": 2101,
        "title": "fix(gateway): resolve data race in BarrierCell",
        "url": "https://github.com/conda/rattler/pull/2101",
        "date": "2026-02-24"
      }
    ]
  },
  {
    "repo": "fossgis/3dmr",
    "repoUrl": "https://github.com/fossgis/3dmr",
    "name": "FOSSGIS 3DMR",
    "org": "FOSSGIS",
    "language": "Python",
    "category": "Web & Geo",
    "summary": "Eliminated 500 server errors in the full search API by validating inputs and removing bare except clauses.",
    "prCount": 1,
    "prs": [
      {
        "number": 88,
        "title": "Fix 500 server errors in full search API by validating inputs and replacing bare except clauses",
        "url": "https://github.com/fossgis/3dmr/pull/88",
        "date": "2026-04-11"
      }
    ]
  },
  {
    "repo": "litmuschaos/litmus",
    "repoUrl": "https://github.com/litmuschaos/litmus",
    "name": "LitmusChaos",
    "org": "CNCF",
    "language": "TypeScript",
    "category": "Cloud Native",
    "summary": "Fixed experiment editing so infrastructure details are fetched by ID instead of rendering empty fields.",
    "prCount": 1,
    "prs": [
      {
        "number": 5580,
        "title": "fix(web): fetch infrastructure details by ID during experiment edit to prevent empty field",
        "url": "https://github.com/litmuschaos/litmus/pull/5580",
        "date": "2026-08-25"
      }
    ]
  },
  {
    "repo": "neuroinformatics-unit/movement",
    "repoUrl": "https://github.com/neuroinformatics-unit/movement",
    "name": "Movement",
    "org": "Neuroinformatics Unit",
    "language": "Python",
    "category": "Scientific",
    "summary": "Refactored pose-loading tests to use idiomatic xarray coordinate comparisons.",
    "prCount": 1,
    "prs": [
      {
        "number": 876,
        "title": "Use idiomatic xarray coordinate comparison in `test_load_poses`",
        "url": "https://github.com/neuroinformatics-unit/movement/pull/876",
        "date": "2026-03-09"
      }
    ]
  },
  {
    "repo": "openstreetmap/id-tagging-schema",
    "repoUrl": "https://github.com/openstreetmap/id-tagging-schema",
    "name": "iD Tagging Schema",
    "org": "OpenStreetMap",
    "language": "JSON",
    "category": "Web & Geo",
    "summary": "Improved map preset discoverability by adding art museum search terms to the Museum preset.",
    "prCount": 1,
    "prs": [
      {
        "number": 2073,
        "title": "Add 'art museum' search term to Museum preset",
        "url": "https://github.com/openstreetmap/id-tagging-schema/pull/2073",
        "date": "2026-03-19"
      }
    ]
  },
  {
    "repo": "pipe-cd/pipecd",
    "repoUrl": "https://github.com/pipe-cd/pipecd",
    "name": "PipeCD",
    "org": "CNCF",
    "language": "Go",
    "category": "Cloud Native",
    "summary": "Fixed generated-code validation inside make check for the continuous delivery pipeline.",
    "prCount": 1,
    "prs": [
      {
        "number": 7617,
        "title": "Fix generated-code validation in make check",
        "url": "https://github.com/pipe-cd/pipecd/pull/7617",
        "date": "2026-11-14"
      }
    ]
  },
  {
    "repo": "stdlib-js/stdlib",
    "repoUrl": "https://github.com/stdlib-js/stdlib",
    "name": "stdlib",
    "org": "stdlib-js",
    "language": "JavaScript",
    "category": "Systems",
    "summary": "Resolved JavaScript lint violations across the standard numerical library.",
    "prCount": 1,
    "prs": [
      {
        "number": 10087,
        "title": "chore: fix JavaScript lint errors (issue #10084)",
        "url": "https://github.com/stdlib-js/stdlib/pull/10087",
        "date": "2026-04-10"
      }
    ]
  },
  {
    "repo": "Vaishnavi10706/Food-Tracker",
    "repoUrl": "https://github.com/Vaishnavi10706/Food-Tracker",
    "name": "Food Tracker",
    "org": "Community",
    "language": "CSS",
    "category": "Web & Geo",
    "summary": "Added reusable CSS utility styles for consistent layout spacing and components.",
    "prCount": 1,
    "prs": [
      {
        "number": 2,
        "title": "Feature/css utils",
        "url": "https://github.com/Vaishnavi10706/Food-Tracker/pull/2",
        "date": "2025-11-14"
      }
    ]
  }
]

export const TOTAL_OSS_PRS = OPEN_SOURCE_REPOS.reduce((acc, r) => acc + r.prCount, 0)
export const TOTAL_OSS_REPOS = OPEN_SOURCE_REPOS.length
