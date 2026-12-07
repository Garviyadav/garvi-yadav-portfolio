export type ProjectFilter =
  | 'All Projects'
  | 'Artificial Intelligence'
  | 'Full Stack'
  | 'Data Science'
  | 'Cybersecurity'
  | 'Experimental Concepts';

export interface ProjectCaseStudy {
  problemStatement: string;
  proposedSolution: string;
  implementedFunctionalities: string[];
  proposedFunctionalities?: string[];
  systemArchitecture: {
    summary: string;
    layers: { name: string; detail: string }[];
  };
  aiIntegration: string;
  socialOrDomainImpact: string;
  futureDevelopment: string[];
  disclaimer?: string;
}

export interface ProjectItem {
  number: string;
  slug: string;
  name: string;
  category: string;
  filterTags: ProjectFilter[];
  status: string;
  statusTone: 'completed' | 'live' | 'in-development' | 'concept';
  headline: string;
  description: string;
  capabilities: string[];
  capabilitiesHeading: 'Key capabilities' | 'Planned capabilities' | 'Proposed capabilities';
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  highlightNote?: string;
  visualTheme: 'lavender' | 'dark-cyber' | 'financial' | 'saas' | 'agentic' | 'rag';
  caseStudy: ProjectCaseStudy;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  skills: string[];
}

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  architectureTag: string;
  focusAreas: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: 'Internship' | 'Simulation';
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  score: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const PROFILE = {
  firstName: 'GARVI',
  fullName: 'Garvi Yadav',
  roles: ['Software Engineer', 'Full Stack Developer', 'AI Engineer'],
  location: 'Jaipur, India',
  fullLocation: 'Jaipur, Rajasthan, India',
  copyright: '©2026',
  availability: 'Open to global opportunities',
  heroHeadline: 'Building intelligent systems for a better tomorrow.',
  heroSubtext:
    'I bring together software engineering, artificial intelligence and data-driven thinking to build scalable applications that solve real-world problems.',
  githubUrl: 'https://github.com/Garviyadav',
  linkedinUrl: 'https://www.linkedin.com/in/garvi-yadav-118106294/',
  email: 'garviyadav19@gmail.com',
  phone: '+91 94600 01365',
};

export const ABOUT_COPY = {
  headingLine1: 'Curiosity drives me.',
  headingLine2: 'Technology defines my work.',
  paragraphs: [
    'I’m Garvi Yadav, a Full Stack Developer and AI Engineer with a foundation in Computer Science and Engineering.',
    'My work sits at the intersection of software engineering, artificial intelligence and data science—building scalable applications, API integrations, Generative AI systems and predictive analytics.',
    'I believe in learning by building, taking ownership of engineering challenges and shipping resilient systems.',
    'Always curious. Always building. Always evolving.',
  ],
  pillars: [
    {
      index: '01',
      title: 'Full Stack Engineering',
      caption: 'Responsive React / Next.js interfaces paired with FastAPI & Node.js services.',
    },
    {
      index: '02',
      title: 'Artificial Intelligence',
      caption: 'OpenAI & Gemini LLM integration, NLP pipelines, prompt design and validation.',
    },
    {
      index: '03',
      title: 'Data Science',
      caption: 'Time-series forecasting (ARIMA, SARIMA, Prophet) and Scikit-learn modelling.',
    },
    {
      index: '04',
      title: 'Intelligent Automation',
      caption: 'Multi-step agentic workflows and forensic pipelines reducing operational friction.',
    },
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'SDE Intern AI/GenAI',
    organization: 'Adsgrip Consultancy',
    location: 'Jaipur, Rajasthan',
    period: 'July 2026 – December 2026',
    type: 'Internship',
    summary:
      'Integrated an LLM-powered chatbot for Poornima University, Jaipur, using OpenAI GPT APIs, prompt engineering and response validation.',
    highlights: ['OpenAI GPT APIs', 'Prompt Engineering', 'Response Validation', 'Production Integration'],
  },
  {
    role: 'Software Engineering Job Simulation',
    organization: 'Commonwealth Bank',
    location: 'Virtual Engineering Program',
    period: 'Completed Simulation',
    type: 'Simulation',
    summary:
      'Enhanced full-stack application functionality using C#, .NET, MongoDB and React/Redux, with REST API testing, xUnit and Git-based version control.',
    highlights: ['C# & .NET', 'MongoDB', 'React / Redux', 'xUnit & REST API Testing'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'JECRC University',
    degree: 'Bachelor of Technology in Computer Science & Engineering (AI & ML)',
    location: 'Jaipur, Rajasthan',
    period: '2023 – 2027',
    score: 'Percentage: 79%',
  },
  {
    institution: 'Maheshwari Girls Public School',
    degree: 'Senior Secondary & Secondary Education',
    location: 'Jaipur, Rajasthan',
    period: '2021 – 2023',
    score: 'Class 12th: 70.23% · Class 10th: 91.40%',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Software Engineer', issuer: 'HackerRank' },
  { title: 'SQL (Advanced)', issuer: 'HackerRank' },
  { title: 'Machine Learning with Python', issuer: 'IBM' },
  { title: 'Data Visualization with Python', issuer: 'IBM' },
];

export const CORE_SKILLS: SkillCategory[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend Development',
    summary: 'Component-driven interfaces, smooth motion choreography, state orchestration, and responsive web architecture.',
    skills: [
      'React.js',
      'Next.js',
      'JavaScript',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Redux',
      'Framer Motion',
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend Development',
    summary: 'High-throughput service layers, ORM modeling, cryptographic integrity, and RESTful contract design.',
    skills: [
      'Python',
      'Node.js',
      'Express.js',
      'FastAPI',
      'SQLAlchemy',
      'REST APIs',
      'OpenAPI',
      'AES-256 / SHA-256',
      'Backend Integration',
    ],
  },
  {
    id: 'ai',
    index: '03',
    title: 'Artificial Intelligence',
    summary: 'Applied LLM engineering, response validation, multi-step agentic pipelines, and structured prompting.',
    skills: [
      'Generative AI',
      'Agentic AI',
      'Large Language Models',
      'Natural Language Processing',
      'Prompt Engineering',
      'OpenAI APIs',
      'Google Gemini',
      'AI Workflow Automation',
    ],
  },
  {
    id: 'ml',
    index: '04',
    title: 'Machine Learning & Data Science',
    summary: 'Empirical forecasting, supervised modelling, and interactive data exploration.',
    skills: [
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Predictive Modelling',
      'Statistical Forecasting',
      'ARIMA',
      'SARIMA',
      'Prophet',
      'Data Analysis',
      'Plotly',
      'Streamlit',
    ],
  },
  {
    id: 'databases',
    index: '05',
    title: 'Databases & Caching',
    summary: 'Relational schemas, document storage, and in-memory key-value stores for transactional & AI workloads.',
    skills: ['SQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    id: 'tools',
    index: '06',
    title: 'Development Tools & Platforms',
    summary: 'Version control, API verification, terminal tooling, cloud deployment, and developer environments.',
    skills: ['Git', 'GitHub', 'Postman', 'Render', 'Vercel', 'Rich', 'IntelliJ IDEA', 'VS Code'],
  },
];

export const ADDITIONAL_EXPOSURE = {
  title: 'Additional Technical Exposure',
  subtitle: 'Applied during the Commonwealth Bank Software Engineering Job Simulation, kept distinct from core production stack.',
  skills: ['C#', '.NET', 'xUnit testing'],
};

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    slug: 'trace-her-ai',
    name: 'TRACE HER AI',
    category: "Artificial Intelligence / Full Stack Development / Women's Safety",
    filterTags: ['All Projects', 'Artificial Intelligence', 'Full Stack'],
    status: 'Deployed Build & Evidence System',
    statusTone: 'completed',
    headline: 'Intelligence that empowers safety.',
    description:
      "A deployed full stack AI-powered digital safety & evidence intelligence system designed for women's digital safety, enabling cyber harassment detection, AES-256 / SHA-256 secure evidence preservation and automated incident timeline reconstruction.",
    capabilitiesHeading: 'Key capabilities',
    capabilities: [
      'Cyber harassment detection',
      'AES-256 & SHA-256 evidence sealing',
      'Natural language processing',
      'Contextual correlation',
      'Automated incident timeline reconstruction',
      'Reporting & intelligence dossier',
      'AI-assisted safety insights',
    ],
    stack: [
      'Python',
      'FastAPI',
      'Next.js',
      'React.js',
      'TypeScript',
      'NLP',
      'Scikit-learn',
      'SQLAlchemy',
      'AES-256',
      'SHA-256',
    ],
    visualTheme: 'lavender',
    caseStudy: {
      problemStatement:
        "Digital harassment and safety incidents frequently remain fragmented across screenshots, unstructured messages, and disjointed timestamps. Survivors and responders need a trauma-sensitive digital continuity system that preserves cryptographic evidence integrity while reconstructing a clear chronological timeline.",
      proposedSolution:
        'TRACE HER AI pairs a calm, accessible Next.js + TypeScript interface with a FastAPI, SQLAlchemy, NLP, and Scikit-learn analytical core—sealing uploaded records with SHA-256 hashing and AES-256 encryption while extracting timeline signals.',
      implementedFunctionalities: [
        'Full stack digital evidence vault and incident reporting interface built with Next.js, React.js, TypeScript, and Tailwind CSS.',
        'FastAPI + SQLAlchemy backend endpoints for cyber harassment detection, timeline reconstruction, and dossier generation.',
        'NLP & Scikit-learn classification and entity/temporal marker extraction from unstructured incident narratives.',
        'SHA-256 integrity hashing and AES-256 cryptographic protection for preserved evidence records.',
      ],
      proposedFunctionalities: [
        'Cross-incident contextual correlation engine across multi-party or multi-region reports.',
        'Automated escalation workflow hooks for verified legal support networks and institutional responders.',
      ],
      systemArchitecture: {
        summary:
          'Decoupled full stack architecture separating the privacy-first client interface from the Python NLP/ML inference and cryptographic vault service.',
        layers: [
          {
            name: 'Presentation Layer',
            detail: 'Next.js + React.js + TypeScript interface built for clarity under stress.',
          },
          {
            name: 'API & ORM Layer',
            detail: 'FastAPI async REST services backed by SQLAlchemy schema modeling.',
          },
          {
            name: 'NLP & ML Core',
            detail: 'Scikit-learn + NLP pipeline performing harassment classification and timeline extraction.',
          },
          {
            name: 'Cryptographic Vault',
            detail: 'AES-256 encrypted storage paired with SHA-256 tamper-evident sealing.',
          },
        ],
      },
      aiIntegration:
        'Combines Scikit-learn models and natural language processing to detect cyber harassment signals, normalize relative time references, and assemble chronological incident timelines while keeping human review central.',
      socialOrDomainImpact:
        "Lowers cognitive load during high-stress documentation, helps preserve tamper-evident digital evidence, and demonstrates how applied AI can strengthen women's digital safety infrastructure.",
      futureDevelopment: [
        'Zero-knowledge client-side key derivation for multi-device evidence access.',
        'Multilingual regional NLP support (including Hinglish) for broader accessibility across India.',
        'Standardized legal-ready PDF dossier exports with verifiable cryptographic proofs.',
      ],
    },
  },
  {
    number: '02',
    slug: 'packetlook',
    name: 'PacketLook',
    category: 'Cybersecurity / Artificial Intelligence / Network Analysis',
    filterTags: ['All Projects', 'Cybersecurity', 'Artificial Intelligence'],
    status: 'Live Deployment',
    statusTone: 'live',
    headline: 'Understanding what flows beneath the surface.',
    description:
      'A multithreaded network traffic analyzer for real-time packet monitoring, threat detection and CSV/PCAP exports, integrated with the Gemini API for AI-powered network forensics and automated log analysis.',
    capabilitiesHeading: 'Key capabilities',
    capabilities: [
      'Multithreaded real-time packet monitoring',
      'TCP, UDP and ICMP threat detection',
      'Interactive Streamlit monitoring dashboard',
      'CSV and PCAP exports',
      'Gemini API forensic log analysis',
      'Rich CLI & modular processing architecture',
    ],
    stack: ['Python', 'Scapy', 'Rich', 'Streamlit', 'Pandas', 'Gemini API'],
    liveUrl: 'https://packetlook.streamlit.app',
    visualTheme: 'dark-cyber',
    caseStudy: {
      problemStatement:
        'Low-level packet capture tools expose massive raw frame streams that are time-consuming to triage, especially when engineers need rapid protocol visibility alongside readable post-capture threat and forensic interpretation.',
      proposedSolution:
        'PacketLook pairs a multithreaded Python + Scapy + Rich capture engine with an interactive Streamlit + Pandas analytics workspace and Google Gemini API forensic reasoning—enabling real-time monitoring, PCAP/CSV export, and automated log synthesis.',
      implementedFunctionalities: [
        'Multithreaded packet capture and inspection across TCP, UDP, and ICMP protocols using Scapy and Rich.',
        'Interactive Streamlit + Pandas dashboard visualizing protocol distributions, traffic summaries, and CSV upload analysis.',
        'One-click CSV and PCAP export pipeline for offline auditing and reproducible workflows.',
        'Gemini API post-capture forensic analysis module summarizing anomalies, threat indicators, and log behaviour.',
      ],
      systemArchitecture: {
        summary:
          'Modular Python pipeline separating multithreaded packet ingestion, Pandas feature extraction, interactive visualization, and Gemini-assisted forensic synthesis.',
        layers: [
          {
            name: 'Capture & CLI Module',
            detail: 'Multithreaded Scapy sniffer and Rich terminal monitor extracting headers, flags, and ports.',
          },
          {
            name: 'Data Processing Layer',
            detail: 'Pandas aggregation and structured serialization to CSV / PCAP formats.',
          },
          {
            name: 'Telemetry UI',
            detail: 'Streamlit dashboard supporting uploaded CSV logs and interactive traffic exploration.',
          },
          {
            name: 'AI Forensic Layer',
            detail: 'Google Gemini API summarizing capture statistics and highlighting suspicious flow patterns.',
          },
        ],
      },
      aiIntegration:
        'Aggregated packet telemetry and protocol anomalies are formatted into structured forensic prompts for Google Gemini, producing clear post-capture diagnostic summaries without exposing raw sensitive payloads unnecessarily.',
      socialOrDomainImpact:
        'Makes packet-level network observability approachable for developers, security learners, and triage workflows by uniting raw telemetry with contextual AI explanation.',
      futureDevelopment: [
        'Automated signature alerts for anomalous SYN floods and port-scanning bursts.',
        'Geo-IP autonomous system (ASN) mapping for external endpoint attribution.',
        'Session stream reconstruction and TLS handshake metadata inspection.',
      ],
    },
  },
  {
    number: '03',
    slug: 'cryptocurrency-forecasting-dashboard',
    name: 'Cryptocurrency Forecasting Dashboard',
    category: 'Machine Learning / Data Science / Predictive Analytics',
    filterTags: ['All Projects', 'Data Science'],
    status: 'Evaluated Research Build',
    statusTone: 'completed',
    headline: 'Making sense of unpredictable data.',
    description:
      'An interactive cryptocurrency analytics platform using statistical forecasting models to analyse historical market behaviour and generate data-driven price predictions.',
    capabilitiesHeading: 'Key capabilities',
    capabilities: [
      'Cryptocurrency market analysis',
      'Historical data visualisation',
      'ARIMA, SARIMA and Prophet forecasting',
      'Model performance comparison',
      'Interactive financial charts',
      'CSV data export',
    ],
    stack: ['Python', 'CoinGecko API', 'Streamlit', 'Plotly', 'ARIMA', 'SARIMA', 'Prophet'],
    highlightNote:
      'Experimental evaluation result: Prophet achieved a recorded historical Bitcoin forecasting MAPE of 9.22% during project evaluation (not a guarantee of future market accuracy).',
    visualTheme: 'financial',
    caseStudy: {
      problemStatement:
        'Cryptocurrency time series exhibit extreme volatility, regime shifts, and non-stationary trends, making naive trend extrapolation misleading. Analysts need transparent multi-model comparison rather than black-box price claims.',
      proposedSolution:
        'An interactive Python & Streamlit financial analytics workbench pulling market series via the CoinGecko API, plotting interactive Plotly candlestick/line traces, and benchmarking ARIMA, SARIMA, and Prophet side-by-side with explicit error metrics.',
      implementedFunctionalities: [
        'Automated historical market ingestion and normalization via the CoinGecko API.',
        'Interactive Plotly financial visualizations with zoom, hover inspection, and forecast confidence intervals.',
        'Side-by-side execution and error comparison of ARIMA, SARIMA, and Prophet time-series models.',
        'Structured CSV export for historical slices and model forecast outputs.',
      ],
      systemArchitecture: {
        summary:
          'Data ingestion, statistical modelling, and interactive visualization unified inside a reproducible Python analytics pipeline.',
        layers: [
          {
            name: 'Market Data Connector',
            detail: 'CoinGecko REST API client with clean resampling and missing-value handling.',
          },
          {
            name: 'Statistical Modelling Engine',
            detail: 'Parallel fitting and backtesting across ARIMA, SARIMA, and Meta Prophet pipelines.',
          },
          {
            name: 'Evaluation Layer',
            detail: 'Quantitative error tracking (MAPE / RMSE) on historical holdout splits.',
          },
          {
            name: 'Interactive Dashboard',
            detail: 'Streamlit + Plotly financial interface with CSV export controls.',
          },
        ],
      },
      aiIntegration:
        'Applies classical statistical time-series decomposition (ARIMA/SARIMA) alongside additive trend-seasonality modelling (Prophet) to quantify uncertainty bands rather than presenting single-point guesses.',
      socialOrDomainImpact:
        'Demonstrates disciplined empirical evaluation in financial ML: Prophet achieved a recorded historical Bitcoin forecasting MAPE of 9.22% during project evaluation, strictly documented as a historical benchmark rather than financial advice or future certainty.',
      futureDevelopment: [
        'Walk-forward rolling cross-validation across multiple market regimes.',
        'Volatility clustering diagnostics (GARCH) alongside price level forecasts.',
        'On-chain volume and macro sentiment features as exogenous regressors.',
      ],
      disclaimer:
        'The 9.22% Bitcoin forecasting MAPE reflects an experimental evaluation on historical project datasets and does not represent a guarantee of future market accuracy.',
    },
  },
  {
    number: '04',
    slug: 'ai-job-matching-resume-analyzer',
    name: 'AI Job Matching & Résumé Analyzer',
    category: 'Generative AI / NLP / Full Stack Development',
    filterTags: ['All Projects', 'Artificial Intelligence', 'Full Stack'],
    status: 'In Development',
    statusTone: 'in-development',
    headline: 'Connecting talent with opportunity through intelligence.',
    description:
      'An intelligent recruitment platform designed to analyse résumés, compare candidate profiles against job descriptions, identify skill gaps and provide personalised recommendations.',
    capabilitiesHeading: 'Planned capabilities',
    capabilities: [
      'AI-powered résumé analysis',
      'Job description matching',
      'Candidate compatibility scoring',
      'Skill gap identification',
      'Personalised recommendations',
      'Interactive recruitment dashboard',
    ],
    stack: ['React', 'Node.js', 'NLP', 'LLM Integration', 'MongoDB'],
    visualTheme: 'saas',
    caseStudy: {
      problemStatement:
        'Conventional keyword-based Applicant Tracking Systems frequently overlook transferable engineering capabilities while giving candidates zero transparent feedback on why a résumé failed to match a role.',
      proposedSolution:
        'A full stack React + Node.js platform leveraging semantic NLP and LLM reasoning to parse candidate résumés, align competencies against role specifications, calculate transparent compatibility breakdowns, and surface concrete skill-gap recommendations.',
      implementedFunctionalities: [
        'Core React SaaS interface architecture for candidate profile inspection and job-role comparison.',
        'Modular Node.js API scaffolding for résumé text ingestion and structured skill extraction.',
      ],
      proposedFunctionalities: [
        'Semantic embedding alignment between candidate experience bullets and job requirements.',
        'Transparent multi-axis compatibility scoring (Core Stack, Domain Alignment, Seniority Fit).',
        'Actionable résumé tailoring suggestions and learning-path recommendations per skill gap.',
      ],
      systemArchitecture: {
        summary:
          'Modern full stack web architecture pairing a responsive React client with a Node.js orchestration server and LLM/NLP scoring services.',
        layers: [
          {
            name: 'Client Workspace',
            detail: 'React SaaS dashboard displaying candidate cards, match matrices, and skill-gap diagnostics.',
          },
          {
            name: 'Application Backend',
            detail: 'Node.js REST services managing parsing workflows, scoring rules, and persistence.',
          },
          {
            name: 'NLP & LLM Reasoning',
            detail: 'Structured prompt pipelines extracting competencies and explaining gaps with citations.',
          },
          {
            name: 'Persistence Layer',
            detail: 'MongoDB / SQL storage for candidate profiles, role benchmarks, and evaluations.',
          },
        ],
      },
      aiIntegration:
        'Uses structured LLM extraction and semantic NLP comparison to evaluate conceptual skill overlap (e.g., FastAPI experience vs REST microservice requirements) rather than brittle exact-string keyword counting.',
      socialOrDomainImpact:
        'Aims to make technical screening fairer and more transparent for applicants while reducing manual shortlisting overhead for engineering hiring teams.',
      futureDevelopment: [
        'Bias-mitigated blind screening mode obscuring demographic identifiers during initial scoring.',
        'GitHub portfolio and technical project complexity cross-referencing.',
        'Batch candidate ranking workspace for hiring managers.',
      ],
    },
  },
  {
    number: '05',
    slug: 'agentflow-ai',
    name: 'AgentFlow AI',
    category: 'Agentic AI / Experimental Concept',
    filterTags: ['All Projects', 'Artificial Intelligence', 'Experimental Concepts'],
    status: 'Experimental Concept',
    statusTone: 'concept',
    headline: 'Beyond single-task intelligence.',
    description:
      'A conceptual multi-agent automation platform where multiple specialised AI agents collaborate to complete complex workflows across research, document processing and task execution.',
    capabilitiesHeading: 'Proposed capabilities',
    capabilities: [
      'Multi-agent orchestration',
      'Intelligent task delegation',
      'Automated research',
      'Document processing',
      'Workflow execution',
      'Real-time monitoring',
    ],
    stack: ['Python', 'FastAPI', 'React', 'LLM APIs'],
    visualTheme: 'agentic',
    caseStudy: {
      problemStatement:
        'Single-prompt LLM interactions break down on multi-step engineering and analytical workflows that require planning, tool invocation, intermediate verification, and stateful handoffs across distinct sub-tasks.',
      proposedSolution:
        'AgentFlow AI explores a graph-based orchestration paradigm in which specialized agents (Planner, Researcher, Document Synthesizer, Verifier) communicate over typed state transitions with live execution observability.',
      implementedFunctionalities: [
        'Architectural blueprint, agent role taxonomy, and interactive visual workflow interface prototype.',
      ],
      proposedFunctionalities: [
        'Directed acyclic & cyclic task graph execution engine in Python + FastAPI.',
        'Dynamic task delegation and tool-calling sandboxes per specialist agent.',
        'Real-time WebSocket execution log stream and human-in-the-loop approval checkpoints.',
      ],
      systemArchitecture: {
        summary:
          'Conceptual event-driven multi-agent runtime designed for observable, deterministic orchestration over stochastic LLM steps.',
        layers: [
          {
            name: 'Visual Control Plane',
            detail: 'React node-graph canvas showing agent handoffs, token/step budgets, and live logs.',
          },
          {
            name: 'Orchestration Engine',
            detail: 'FastAPI state machine managing agent queues, retries, and shared memory context.',
          },
          {
            name: 'Specialist Agent Pool',
            detail: 'Role-scoped LLM workers for research synthesis, parsing, and output verification.',
          },
        ],
      },
      aiIntegration:
        'Explores structured tool-use contracts, constrained JSON handoffs between agents, and verification loops to catch hallucinations before downstream execution.',
      socialOrDomainImpact:
        'Serves as an architectural exploration into transparent, auditable agentic systems where engineers can inspect every step an autonomous workflow takes.',
      futureDevelopment: [
        'Prototype FastAPI + custom state-machine backend runner.',
        'Deterministic replay and step-level cost/latency profiling.',
        'Pluggable tool adapters for local and cloud APIs.',
      ],
      disclaimer:
        'AgentFlow AI is clearly designated as an experimental architectural concept and interface prototype, not a completed production deployment.',
    },
  },
  {
    number: '06',
    slug: 'documind-ai',
    name: 'DocuMind AI',
    category: 'Generative AI / RAG / Experimental Concept',
    filterTags: ['All Projects', 'Artificial Intelligence', 'Experimental Concepts'],
    status: 'Concept Project',
    statusTone: 'concept',
    headline: 'Transforming documents into conversations.',
    description:
      'A conceptual AI-powered document intelligence platform allowing users to upload documents, ask contextual questions and extract meaningful insights grounded in source passages.',
    capabilitiesHeading: 'Proposed capabilities',
    capabilities: [
      'Document ingestion',
      'Semantic search',
      'Retrieval-Augmented Generation',
      'Context-aware question answering',
      'Document summarisation',
      'Source-based responses',
    ],
    stack: ['Python', 'FastAPI', 'Next.js', 'Vector Databases', 'LLM APIs'],
    visualTheme: 'rag',
    caseStudy: {
      problemStatement:
        'Engineers, researchers, and analysts regularly sift through dense technical specifications, research papers, and reports where conventional Ctrl+F search misses semantic intent and ungrounded chatbots fabricate citations.',
      proposedSolution:
        'DocuMind AI conceptualizes a split-pane Retrieval-Augmented Generation (RAG) workspace that pairs chunk-level vector retrieval with citation-anchored LLM answers and automatic insight extraction.',
      implementedFunctionalities: [
        'UX architecture and split-pane RAG workspace prototype demonstrating source-grounded Q&A.',
      ],
      proposedFunctionalities: [
        'Multi-format document ingestion pipeline (PDF, Markdown, DOCX) with semantic chunking.',
        'Dense vector indexing and hybrid BM25 + semantic re-ranking.',
        'Inline passage citations linking every generated claim directly back to source coordinates.',
      ],
      systemArchitecture: {
        summary:
          'Conceptual RAG architecture combining a Next.js split-pane reader with a FastAPI embedding and retrieval pipeline.',
        layers: [
          {
            name: 'Split-Pane Reader UI',
            detail: 'Next.js workspace pairing document preview highlights with conversational Q&A.',
          },
          {
            name: 'Ingestion & Chunking API',
            detail: 'Python/FastAPI parser splitting documents while preserving section hierarchy.',
          },
          {
            name: 'Vector Retrieval Index',
            detail: 'Semantic embedding search retrieving top-k relevant source chunks with similarity scores.',
          },
          {
            name: 'Grounded Synthesis',
            detail: 'LLM generation constrained strictly to retrieved context with inline source references.',
          },
        ],
      },
      aiIntegration:
        'Focuses on verifiable Retrieval-Augmented Generation: prompt templates enforce strict source attribution and explicit abstention when uploaded documents lack supporting evidence.',
      socialOrDomainImpact:
        'Demonstrates human-centered AI workspace design where verifiable provenance takes priority over ungrounded fluency.',
      futureDevelopment: [
        'Cross-document comparative synthesis across multi-file collections.',
        'Table and technical diagram extraction via multimodal vision-language models.',
        'Automated retrieval precision evaluation.',
      ],
      disclaimer:
        'DocuMind AI is presented strictly as a conceptual RAG project and interactive interface exploration.',
    },
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01',
    title: 'Full Stack Development',
    description:
      'Building responsive, scalable and functional web applications with React.js, Next.js, TypeScript, Framer Motion, backend systems, REST APIs and SQL/NoSQL databases.',
    architectureTag: 'REACT / NEXT.JS / FASTAPI / NODE.JS',
    focusAreas: ['Component Architecture', 'Framer Motion', 'RESTful Systems', 'SQL, MySQL & MongoDB'],
  },
  {
    number: '02',
    title: 'Generative AI Development',
    description:
      'Developing intelligent applications using OpenAI GPT & Google Gemini APIs, prompt engineering, response validation and contextual information processing.',
    architectureTag: 'LLMS / OPENAI / GEMINI / NLP',
    focusAreas: ['Prompt Engineering', 'Response Validation', 'Grounded Synthesis', 'AI Interfaces'],
  },
  {
    number: '03',
    title: 'Agentic AI & Intelligent Automation',
    description:
      'Exploring and developing multi-step AI workflows that automate repetitive tasks, coordinate intelligent agents and orchestrate structured reasoning across tools.',
    architectureTag: 'MULTI-AGENT / WORKFLOW AUTOMATION',
    focusAreas: ['Task Delegation', 'Tool Orchestration', 'Execution Telemetry', 'Human-in-the-Loop'],
  },
  {
    number: '04',
    title: 'Machine Learning & Data Science',
    description:
      'Designing analytical pipelines, Scikit-learn models, statistical forecasting (ARIMA, SARIMA, Prophet) and interactive Plotly/Streamlit visualisations.',
    architectureTag: 'SCIKIT-LEARN / PANDAS / PROPHET / PLOTLY',
    focusAreas: ['Time-Series Forecasting', 'Predictive Modelling', 'Backtesting', 'Visual Analytics'],
  },
  {
    number: '05',
    title: 'API Architecture & Backend Integration',
    description:
      'Engineering clean, modular backend services with FastAPI, SQLAlchemy, Express.js and Redis caching that bridge databases, external APIs and AI inference engines.',
    architectureTag: 'FASTAPI / SQLALCHEMY / REDIS / OPENAPI',
    focusAreas: ['Endpoint Contracts', 'Data Serialization', 'Cryptographic Sealing', 'Modular Services'],
  },
  {
    number: '06',
    title: 'Cybersecurity & Network Intelligence',
    description:
      'Combining multithreaded Scapy packet inspection with Gemini AI post-capture forensic analysis to surface traffic patterns, threats and actionable diagnostics.',
    architectureTag: 'SCAPY / PACKET FORENSICS / STREAMLIT',
    focusAreas: ['TCP/UDP/ICMP Parsing', 'PCAP & CSV Exports', 'Threat Detection', 'AI Forensics'],
  },
];
