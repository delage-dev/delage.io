/**
 * Centralized site data.
 * Update content here — components pull from this single source of truth.
 */

/* ─── Color Palette ─── */
export const palette = {
  oldRose: "#d88c9a",
  softApricot: "#c4956a",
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
  { label: "Work", href: "#work" },
  { label: "Education", href: "#education" },
  { label: "Coursework", href: "/coursework" },
] as const;

/* ─── Hero ─── */
export const hero = {
  // subtitle: "Software Engineer",
  heading: {
    line1: "Lead. Build. Ship.",
    // line2: "Build.",
    // line3: "Ship.",
  },
  description:
    "I build intelligent systems—combining AI, scalable backend architecture, and creative engineering to turn ideas into real software.",
  techStack: ["Python", "FastAPI", "SQL", "Azure", "Docker", "PyTorch", "React", "TypeScript",],
} as const;

/* ─── Skills ─── */
export type Skill = {
  icon: string;
  label: string;
  items: string;
  color: string;
};

export const skills: Skill[] = [
  { icon: "Database", label: "Backend", items: "Python, FastAPI, Node.js", color: palette.softPeriwinkle },
  { icon: "Cloud", label: "Cloud", items: "Azure, GCP, Docker", color: palette.mutedTeal },
  { icon: "Brain", label: "ML/AI", items: "PyTorch, scikit-learn", color: palette.softApricot },
  { icon: "Code", label: "Frontend", items: "React, Next.js, TypeScript", color: palette.oldRose },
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
    focus: "Specialization in AI & ML",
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

export const papers: Paper[] = [];

export const researchStats = [
  { val: "0", label: "PAPERS" },
  { val: "0", label: "TOP VENUES" },
  { val: "0%", label: "BEST IMPROVEMENT" },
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
      "Lead software team of 6 engineers through the full software development lifecycle for 5 simultaneous projects",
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
    period: "June 2022 - Sep 2022",
    location: "Irvine, CA & Remote",
    description:
      "Lead simulation work.",
    highlights: [
      "Lead simulation work for the FMVSS 214s test case",
    ],
    tech: ["CATIA V6", "CAE"],
    color: palette.softApricot,
  },
  {
    company: "Rivian",
    role: "Mechanisms Design Engineer",
    period: "Feb 2022 - May 2022",
    location: "Irvine, CA & Remote",
    description:
      "Engineered prototype components.",
    highlights: [
      "Engineered prototype door handle optimized for cost, performance, and simplified sensing",
    ],
    tech: ["CATIA V6", "CAE"],
    color: palette.softApricot,
  },
  {
    company: "Rivian",
    role: "Crash Test Engineer",
    period: "Oct 2021 - Jan 2022",
    location: "Buffalo, NY",
    description:
      "Lead crash test operations.",
    highlights: [
      "Managed 19 full vehicle crash tests across 10+ test modes, supporting IIHS Top Safety Pick certification.",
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
  {
    company: "Rivian",
    role: "Mechanical Engineer",
    period: "June 2021 - Sep 2021",
    location: "Remote",
    description:
      "Design and release engineer for production parts.",
    highlights: [
      "Owned design of 30 interior parts for Rivian's commercial vehicle platform using CATIA V6",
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

export const projects: Project[] = [];

/* ─── Contact ─── */
export const contactInfo = [
  { icon: "Mail", label: "Email", value: "m@delage.io", href: "mailto:m@delage.io", color: palette.oldRose },
  { icon: "MapPin", label: "Location", value: "Minneapolis, MN", color: palette.mutedTeal },
  { icon: "Phone", label: "Phone", value: "952.232.7877", href: "tel:9522327877", color: palette.softPeriwinkle },
];

export const socialLinks = [
  { icon: "Github", href: "https://github.com/delage-dev", color: palette.softPeriwinkle },
  { icon: "Linkedin", href: "https://linkedin.com/in/matt-delage/", color: palette.mutedTeal },
];

export const contactStats = [
  { value: "5+", label: "YEARS", color: palette.softPeriwinkle },
  { value: "3", label: "INDUSTRIES", color: palette.oldRose },
  { value: "2", label: "DEGREES", color: palette.mutedTeal },
];

/* ─── Coursework ─── */
export type CourseProject = {
  name: string;
  description: string;
  technicalDetails: string[];
  outcome: string;
  image?: { src: string; alt: string; caption: string };
};

export type Course = {
  id: string;
  code: string;
  name: string;
  semester: string;
  color: string;
  description: string;
  objectives: string[];
  topics: string[];
  projects: CourseProject[];
  ongoing?: boolean;
};

export const coursework: Course[] = [
  {
    id: "cs8903",
    code: "CS 8903",
    name: "Special Problems: Fossil Vertebrae Classification",
    semester: "Spring 2026",
    color: palette.oldRose,
    ongoing: true,
    description:
      "Contributed to a research collaboration between Georgia Tech and the University of Florida, classifying lizard vertebrae fossils by species and spinal position using a neural shape model autoencoder. The pipeline encodes 3D vertebrae meshes into latent vectors, applies NCA metric learning, and runs supervised classifiers on the transformed embeddings.",
    objectives: [
      "Develop a classification pipeline for 3D biological specimens using deep learning on mesh data",
      "Apply metric learning (NCA, LMNN) to optimize latent spaces for taxonomic discrimination",
      "Build multi-output classifiers that predict both species and spinal position simultaneously",
      "Design evaluation metrics grounded in biological reality, including taxonomic hierarchy loss",
    ],
    topics: ["3D Mesh Processing", "Metric Learning", "Neural Shape Models", "Dimensionality Reduction", "Multi-Output Classification", "Deep Learning", "Machine Learning"],
    projects: [],
  },
  {
    id: "cs6515",
    code: "CS 6515",
    name: "Graduate Algorithms",
    semester: "Spring 2025",
    color: palette.oldRose,
    description:
      "Rigorous study of algorithm design paradigms: divide and conquer, dynamic programming, graph algorithms, NP-completeness, and linear programming. Heavy emphasis on proofs of correctness and runtime analysis. The course forced a level of mathematical precision that sharpened how I reason about code complexity.",
    objectives: [
      "Master the Master Theorem and recurrence analysis for characterizing divide-and-conquer complexity",
      "Design dynamic programming solutions with formal subproblem definitions and correctness proofs",
      "Prove NP-completeness via polynomial reductions between known NP-complete problems",
      "Apply graph algorithms (shortest paths, max flow, MST) with formal runtime and correctness analysis",
    ],
    topics: ["Dynamic Programming", "Divide & Conquer", "Graph Algorithms", "NP-Completeness", "Linear Programming"],
    projects: [
      {
        name: "Dynamic Programming Problem Sets",
        description:
          "Solved extensive problem sets covering LIS, LCS, Knapsack variants (0/1, unbounded, fractional), Chain Matrix Multiplication, String Edit Distance, and the Travelling Salesman Problem with bitmask DP. Each solution required a formal subproblem definition, recurrence relation, base cases, and runtime analysis.",
        technicalDetails: [
          "Bitmask DP for TSP: O(2^n * n^2) with state = (visited set, current city)",
          "Chain Matrix Multiply: optimal parenthesization minimizing scalar multiplications",
          "Edit distance with backtrace for alignment reconstruction",
          "Knapsack variant selection based on problem constraints (with/without repetition, fractional)",
        ],
        outcome: "Developed a systematic framework for recognizing DP patterns: identify subproblems, write the recurrence, prove optimality, and analyze complexity",
      },
      {
        name: "NP-Completeness Reductions",
        description:
          "Proved NP-completeness for several problems via polynomial-time reductions from known NP-complete problems. The exercises involved constructing gadgets that map instances of one problem (e.g., 3-SAT) to instances of another (e.g., Independent Set), with formal proofs of correctness in both directions.",
        technicalDetails: [
          "Reduction from 3-SAT to Independent Set using variable and clause gadgets",
          "Reduction from Vertex Cover to Set Cover for approximation algorithm analysis",
          "Formal proof structure: polynomial-time construction + forward direction + reverse direction",
          "Practical implications: understanding when to reach for approximation vs. exact algorithms",
        ],
        outcome: "Mastered the reduction technique and can now quickly identify when a problem is likely NP-hard based on structural similarity to known hard problems",
      },
    ],
  },
  {
    id: "cs7642",
    code: "CS 7642",
    name: "Reinforcement Learning",
    semester: "Fall 2024",
    color: palette.mutedTeal,
    description:
      "From continuous control to multi-agent cooperation to real-world autonomous racing. Progressed through deep RL architectures (DDPG, PPO, MAPPO), learning that reward function design matters more than network architecture.",
    objectives: [
      "Build deep RL agents for continuous action spaces using actor-critic architectures",
      "Design multi-agent RL systems with centralized training and decentralized execution",
      "Apply iterative reward shaping and hyperparameter tuning under real-world resource constraints",
      "Evaluate and compare RL algorithms across environments of increasing complexity",
    ],
    topics: ["DDPG", "PPO", "MAPPO", "Multi-Agent RL", "Reward Shaping", "Actor-Critic", "AWS DeepRacer"],
    projects: [
      {
        name: "DDPG Lunar Lander",
        description:
          "Implemented Deep Deterministic Policy Gradient to land a spacecraft with continuous thrust and rotation controls. Built actor-critic networks with soft target updates and a 1M-sample replay buffer. A two-phase hyperparameter grid search over learning rates, batch sizes, and discount factors identified the optimal configuration.",
        technicalDetails: [
          "Actor network mapping states to continuous actions with critic estimating Q-values for state-action pairs",
          "Experience replay buffer (1M capacity) with Gaussian exploration noise replacing Ornstein-Uhlenbeck",
          "Two-phase grid search: coarse sweep narrowing to fine-grained tuning around best parameters",
          "Soft target updates (tau = 0.001) for stable training convergence",
        ],
        outcome: "Achieved peak reward of ~250 at episode 1848 -- the agent learned smooth landings but occasionally kept thrusters running post-touchdown",
        image: { src: "/coursework/rl_lunar_lander.gif", alt: "DDPG agent landing on the moon", caption: "Trained DDPG agent executing a controlled landing with continuous thrust and rotation" },
      },
      {
        name: "Multi-Agent Overcooked (MAPPO)",
        description:
          "Trained two cooperative agents to cook and serve soups in the Overcooked environment. After DDPG failed (wrong for discrete actions) and COMA produced poor results, MAPPO with centralized training and decentralized execution succeeded. Tested across three layouts of increasing coordination difficulty.",
        technicalDetails: [
          "MAPPO with centralized value function and decentralized policy networks per agent",
          "Generalized Advantage Estimation (GAE) with entropy bonus to maintain exploration",
          "Three layouts tested: cramped room, asymmetric advantages, and forced coordination",
          "Emergent role specialization: agents naturally divided labor in asymmetric layouts",
        ],
        outcome: "MAPPO solved cramped room (11 soups/episode) and asymmetric advantages, but forced coordination remained unsolved (max 1 soup/episode)",
        image: { src: "/coursework/rl_overcooked.gif", alt: "Two agents cooperating in Overcooked", caption: "MAPPO agents coordinating soup preparation and delivery in the cramped room layout" },
      },
      {
        name: "AWS DeepRacer (PPO)",
        description:
          "Trained autonomous racing agents using PPO on AWS DeepRacer under a $50 credit budget. Iterated through 9+ reward function designs across Time Trial, Object Avoidance, and Head-to-Head race types. Rewarding speed and progress while penalizing zig-zagging produced the fastest laps.",
        technicalDetails: [
          "PPO with iterative reward function redesign: speed bonus, progress incentive, zig-zag penalty, centering reward",
          "Cross-environment transfer: Time Trial model evaluated on unseen track without retraining",
          "Action-path visualizations mapping steering angle and throttle onto track coordinates",
          "Budget-constrained experimentation requiring efficient use of cloud training time",
        ],
        outcome: "Best model (V9) achieved 4% faster laps than baseline; Object Avoidance V6 completed with zero collisions and zero off-tracks",
        image: { src: "/coursework/rl_deepracer.gif", alt: "DeepRacer autonomous racing", caption: "PPO-trained agent navigating the track -- balancing speed, centering, and smooth steering" },
      },
    ],
  },
  {
    id: "cs7650",
    code: "CS 7650",
    name: "Natural Language Processing",
    semester: "Summer 2024",
    color: palette.softPeriwinkle,
    description:
      "Focused on neural approaches to NLP, from text classification and language modeling to distributional semantics. Assignments were entirely code-driven using PyTorch -- building models from scratch rather than relying on pre-built frameworks.",
    objectives: [
      "Build neural NLP models from scratch in PyTorch, understanding every layer and training step",
      "Implement and compare language modeling approaches including n-gram, RNN, and transformer-based architectures",
      "Apply distributional semantics to learn word embeddings and evaluate their quality",
      "Critically analyze NLP research papers for methodology, reproducibility, and impact",
    ],
    topics: ["Neural Networks", "Text Classification", "Language Modeling", "Distributional Semantics", "PyTorch", "Attention"],
    projects: [
      {
        name: "Neural Text Classification Pipeline",
        description:
          "Built text classification models from scratch in PyTorch, progressing from bag-of-words baselines to recurrent and attention-based architectures. Implemented custom data loaders, training loops, and evaluation pipelines without using high-level NLP frameworks.",
        technicalDetails: [
          "Custom PyTorch Dataset and DataLoader with dynamic batching and padding",
          "Bag-of-words, LSTM, and attention-based classifier architectures",
          "Training loop with gradient clipping, learning rate scheduling, and early stopping",
          "Evaluation with precision, recall, F1, and per-class confusion analysis",
        ],
        outcome: "Attention-based model outperformed LSTM baseline by 4% F1, demonstrating the value of learned attention over fixed-length hidden states",
      },
      {
        name: "Language Modeling & Distributional Semantics",
        description:
          "Implemented language models from n-gram statistics to neural sequence models, and built word embedding models capturing distributional semantics. The mini-project combined these components into a novel NLP pipeline built entirely from scratch.",
        technicalDetails: [
          "N-gram language model with Kneser-Ney smoothing for probability estimation",
          "Neural language model with learned embeddings and sequence prediction",
          "Word2Vec-style distributional semantics with cosine similarity evaluation",
          "Critical review of a recent NLP conference paper analyzing methodology and reproducibility",
        ],
        outcome: "Developed deep understanding of how language models capture statistical patterns and how embedding spaces encode semantic relationships",
      },
    ],
  },
  {
    id: "cs7641",
    code: "CS 7641",
    name: "Machine Learning",
    semester: "Spring 2024",
    color: palette.oldRose,
    description:
      "Comprehensive tour of supervised, unsupervised, and reinforcement learning fundamentals. Each assignment was a deep-dive experiment comparing algorithms on real datasets -- not just implementing them, but understanding when and why they succeed or fail.",
    objectives: [
      "Compare supervised learners (decision trees, neural networks, boosting, SVMs, KNN) on real datasets with rigorous evaluation",
      "Implement and benchmark randomized optimization algorithms on combinatorial and continuous problems",
      "Apply dimensionality reduction (PCA, ICA, random projections) and evaluate downstream clustering quality",
      "Build MDP solvers and RL agents, comparing value iteration, policy iteration, and Q-learning",
    ],
    topics: ["Supervised Learning", "Unsupervised Learning", "Randomized Optimization", "Dimensionality Reduction", "Clustering", "Neural Networks"],
    projects: [
      {
        name: "Supervised Learning Showdown",
        description:
          "Compared five supervised learning algorithms (Decision Trees, Neural Networks, Boosted Trees, SVMs, KNN) on two real-world datasets. Generated learning curves, validation curves, and confusion matrices for each learner, analyzing bias-variance tradeoffs and computational cost.",
        technicalDetails: [
          "Learning curve analysis showing train vs. cross-validation accuracy as training size grows",
          "Hyperparameter tuning with grid search and cross-validation for each algorithm",
          "Confusion matrix heatmaps revealing per-class classification patterns",
          "Wall-clock timing comparison across algorithms and dataset sizes",
        ],
        outcome: "Neural networks achieved highest accuracy but boosted trees offered the best accuracy-to-training-time ratio",
        image: { src: "/coursework/ml_learning_curve.png", alt: "Neural network learning curve", caption: "Train vs. cross-validation learning curve revealing overfitting as model capacity grows" },
      },
      {
        name: "Randomized Optimization",
        description:
          "Implemented and compared four randomized optimization algorithms (Simulated Annealing, Genetic Algorithms, Randomized Hill Climbing, MIMIC) on three benchmark problems: N-Queens, Four Peaks, and neural network weight optimization. Each algorithm was systematically tuned and evaluated on fitness convergence.",
        technicalDetails: [
          "Simulated Annealing with geometric cooling schedule and restart strategies",
          "Genetic Algorithm with tournament selection, crossover, and mutation operators",
          "MIMIC (Mutual-Information-Maximizing Input Clustering) for structure-exploiting optimization",
          "Fitness vs. iteration curves across multiple problem sizes for scaling analysis",
        ],
        outcome: "MIMIC excelled on structured problems (N-Queens) while GA showed more consistent performance across problem types",
        image: { src: "/coursework/ml_optimization.png", alt: "Optimization comparison", caption: "Fitness vs. iteration for SA, GA, RHC, and MIMIC across N-Queens problem sizes" },
      },
      {
        name: "Unsupervised Learning & Dimensionality Reduction",
        description:
          "Applied PCA, ICA, and random projections to reduce dataset dimensionality, then evaluated downstream clustering quality using K-means and Expectation Maximization. Compared reconstruction error, clustering metrics (silhouette score, ARI), and the effect of reduced representations on supervised learning.",
        technicalDetails: [
          "PCA variance analysis with cumulative explained variance plots for component selection",
          "ICA for independent component extraction with kurtosis-based evaluation",
          "K-means and EM clustering on raw vs. reduced feature spaces",
          "Neural network retraining on reduced features to measure information preservation",
        ],
        outcome: "PCA to 95% variance retention preserved most clustering structure while reducing features by 60%, and downstream neural network accuracy remained within 2%",
        image: { src: "/coursework/ml_pca_variance.png", alt: "PCA variance analysis", caption: "Cumulative and individual explained variance per principal component" },
      },
      {
        name: "MDP Solvers: Value Iteration, Policy Iteration & Q-Learning",
        description:
          "Implemented three MDP solving approaches on Frozen Lake environments of increasing size (8x8, 16x16, 24x24). Compared convergence speed, final policy quality, and computational cost. Visualized learned policies as directional grid maps.",
        technicalDetails: [
          "Value Iteration with convergence threshold and iteration counting",
          "Policy Iteration with policy evaluation and policy improvement steps",
          "Q-Learning with epsilon-greedy exploration and learning rate decay",
          "Policy map visualization showing optimal action at each state",
        ],
        outcome: "Value and Policy Iteration converged to identical optimal policies; Q-Learning required 10x more iterations but needed no environment model",
        image: { src: "/coursework/ml_policy_map.png", alt: "Frozen Lake policy map", caption: "Learned policy map for Frozen Lake -- arrows show optimal action at each grid state" },
      },
    ],
  },
  {
    id: "cs6476",
    code: "CS 6476",
    name: "Computer Vision",
    semester: "Fall 2023",
    color: palette.softPeriwinkle,
    description:
      "Covered the full breadth of computer vision, from low-level image processing to high-level recognition. Implemented algorithms for optical flow, frame interpolation, object tracking, stereo correspondence, and face recognition from scratch. Every assignment produced tangible, visual output -- making it easy to see exactly where an algorithm succeeds and where it falls apart.",
    objectives: [
      "Implement classical computer vision algorithms from scratch to understand their mathematical foundations",
      "Build robust visual tracking systems that handle occlusion, noise, and scale changes",
      "Understand the geometry of multi-view vision including stereo correspondence and epipolar constraints",
      "Apply dimensionality reduction and statistical methods to face recognition and detection",
    ],
    topics: ["Optical Flow", "Frame Interpolation", "Object Tracking", "Stereo Vision", "Face Recognition", "Graph Cuts"],
    projects: [
      {
        name: "Optical Flow & Frame Interpolation",
        description:
          "Computed dense optical flow fields using hierarchical Lucas-Kanade, then used the flow to synthesize intermediate frames between keyframes. The Mini Cooper sequence shows a person walking past a parked car -- the interpolated frames are generated entirely from flow-based warping, not captured by a camera.",
        technicalDetails: [
          "Hierarchical Lucas-Kanade with Gaussian pyramid for coarse-to-fine flow estimation",
          "HSV color-coded flow visualization mapping direction to hue and magnitude to saturation",
          "Bidirectional flow warping to synthesize intermediate frames at arbitrary time steps",
          "Tested on Mini Cooper, Urban, and Yosemite sequences with varying motion complexity",
        ],
        outcome: "Generated smooth interpolated video from sparse keyframes, with the flow field correctly capturing the person's motion independent of the static background",
        image: { src: "/coursework/cv_interpolation_web.gif", alt: "Frame interpolation on Mini Cooper sequence", caption: "Interpolated frames synthesized from optical flow -- the walking motion is entirely generated, not captured" },
      },
      {
        name: "Object Tracking with Particle Filters",
        description:
          "Built a particle filter tracker that maintains a probability distribution over object state using hundreds of weighted particles. The system tracks targets through appearance changes, partial occlusion, and background clutter by resampling from the posterior and adapting the appearance model over time.",
        technicalDetails: [
          "Particle filter with systematic resampling and state vector including position, velocity, and scale",
          "Appearance model using normalized color histograms for robust template matching",
          "Adaptive appearance update via exponential moving average to handle gradual drift",
          "Tested on pedestrian, follow, debate, and multi-target sequences",
        ],
        outcome: "Successfully tracked subjects through extended sequences with varying backgrounds, scale changes, and partial occlusion",
        image: { src: "/coursework/cv_follow_tracking_web.gif", alt: "Object tracking through a scene", caption: "Particle filter tracking a subject through changing backgrounds and scale -- bounding box follows in real time" },
      },
      {
        name: "Stereo Correspondence & Depth Estimation",
        description:
          "Implemented two stereo correspondence methods from scratch: a local SSD (Sum of Squared Differences) approach and a global graph cuts method based on Kolmogorov's energy minimization. The four-panel comparison shows the left input, SSD result, graph cuts result, and ground truth disparity on the Middlebury Cones dataset.",
        technicalDetails: [
          "SSD window-based local matching with configurable block size and disparity range",
          "Graph cuts energy minimization with data, occlusion, smoothness, and uniqueness terms",
          "Jet colormap disparity visualization for intuitive depth comparison",
          "Evaluated on Middlebury stereo pairs: Sawtooth, Tsukuba, Cones, and Sword1",
        ],
        outcome: "Graph cuts produced smoother depth maps that better preserved object boundaries, while SSD was faster but noisier at depth discontinuities",
        image: { src: "/coursework/cv_stereo_comparison.png", alt: "SSD vs Graph Cuts stereo comparison", caption: "Left image, SSD disparity, graph cuts disparity, and ground truth -- graph cuts better preserves depth boundaries" },
      },
      {
        name: "Face Recognition with Eigenfaces",
        description:
          "Applied PCA to decompose a face dataset into eigenfaces -- the principal components that capture the most variation across faces. New faces are projected into this low-dimensional eigenspace and classified by nearest-neighbor distance. Also implemented sliding-window face detection using eigenface-based scoring.",
        technicalDetails: [
          "PCA decomposition extracting principal eigenfaces from a training set",
          "Projection into eigenspace for compact feature representation",
          "Nearest-neighbor classification for face recognition",
          "Sliding window detection with eigenface-based scoring for localization",
        ],
        outcome: "Eigenfaces captured the primary modes of facial variation, enabling recognition from a compact representation far smaller than the original pixel space",
        image: { src: "/coursework/cv_eigenfaces.png", alt: "Eigenfaces grid", caption: "Eigenfaces extracted via PCA -- each captures a different mode of variation across the face dataset" },
      },
    ],
  },
  {
    id: "cs7638",
    code: "CS 7638",
    name: "AI for Robotics",
    semester: "Summer 2023",
    color: palette.oldRose,
    description:
      "Applied core AI techniques to simulated robotics problems: Kalman filters for tracking, PID controllers for flight stabilization, and search algorithms for warehouse navigation. Each project was a self-contained simulation where the algorithm had to operate under noisy sensors, uncertain dynamics, and real-time constraints.",
    objectives: [
      "Implement Kalman filters for state estimation and prediction from noisy observations",
      "Tune PID controllers for stable, responsive autonomous flight control",
      "Apply search algorithms to navigate complex grid environments with obstacles",
      "Build systems that operate under realistic sensor noise and uncertainty",
    ],
    topics: ["Kalman Filters", "PID Control", "Path Planning", "Search Algorithms", "State Estimation", "Localization"],
    projects: [
      {
        name: "Kalman Filter: Meteorite Interception",
        description:
          "Built a Kalman filter to track and intercept meteorites from noisy radar observations. The turret observes meteorite positions with measurement noise and must predict future trajectories to aim shots. The filter maintains a state estimate of each meteorite's position and velocity, updating predictions as new observations arrive.",
        technicalDetails: [
          "Linear Kalman filter with constant-velocity motion model (state = [x, y, vx, vy])",
          "Tuned measurement noise (R) and process noise (Q) covariance matrices for accurate tracking",
          "Multi-step prediction to lead targets and compute interception points",
          "Simultaneous tracking of 20+ meteorites with independent filter instances",
        ],
        outcome: "Successfully intercepted meteorites by predicting positions multiple timesteps ahead, even with significant observation noise",
        image: { src: "/coursework/aifr_meteorites.gif", alt: "Kalman filter meteorite tracking", caption: "Turret tracking and intercepting meteorites using Kalman filter predictions from noisy radar data" },
      },
      {
        name: "PID Control: Drone Stabilization",
        description:
          "Tuned a PID controller to fly a simulated drone from a ground position to a target altitude. The top panel shows the drone (red dot) rising toward the target (yellow X) in 2D space, while the bottom panel plots actual vs. target elevation over time -- showing the controller's convergence behavior, overshoot, and settling characteristics.",
        technicalDetails: [
          "Proportional-Integral-Derivative controller with anti-windup on the integral term",
          "Cascaded control: outer loop for position error, inner loop for velocity damping",
          "Gain tuning to minimize overshoot while maintaining fast rise time",
          "Real-time elevation tracking plot showing convergence dynamics",
        ],
        outcome: "Controller drove the drone to the target altitude with minimal overshoot and fast settling, as shown in the elevation convergence plot",
        image: { src: "/coursework/aifr_pid.gif", alt: "PID drone controller", caption: "Drone rising to target altitude (top) with real-time elevation convergence plot (bottom)" },
      },
      {
        name: "Warehouse Robot Search",
        description:
          "Implemented search algorithms to navigate a robot through a warehouse grid to pick up and deliver packages. The warehouse contains walls and obstacles, and the robot must find efficient paths from its starting position to pickup targets and then to the delivery zone. Each cell has a traversal cost, requiring cost-aware pathfinding.",
        technicalDetails: [
          "A* search with heuristics adapted for weighted grid traversal costs",
          "Multi-goal planning: sequencing pickup and delivery to minimize total cost",
          "Obstacle detection and avoidance in a partially known warehouse layout",
          "Visualization showing the robot navigating the grid with move counting and cost tracking",
        ],
        outcome: "Robot efficiently navigated complex warehouse layouts, finding low-cost paths through obstacles to complete all deliveries",
        image: { src: "/coursework/aifr_search.gif", alt: "Warehouse robot search", caption: "Robot navigating a warehouse grid with obstacles, finding paths to pickup (box) and delivery (target) locations" },
      },
    ],
  },
  {
    id: "cs6300",
    code: "CS 6300",
    name: "Software Development Process",
    semester: "Spring 2023",
    color: palette.mutedTeal,
    description:
      "Covered the full software development lifecycle from requirements to testing. The team project built an Android app for comparing job offers with customizable comparison weights. This course was less about individual algorithms and more about working effectively as a team on real software.",
    objectives: [
      "Practice the full software development lifecycle: requirements, design, implementation, testing, deployment",
      "Create UML diagrams (class, sequence, use case) that drive and document software design",
      "Write comprehensive test suites using white-box testing techniques and code coverage analysis",
      "Collaborate using git workflows with branching, pull requests, and code reviews",
    ],
    topics: ["Android Development", "UML", "Testing", "Agile", "Git Workflows", "Software Design"],
    projects: [
      {
        name: "JobCompare: Android Job Offer Comparison App",
        description:
          "Built a full Android application (Team 165) that lets users enter current job details and compare multiple job offers with customizable weighting for salary, bonus, location, and other factors. Developed through the full lifecycle: requirements analysis, UML design, Java implementation, and white-box testing.",
        technicalDetails: [
          "Android app with SQLite backend for persistent job offer storage",
          "Customizable comparison weights letting users prioritize different job factors",
          "Ranked job listing computed from weighted scoring formula",
          "Side-by-side comparison view for any two selected job offers",
        ],
        outcome: "Delivered a polished, fully functional Android app with comprehensive test coverage and clean UML documentation",
        image: { src: "/coursework/softdev_app_compare.png", alt: "Job comparison app screenshot", caption: "Side-by-side job offer comparison view from the JobCompare Android app" },
      },
      {
        name: "UML Design & System Architecture",
        description:
          "Created comprehensive UML documentation including use case diagrams, class diagrams, sequence diagrams, and deployment diagrams. The design phase drove the implementation -- we coded to the spec, not the other way around.",
        technicalDetails: [
          "Use case diagram capturing all user interactions and system boundaries",
          "Class diagram with full attribute and method signatures driving implementation",
          "Sequence diagrams for key workflows: add offer, compare jobs, adjust weights",
          "Component and deployment diagrams showing the system architecture",
        ],
        outcome: "UML-first approach caught several design issues before coding began, saving significant rework time",
      },
    ],
  },
  {
    id: "cse6242",
    code: "CSE 6242",
    name: "Data and Visual Analytics",
    semester: "Fall 2022",
    color: palette.softPeriwinkle,
    description:
      "Hands-on course in data engineering and interactive visualization, culminating in a team project building a Spotify Music Recommender. Combined D3.js frontend development with large-scale data processing, graph algorithms, and API integration.",
    objectives: [
      "Build interactive data visualizations using D3.js with transitions, tooltips, and user-driven filtering",
      "Design and implement ETL pipelines for large-scale dataset processing",
      "Apply graph algorithms and similarity metrics to build recommendation systems",
      "Integrate external APIs for real-time data enrichment and metadata retrieval",
    ],
    topics: ["D3.js", "Data Visualization", "ETL Pipelines", "Graph Algorithms", "Recommendation Systems", "Spotify API"],
    projects: [
      {
        name: "Interactive D3.js Visualizations",
        description:
          "Created a suite of interactive D3 visualizations including grouped bar charts with tooltips and filtering, stacked bar charts with dynamic category selection, and data tables with sorting. Each visualization supported real-time user interaction and smooth animated transitions.",
        technicalDetails: [
          "Grouped bar chart with D3 scales, axes, color mapping, and hover tooltips",
          "Stacked bar chart with dynamic filter controls for max-player categories",
          "Responsive SVG layouts with proper margins, legends, and axis labels",
          "Animated transitions on data updates using D3's enter/update/exit pattern",
        ],
        outcome: "Built polished, publication-quality interactive visualizations from raw board game dataset",
        image: { src: "/coursework/dava_barchart.png", alt: "D3 grouped bar chart", caption: "Interactive D3 grouped bar chart -- board games by category and playtime buckets" },
      },
      {
        name: "Spotify Million Playlist Recommender",
        description:
          "Team project (Team Bogota) processing the Spotify Million Playlist Dataset to build a graph-based music recommendation engine. Constructed a song co-occurrence graph from playlist data, computed cosine similarity scores between tracks, performed clustering for visualization, and integrated the Spotify API for metadata.",
        technicalDetails: [
          "JSON-to-CSV ETL pipeline processing millions of playlist records",
          "Song co-occurrence graph construction with edge weights from shared playlist frequency",
          "Cosine similarity scoring for track-to-track recommendation",
          "Spotify API integration for real-time album art, artist info, and preview URLs",
        ],
        outcome: "Delivered a working recommendation system with interactive frontend allowing users to explore song similarity clusters",
        image: { src: "/coursework/spotify_dashboard.png", alt: "Spotify Dashboard", caption: "Spotify Dashboard for music recommendation" },
      },
    ],
  },
  {
    id: "cs6601",
    code: "CS 6601",
    name: "Artificial Intelligence",
    semester: "Summer 2022",
    color: palette.mutedTeal,
    description:
      "Foundational AI covering search, probabilistic reasoning, and temporal modeling. Implemented core algorithms from scratch -- A* on real road networks, Bayesian inference with Gibbs sampling, and Viterbi decoding for gesture recognition.",
    objectives: [
      "Implement informed and uninformed search algorithms with provable optimality guarantees",
      "Build Bayesian networks and perform exact and approximate probabilistic inference",
      "Apply Hidden Markov Models for temporal sequence decoding with the Viterbi algorithm",
      "Design admissible heuristics and evaluate algorithm efficiency empirically",
    ],
    topics: ["A* Search", "Bayesian Networks", "Gibbs Sampling", "Hidden Markov Models", "Viterbi Algorithm", "Probabilistic Inference"],
    projects: [
      {
        name: "Graph Search: A*, UCS & Bidirectional",
        description:
          "Implemented A*, Uniform Cost Search, and bidirectional A* on the Atlanta road network. Designed admissible Euclidean distance heuristics on geographic coordinates and benchmarked each algorithm by node expansions and path cost.",
        technicalDetails: [
          "A* with Euclidean distance heuristic guaranteeing admissibility on geographic data",
          "Uniform Cost Search as the optimal uninformed baseline for comparison",
          "Bidirectional A* with proper termination conditions and path reconstruction from both frontiers",
          "Node expansion counting to quantify the efficiency gains of informed search",
        ],
        outcome: "A* explored 60% fewer nodes than UCS; bidirectional A* reduced expansions further by converging from both ends",
        image: { src: "/coursework/ai_astar.gif", alt: "A* search animation on graph", caption: "A* progressively exploring nodes -- heuristic-guided search finds the shortest path with minimal expansion" },
      },
      {
        name: "Bayesian Networks & Gibbs Sampling",
        description:
          "Constructed Bayesian networks for a power plant alarm system and a game ranking model. Implemented both exact inference via variable elimination and approximate inference via Gibbs sampling, then compared posterior accuracy across sample counts.",
        technicalDetails: [
          "Bayesian network construction with conditional probability tables encoding causal dependencies",
          "Variable elimination for exact marginal and conditional probability queries",
          "Gibbs sampling with burn-in period for approximate inference on larger networks",
          "Convergence analysis comparing Gibbs estimates to exact posteriors across 50-500 samples",
        ],
        outcome: "Gibbs sampling converged to within 2% of exact posteriors by ~300 samples, making it practical for networks where variable elimination is intractable",
        image: { src: "/coursework/ai_bayes_ranking.png", alt: "Game ranking Bayesian network", caption: "Game ranking network -- given match results, infer P(B beats C) via Gibbs sampling and variable elimination" },
      },
      {
        name: "Hidden Markov Models & Viterbi Decoding",
        description:
          "Built Hidden Markov Models for ASL gesture recognition, decoding hand position sequences into word labels. Implemented the forward algorithm for observation likelihood, Viterbi for optimal state sequences, and Baum-Welch for parameter learning from unlabeled data.",
        technicalDetails: [
          "Forward algorithm computing observation likelihoods under each candidate HMM",
          "Viterbi algorithm with backpointer tracking for most-likely state sequence decoding",
          "Baum-Welch (EM) for unsupervised learning of transition and emission probabilities",
          "Multi-word recognition by comparing per-model likelihoods across an ASL vocabulary",
        ],
        outcome: "Viterbi decoding correctly identified ASL gestures from noisy hand-position trajectories, with Baum-Welch improving recognition accuracy over hand-tuned parameters",
        image: { src: "/coursework/ai_viterbi_trellis.gif", alt: "Viterbi trellis animation", caption: "Viterbi trellis decoding -- tracking the most probable hidden state path given observed hand positions" },
      },
    ],
  },
  {
    id: "cs6200",
    code: "CS 6200",
    name: "Graduate Introduction to Operating Systems",
    semester: "Spring 2022",
    color: palette.softPeriwinkle,
    description:
      "Systems programming in C covering threads, synchronization, inter-process communication, and distributed systems. Built multi-threaded servers, IPC mechanisms, and proxy caches. Working at the systems level gave me a much deeper appreciation for what happens beneath the abstractions I use daily.",
    objectives: [
      "Build concurrent systems in C using pthreads, mutexes, and condition variables",
      "Implement IPC mechanisms including shared memory segments and message queues",
      "Design client-server architectures with proper socket programming and protocol handling",
      "Debug race conditions and memory errors using GDB, Valgrind, and address sanitizers",
    ],
    topics: ["Systems Programming", "Threads & Concurrency", "IPC", "Distributed Systems", "Proxy Servers", "C"],
    projects: [
      {
        name: "Multi-threaded File Server (GetFile Protocol)",
        description:
          "Built a multi-threaded file server implementing a custom GetFile protocol over TCP sockets. The server handled concurrent client requests using a thread pool, with proper synchronization for shared resources and graceful shutdown handling.",
        technicalDetails: [
          "Custom binary protocol (GetFile) with header parsing, status codes, and chunked file transfer",
          "Thread pool with boss-worker pattern for handling concurrent connections",
          "Socket programming with proper error handling, timeouts, and connection cleanup",
          "Stress testing under high concurrency to identify race conditions and deadlocks",
        ],
        outcome: "Server handled 100+ concurrent connections with zero data corruption or deadlocks under stress testing",
      },
      {
        name: "IPC & Proxy Cache Server",
        description:
          "Designed and built a proxy cache that sits between clients and a provided GetFile server. The proxy uses shared memory IPC to communicate with a separate cache process, reducing redundant file transfers. Implemented both shared memory and message queue-based IPC variants.",
        technicalDetails: [
          "Shared memory segments with semaphore-based synchronization for cache communication",
          "Proxy server forwarding requests and caching responses for repeat access",
          "LRU eviction policy implemented in the cache process",
          "Multi-process architecture with proper cleanup of System V IPC resources",
        ],
        outcome: "Proxy cache reduced file transfer time by 80% for repeated requests with proper cache invalidation",
      },
    ],
  },

];
