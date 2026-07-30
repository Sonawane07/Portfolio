export const SITE = {
  name: 'Darshan Sunil Sonawane',
  shortName: 'Darshan',
  email: 'darshansonawane2012@gmail.com',
  github: 'https://github.com/Sonawane07',
  linkedin: 'https://linkedin.com/in/darshan2012/',
  location: 'Atlanta, GA',
  repoNote: 'Next.js · TypeScript · Tailwind',
};

/** Unified hero: AI/ML + software engineering in one narrative */
export const HERO = {
  headline: 'AI / ML & Software Engineer',
  summary:
    'I focus on software engineering and AI: production APIs, mobile and web apps, and applied ML (RAG, diffusion, and scalable training and inference) with clear metrics and solid engineering practices.',
  skillChips: [
    'Python',
    'PyTorch',
    'TypeScript',
    'React Native',
    'RAG',
    'FastAPI',
    'Django',
    'AWS',
    'Docker',
    'REST APIs',
    'Vector search',
  ],
};

export const RESUMES = [
  { label: 'AI / ML resume (PDF)', path: '/resume-aiml.pdf' },
  { label: 'Software engineering resume (PDF)', path: '/resume-sde.pdf' },
] as const;

export type Experience = {
  company: string;
  role: string;
  location?: string;
  timeframe: string;
  highlights: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    company: 'University at Buffalo',
    role: 'Graduate Research Assistant, ML & deep learning',
    location: 'Buffalo, NY',
    timeframe: 'Jan 2026 to Present',
    highlights: [
      'Built a unified PyTorch experimentation pipeline by consolidating multiple research codebases with consistent preprocessing, training loops, and evaluation.',
      'Worked on diffusion-based reconstruction and optimization from short video clips, emphasizing accuracy, robustness, and reproducible benchmarks.',
      'Standardized mesh and point-cloud workflows so models and ablations could be compared fairly across experiments.',
    ],
  },
  {
    company: 'Qu Social',
    role: 'Full Stack Developer Intern',
    location: 'Buffalo, NY',
    timeframe: 'Jan 2025 to May 2025',
    highlights: [
      'Delivered a React Native app enabling 1K+ users’ live topic-based video chats in a cross-functional team of 5.',
      'Operationalized frontend and backend using React Native, TypeScript, AWS, and MySQL with ConnectyCube API; achieved 85% unit test coverage.',
      'Reduced runtime bugs by 30% via unit tests across authentication, video, and data APIs through collaborative debugging.',
    ],
  },
  {
    company: 'e-stone',
    role: 'Full Stack Developer Intern',
    location: 'Mumbai, India',
    timeframe: 'Jun 2022 to May 2023',
    highlights: [
      'Programmed a cross-platform Flutter app for retailer and wholesaler order management across two user roles.',
      'Implemented real-time Firebase data handling to synchronize orders and updates, improving operational efficiency by 25%.',
      'Built auth, cart, and password recovery features across three core modules; published a technical paper in Equinox.',
    ],
  },
  {
    company: 'Trivia Software',
    role: 'Python Developer Intern',
    location: 'Mumbai, India',
    timeframe: 'Dec 2020 to Mar 2021',
    highlights: [
      'Built a Python application with a SQL backend, reducing retrieval time by 15% through Agile iteration.',
      'Integrated Matplotlib to visualize academic trends, improving analysis efficiency by 50% through collaborative validation.',
      'Resolved performance bottlenecks, improving data reliability by 20% via iterative code reviews.',
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  timeframe: string;
  /** e.g. Full Stack, ML, Data */
  category: string;
  subtitle: string;
  /** Paragraph shown when “View details” is expanded */
  detailDescription: string;
  bullets: string[];
  tech: string[];
  links?: { label: string; href: string }[];
  tags: string[];
  githubUrl?: string;
  heroGradient?: string;
  heroEmoji?: string;
};

export const PROJECTS: Project[] = [
  {
    id: 'contextflow',
    title: 'ContextFlow: AI Meeting Copilot',
    timeframe: '2026',
    category: 'Full Stack / AI',
    subtitle: 'Human-in-the-loop meeting briefs with approval-gated follow-up actions.',
    detailDescription:
      'Polished Next.js meeting productivity MVP that turns focused synthetic context into structured briefs and reviewable follow-up actions. The architecture separates AI providers from repository interfaces, validates model output and API mutations with Zod, and preserves a clear approval boundary with an inspectable audit trail. Demo mode works without credentials, while Supabase, pgvector, Inngest, Claude Code, and MCP artifacts document the path toward production.',
    bullets: [
      'Built a responsive five-page Next.js App Router experience covering meeting preparation, structured brief generation, action review, and decision history.',
      'Designed explicit pending-to-approved or rejected transitions with typed API routes, conflict handling, and audit records so AI suggestions never execute silently.',
      'Implemented deterministic mock and optional server-only Anthropic providers with Zod-validated JSON output, meaningful tests, and GitHub Actions CI.',
    ],
    tech: [
      'Next.js',
      'TypeScript',
      'React',
      'Tailwind CSS',
      'Zod',
      'Anthropic',
      'Supabase',
      'pgvector',
      'Inngest',
      'MCP',
    ],
    tags: ['Full Stack', 'AI', 'GenAI', 'Backend'],
    githubUrl: 'https://github.com/Sonawane07/contextflow-ai-meeting-copilot',
    heroGradient: 'from-lime-500/35 via-emerald-900/45 to-slate-950',
    heroEmoji: '\u{1F9ED}',
  },
  {
    id: 'incident-handoff',
    title: 'Incident Handoff Platform',
    timeframe: '2026',
    category: 'Full Stack · AI',
    subtitle: 'AI-assisted on-call collaboration with async summaries and reliable ingestion.',
    detailDescription:
      'Full-stack incident management platform using FastAPI, React, Supabase, and Redis. Centralizes alerts, timelines, and attachments across incident states for simulated on-call workflows. Includes Celery-based AI summarization with structured JSON outputs, RBAC, idempotent webhooks, and append-only audit logging for traceability.',
    bullets: [
      'Spearheaded a full-stack incident management platform using FastAPI, React, Supabase, and Redis, centralizing alerts, timelines, and attachments across five incident states for 100+ simulated workflows.',
      'Built an asynchronous AI summarization pipeline with Celery workers and structured JSON outputs, cutting responder handoff prep time by 42% with sub-25s p95 draft latency.',
      'Implemented RBAC, idempotent webhook ingestion, and append-only audit logs for 1,000+ synthetic alert payloads, achieving 99.3% processing reliability.',
    ],
    tech: ['FastAPI', 'React', 'Supabase', 'Redis', 'Celery', 'Python'],
    tags: ['Full Stack', 'AI', 'Backend'],
    githubUrl: 'https://github.com/Sonawane07/Incident-handoff',
    heroGradient: 'from-rose-600/35 via-slate-800/50 to-slate-950',
    heroEmoji: '🛟',
  },
  {
    id: 'football-analytics',
    title: 'Football Analytics',
    timeframe: '2025',
    category: 'Data & ML',
    subtitle: 'Match and team analytics with ML models and data-driven insights.',
    detailDescription:
      'End-to-end analytics project exploring football match data: feature engineering, predictive modeling, and visualizations to summarize team performance and trends. Built with Python data tooling and structured for reproducible experiments and clear reporting.',
    bullets: [
      'Engineered features from match statistics to support ranking and outcome-oriented analysis.',
      'Trained and evaluated ML models for team and match-level predictions with clear metrics.',
      'Packaged results into notebooks and visual summaries for quick interpretation.',
    ],
    tech: ['Python', 'Pandas', 'scikit-learn', 'NumPy', 'Matplotlib', 'Jupyter'],
    tags: ['Sports', 'Analytics', 'ML'],
    githubUrl: 'https://github.com/Sonawane07/Football-Analytics',
    heroGradient: 'from-emerald-600/35 via-slate-800/40 to-slate-950',
    heroEmoji: '⚽',
  },
  {
    id: 'autorag',
    title: 'AutoRAG Studio: Multi-Agent RAG Platform',
    timeframe: '2025 to Present',
    category: 'GenAI · Backend',
    subtitle: 'Multi-tenant RAG platform with isolated agents and vector search.',
    detailDescription:
      'Architected a multi-tenant RAG platform supporting isolated AI agents with dedicated vector indexes, API keys, and knowledge bases. Implemented end-to-end pipelines with embeddings, retrieval, and LLM inference, plus a FastAPI orchestration layer and React dashboard for agent lifecycle operations.',
    bullets: [
      'Architected a multi-tenant RAG platform supporting 10+ isolated AI agents with dedicated vector indexes, API keys, and knowledge bases.',
      'Implemented end-to-end RAG pipelines with embeddings, vector similarity search, and LLM inference across three core stages.',
      'Built a FastAPI orchestration layer and React dashboard to manage 5+ agent lifecycle operations (ingestion, querying, automation).',
    ],
    tech: ['Python', 'FastAPI', 'React', 'ChromaDB', 'Django', 'Ollama', 'LocalStack'],
    tags: ['GenAI', 'RAG', 'Backend'],
    heroGradient: 'from-violet-600/40 via-indigo-900/40 to-slate-950',
    heroEmoji: '🤖',
  },
  {
    id: 'portfolio-site',
    title: 'Personal Portfolio Website',
    timeframe: '2026',
    category: 'Full Stack',
    subtitle: 'This site: Next.js, animations, and hosted resume PDFs.',
    detailDescription:
      'Modern portfolio built with Next.js, TypeScript, and Tailwind. Showcases projects with expandable cards, live deployment on Vercel, and downloadable AI/ML and SDE resumes.',
    bullets: [
      'Responsive layout with motion-enhanced sections and project showcase.',
      'Static generation for fast loads; resumes served from /public.',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    tags: ['Web', 'Portfolio'],
    githubUrl: 'https://github.com/Sonawane07/Portfolio',
    heroGradient: 'from-amber-500/35 via-slate-800/50 to-slate-950',
    heroEmoji: '✨',
  },
  {
    id: 'text2image',
    title: 'Text to Image Generation (Stable Diffusion + LoRA)',
    timeframe: 'Jan 2025 to May 2025',
    category: 'Generative AI',
    subtitle: 'Fine-tuned Stable Diffusion v1.5 on CelebA with LoRA for efficient training.',
    detailDescription:
      'Designed a text-conditioned diffusion setup and fine-tuned Stable Diffusion v1.5 with LoRA, cutting trainable parameters and compute cost. Built scalable training with PyTorch DDP across GPUs and benchmarked against transformer baselines for quality metrics.',
    bullets: [
      'Designed a text-conditioned diffusion model and fine-tuned Stable Diffusion v1.5 with LoRA, cutting trainable params 22× and compute cost 75%.',
      'Built an attribute-conditioned synthesis pipeline achieving 85% accuracy with 4× faster convergence using PyTorch DDP across four GPUs.',
      'Benchmarked against BART/T5 baselines and analyzed model behavior via MSE (0.047 vs. 0.165) for real-time 512×512 generation.',
    ],
    tech: ['PyTorch', 'Diffusion Models', 'LoRA', 'DDP', 'CUDA', 'Transformers'],
    tags: ['Generative AI', 'Diffusion', 'Training'],
    githubUrl: 'https://github.com/Sonawane07/Text-to-Image-Generation',
    heroGradient: 'from-fuchsia-600/35 via-purple-900/40 to-slate-950',
    heroEmoji: '🎨',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Web App (Django + AWS)',
    timeframe: '2025',
    category: 'Full Stack · Cloud',
    subtitle: 'Django REST app with payments, auth, and AWS deployment.',
    detailDescription:
      'Full-stack e-commerce platform with 30+ REST endpoints, PayPal integration, email verification, and session-based cart flows. Deployed on AWS with S3, RDS, and Elastic Beanstalk for production uptime and scalability.',
    bullets: [
      'Architected a full-stack Django app with 30+ REST endpoints and coordinated end-to-end feature delivery.',
      'Integrated PayPal payments with 100% transaction validation, email verification, password reset, and session-based cart persistence.',
      'Provisioned AWS infrastructure on S3, RDS, and Elastic Beanstalk for 99.9% uptime and production readiness.',
    ],
    tech: ['Django', 'Python', 'PostgreSQL', 'AWS S3', 'AWS RDS', 'Elastic Beanstalk', 'PayPal'],
    tags: ['Full Stack', 'Backend', 'Cloud'],
    heroGradient: 'from-cyan-600/30 via-slate-800/50 to-slate-950',
    heroEmoji: '🛒',
  },
  {
    id: 'crop-yield',
    title: 'Crop Yield Prediction (ML + Explainability)',
    timeframe: 'Sep 2024 to Nov 2024',
    category: 'ML · Data',
    subtitle: 'Random Forest with engineered features; Flask + batch/real-time pipelines.',
    detailDescription:
      'Developed a Random Forest model with engineered features for yield prediction, plus Flask-based interfaces and pipelines for batch and real-time processing. Extended with Spark/Hadoop where distributed processing was required.',
    bullets: [
      'Developed a Random Forest model achieving 89% accuracy using 15+ engineered features in a 2-person Agile team.',
      'Coordinated a Flask interface plus data pipelines for batch and real-time processing, including Spark/Hadoop for distributed workloads where required.',
      'Presented results across review cycles for food security and agricultural insight stakeholders.',
    ],
    tech: ['Python', 'scikit-learn', 'SHAP', 'Flask', 'Pandas', 'Spark', 'Hadoop'],
    tags: ['ML', 'Backend', 'Data'],
    githubUrl: 'https://github.com/Sonawane07/Crop-Yield-Prediction',
    heroGradient: 'from-lime-600/25 via-slate-800/50 to-slate-950',
    heroEmoji: '🌾',
  },
  {
    id: 'pintos',
    title: 'Pintos Operating System',
    timeframe: '2024',
    category: 'Systems',
    subtitle: 'Kernel scheduling, synchronization, and syscalls in C.',
    detailDescription:
      'Course systems project implementing kernel-level thread scheduling, synchronization primitives, and system call interfaces across Pintos modules. Emphasized correctness under concurrency and validation with extensive tests.',
    bullets: [
      'Engineered kernel-level thread scheduling, synchronization primitives, and system call interfaces across four Pintos modules.',
      'Extended process management and memory handling, improving stability under concurrent workloads by roughly 30%.',
      'Debugged low-level C kernel logic with GDB and validated behavior through 50+ targeted test scenarios.',
    ],
    tech: ['C', 'GDB', 'Kernel', 'Concurrency', 'OS'],
    tags: ['Systems', 'Low-level'],
    heroGradient: 'from-zinc-600/40 via-slate-800/60 to-slate-950',
    heroEmoji: '⚙️',
  },
];

export const EDUCATION = [
  {
    school: 'University at Buffalo, The State University of New York (SUNY)',
    degree: 'M.S. in Computer Science',
    timeframe: 'Aug 2024 to Dec 2025',
    meta: 'Graduated Dec 2025 · GPA: 3.57 / 4.00',
    coursework: ['Algorithms', 'Deep Learning', 'Operating Systems', 'Computer Vision'],
  },
  {
    school: 'University of Mumbai',
    degree: 'B.E. in Electronics and Telecommunication Engineering',
    timeframe: 'Aug 2019 to May 2023',
    meta: 'GPA: 3.36 / 4.00',
    coursework: ['Natural Language Processing', 'Deep Learning', 'Image Processing'],
  },
];

export const CONTACT = {
  blurb:
    "If you're hiring for AI/ML, backend, or full-stack roles, I'd love to connect. Email works best; I reply quickly.",
};

export const ABOUT = {
  paragraphs: [
    "I hold an M.S. in Computer Science from the University at Buffalo and a B.E. in electronics and telecommunication engineering from the University of Mumbai. My focus is software engineering plus AI: shipping reliable products while applying ML where it matters, including GenAI, classical ML, and solid MLOps-style workflows.",
    "I've built multi-tenant RAG platforms and diffusion experiments in PyTorch, and shipped mobile and full-stack software at scale. For example, a React Native app for 1K+ users with strong test coverage on AWS and MySQL.",
    "This portfolio is one narrative: SDE work across APIs, cloud, and mobile, alongside AI projects from RAG and generative models to data pipelines and systems programming.",
  ],
};

export type SkillCategory = { title: string; items: string[] };

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C/C++', 'SQL'],
  },
  {
    title: 'ML & AI',
    items: [
      'PyTorch',
      'TensorFlow',
      'RAG',
      'Diffusion',
      'Transformers',
      'Hugging Face',
      'Embeddings',
      'Vector search',
      'SHAP',
    ],
  },
  {
    title: 'Frontend & mobile',
    items: ['React', 'React Native', 'Flutter', 'HTML/CSS', 'Tailwind'],
  },
  {
    title: 'Backend & APIs',
    items: ['FastAPI', 'Django', 'Django REST', 'Flask', 'Node.js', 'REST'],
  },
  {
    title: 'Data & infra',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'AWS', 'Docker', 'Git', 'CI/CD', 'Kubernetes'],
  },
];
