/**
 * Centralized site data.
 * Update content here — components pull from this single source of truth.
 */

/* ─── Color Palette ─── */
export const palette = {
  oldRose: "#d88c9a",
  softApricot: "#f2d0a9",
  almondCream: "#f1e3d3",
  mutedTeal: "#99c1b9",
  softPeriwinkle: "#8e7dbe",
  darkPlum: "#2a2438",
} as const;

export const accentColors = [
  palette.oldRose,
  palette.softApricot,
  palette.mutedTeal,
  palette.softPeriwinkle,
] as const;

/* ─── Navigation ─── */
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Research", href: "#research" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

/* ─── Hero ─── */
export const hero = {
  subtitle: "Software Engineer",
  heading: {
    line1: "Building software",
    line2: "that makes a",
    line3: "difference",
  },
  description:
    "Software Engineer with experience across full-stack development, ML microservices, and mechanical engineering. Passionate about building robust backend systems, data pipelines, and AI-driven tools.",
  techStack: ["Python", "FastAPI", "React", "TypeScript", "SQL", "Azure", "Docker", "PyTorch"],
} as const;

/* ─── Skills ─── */
export type Skill = {
  icon: string;
  label: string;
  items: string;
  color: string;
};

export const skills: Skill[] = [
  { icon: "Code", label: "Frontend", items: "React, Next.js, TypeScript, Vue", color: palette.oldRose },
  { icon: "Database", label: "Backend", items: "Node.js, Go, Python, Rust", color: palette.softPeriwinkle },
  { icon: "Cloud", label: "Cloud", items: "AWS, GCP, Docker, Kubernetes", color: palette.mutedTeal },
  { icon: "Brain", label: "ML/AI", items: "PyTorch, TensorFlow, scikit-learn", color: palette.softApricot },
];

/* ─── About ─── */
export const about = {
  bio: [
    "> Software Engineer in Minneapolis with an M.S. in Computer Science and 5+ years of engineering experience, I specialize in designing and delivering full-stack solutions across complex, cross-disciplinary systems.",
    "> My expertise spans building scalable APIs with Python, cloud native applications, machine learning, end-to-end data pipelines, and AI-driven solutions.",
  ],
};

/* ─── Education ─── */
export type Education = {
  degree: string;
  school: string;
  period: string;
  gpa: string;
  focus: string;
  courses: string[];
  achievements: string[];
  color: string;
};

export const education: Education[] = [
  {
    degree: "Masters of Science Computer Science",
    school: "Georgia Institute of Technology",
    period: "2022 - 2025",
    gpa: "3.40",
    focus: "Specialization in Computing Systems & ML",
    courses: [
      "Natural Language Processing",
      "Reinforcement Learning",
      "Machine Learning",
      "Computer Vision",
      "Graduate Algorithms",
      "Operating Systems",
      "Artificial Intelligence"
    ],
    achievements: [],
    color: palette.softPeriwinkle,
  },
  {
    degree: "Honors Bachelors of Science Mechanical Engineering",
    school: "Marquette University",
    period: "2016 - 2020",
    gpa: "3.66",
    focus: "Mechanical Engineering",
    courses: [
      "Thermodynamics",
      "Fluid Mechanics",
      "Heat Transfer",
      "Statics",
      "Dynamics",
      "Materials Science",
      "Mechanical Design",
      "Control Systems",
      "Manufacturing Processes",
      "Engineering Economics",
      "Engineering Ethics",
      "Technical Communication",
      "Calculus I-III",
      "Differential Equations",
    ],
    achievements: ["Dean's List (4x)", "Cum Laude"],
    color: palette.mutedTeal,
  },
];

/* ─── Research ─── */
export type Paper = {
  title: string;
  venue: string;
  authors: string[];
  abstract: string;
  tags: string[];
  color: string;
};

export const papers: Paper[] = [
  {
    title: "Efficient Federated Learning with Gradient Compression in Heterogeneous Networks",
    venue: "NeurIPS 2023",
    authors: ["Alex Chen", "J. Smith", "R. Kumar"],
    abstract:
      "We propose a novel gradient compression technique that reduces communication overhead by 87% while maintaining model accuracy within 0.3% of the uncompressed baseline.",
    tags: ["Federated Learning", "Distributed Systems", "Optimization"],
    color: palette.oldRose,
  },
  {
    title: "Adaptive Consistency Protocols for Geo-Distributed Databases",
    venue: "SOSP 2022",
    authors: ["Alex Chen", "M. Johnson"],
    abstract:
      "A new consistency protocol that dynamically adjusts between strong and eventual consistency based on workload characteristics, achieving 2.4x throughput improvement.",
    tags: ["Distributed Databases", "Consistency", "Systems"],
    color: palette.softPeriwinkle,
  },
  {
    title: "Real-Time Anomaly Detection in Streaming Data using Transformer Architectures",
    venue: "ICML 2022 Workshop",
    authors: ["Alex Chen", "P. Williams", "S. Lee"],
    abstract:
      "Applying transformer-based models to streaming anomaly detection, achieving state-of-the-art results on three benchmark datasets with sub-millisecond latency.",
    tags: ["Machine Learning", "Anomaly Detection", "Transformers"],
    color: palette.mutedTeal,
  },
];

export const researchStats = [
  { val: "3", label: "PAPERS" },
  { val: "2", label: "TOP VENUES" },
  { val: "87%", label: "BEST IMPROVEMENT" },
];

/* ─── Work Experience ─── */
export type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  tech: string[];
  color: string;
};

export const experience: Job[] = [
  {
    company: "CommandLink",
    role: "Software Engineer",
    period: "Jan 2024 - Present",
    location: "Remote",
    description:
      "Architected backend services and integration pipelines utilizing FastAPI, Azure, and LLMs.",
    highlights: [
      "Architected and implemented backend for a Knowledge Base with AI-driven semantic search via FastAPI and Azure Cosmos DB",
      "Designed a categorization/taxonomy system reducing search time by over 50%",
      "Reduced request latency by up to 90% by implementing caching and optimizing data models",
      "Built a FastAPI-based AI microservice providing chat, JSON parsing, transcription, and sentiment analysis",
      "Developed an integration service connecting to ServiceNow and Jira, cutting ticket maintenance by 50%",
    ],
    tech: ["Python", "FastAPI", "Azure Cosmos DB", "PHP", "RabbitMQ"],
    color: palette.softPeriwinkle,
  },
  {
    company: "Rivian",
    role: "Mechanical Engineer II",
    period: "Feb 2023 - June 2023",
    location: "Irvine, CA",
    description:
      "Designed production parts for Rivian's commercial vehicle platform.",
    highlights: [
      "Designed over 40 production parts using CATIA V6",
      "Identified opportunities for cost reduction, realizing over $3 of savings per vehicle with an additional $30 expected",
    ],
    tech: ["CATIA V6"],
    color: palette.oldRose,
  },
  {
    company: "Rivian",
    role: "Data Scientist",
    period: "Sep 2022 - Jan 2023",
    location: "Irvine, CA",
    description:
      "Developed an internal analytics dashboard.",
    highlights: [
      "Developed a mass analytics dashboard analyzing 8M+ data points across five KPIs",
      "Visualized performance vs. targets and flagged anomalies to inform decision-making",
    ],
    tech: ["Tableau", "SQL", "Python", "Pandas"],
    color: palette.mutedTeal,
  },
  {
    company: "Rivian",
    role: "Crash Safety CAE & CAD Engineer",
    period: "Feb 2022 - Sep 2022",
    location: "Irvine, CA & Remote",
    description:
      "Lead simulation work and engineered prototype components.",
    highlights: [
      "Lead simulation work for the FMVSS 214s test case",
      "Engineered prototype door handle optimized for cost, performance, and simplified sensing",
    ],
    tech: ["CATIA V6", "CAE"],
    color: palette.softApricot,
  },
  {
    company: "Rivian",
    role: "Controls Engineer",
    period: "June 2021 - Sep 2021",
    location: "Normal, IL",
    description:
      "Developed tracking systems for assembly lines.",
    highlights: [
      "Developed PLC/SQL/Python system tracking 100+ assembly stations",
      "Detected assembly faults and reduced vehicle downtime",
    ],
    tech: ["Python", "SQL", "PLC"],
    color: palette.softPeriwinkle,
  },
];

/* ─── Projects ─── */
export type Project = {
  name: string;
  description: string;
  tech: string[];
  stars: number;
  forks: number;
  github: string;
  demo?: string;
  color: string;
};

export const projects: Project[] = [
  {
    name: "DistroCache",
    description:
      "A distributed in-memory caching layer built in Rust with consistent hashing, automatic failover, and sub-millisecond read latency.",
    tech: ["Rust", "Tokio", "Redis Protocol"],
    stars: 1240,
    forks: 89,
    github: "#",
    demo: "#",
    color: palette.oldRose,
  },
  {
    name: "MLPipe",
    description:
      "End-to-end ML pipeline orchestration tool with DAG visualization, experiment tracking, and one-click deployment to Kubernetes.",
    tech: ["Python", "React", "FastAPI", "K8s"],
    stars: 870,
    forks: 134,
    github: "#",
    demo: "#",
    color: palette.softPeriwinkle,
  },
  {
    name: "SyncBoard",
    description:
      "Real-time collaborative whiteboard with CRDT-based conflict resolution, supporting thousands of concurrent users with <50ms sync latency.",
    tech: ["TypeScript", "WebSocket", "Canvas", "Y.js"],
    stars: 2100,
    forks: 215,
    github: "#",
    demo: "#",
    color: palette.mutedTeal,
  },
  {
    name: "QueryLens",
    description:
      "SQL query analyzer and optimizer that provides visual execution plans, index suggestions, and performance profiling for PostgreSQL.",
    tech: ["Go", "PostgreSQL", "React", "D3.js"],
    stars: 560,
    forks: 42,
    github: "#",
    color: palette.softApricot,
  },
  {
    name: "NetSim",
    description:
      "Network protocol simulator for educational purposes. Visualizes TCP, UDP, HTTP/2, and QUIC in an interactive browser environment.",
    tech: ["TypeScript", "WebAssembly", "Canvas"],
    stars: 430,
    forks: 67,
    github: "#",
    demo: "#",
    color: palette.oldRose,
  },
  {
    name: "ConfigForge",
    description:
      "Type-safe configuration management library with hot reloading, environment variable interpolation, and schema validation.",
    tech: ["Go", "YAML", "JSON Schema"],
    stars: 310,
    forks: 28,
    github: "#",
    color: palette.softPeriwinkle,
  },
];

/* ─── Contact ─── */
export const contactInfo = [
  { icon: "Mail", label: "Email", value: "mattdelage9@gmail.com", href: "mailto:mattdelage9@gmail.com", color: palette.oldRose },
  { icon: "MapPin", label: "Location", value: "Rochester, NY", color: palette.mutedTeal },
  { icon: "Phone", label: "Phone", value: "952.232.7877", href: "tel:9522327877", color: palette.softPeriwinkle },
];

export const socialLinks = [
  { icon: "Github", href: "https://github.gatech.edu/mdelage6", color: palette.softPeriwinkle },
  { icon: "Linkedin", href: "https://linkedin.com/in/matt-delage/", color: palette.mutedTeal },
];

export const contactStats = [
  { value: "3+", label: "YEARS", color: palette.softPeriwinkle },
  { value: "8", label: "ROLES", color: palette.oldRose },
  { value: "2", label: "DEGREES", color: palette.mutedTeal },
];
