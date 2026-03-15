import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, BookOpen, Award, Calendar, Users, Target, Code, Lightbulb } from "lucide-react";
import { GlitchText, SquareGrid } from "../components/RetroEffects";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const courses = [
    {
        code: "CS 244",
        title: "Advanced Topics in Distributed Systems",
        semester: "Fall 2021",
        professor: "Prof. Jennifer Chen",
        grade: "A",
        credits: 4,
        color: "#d88c9a",
        image: "https://images.unsplash.com/photo-1664526936810-ec0856d31b92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXN0cmlidXRlZCUyMHN5c3RlbXMlMjBuZXR3b3JrJTIwbm9kZXN8ZW58MXx8fHwxNzcyOTkzMjEyfDA&ixlib=rb-4.1.0&q=80&w=1080",
        description:
            "Deep dive into the design and implementation of distributed systems. Covered consensus algorithms (Raft, Paxos), distributed transactions, fault tolerance, and replication strategies.",
        objectives: [
            "Understand fundamental principles of distributed computing and fault tolerance",
            "Design and implement consensus algorithms for distributed coordination",
            "Analyze trade-offs between consistency, availability, and partition tolerance (CAP theorem)",
            "Build scalable systems that handle network partitions and node failures",
        ],
        topics: ["Consensus Protocols", "CAP Theorem", "Vector Clocks", "Distributed Transactions", "Replication"],
        projects: [
            {
                name: "Raft Consensus Implementation",
                description:
                    "Built a fully functional Raft consensus algorithm in Go with leader election, log replication, and snapshot support. The implementation passed all Raft test cases and demonstrated correctness under various failure scenarios including network partitions, leader crashes, and follower failures.",
                technicalDetails: [
                    "Implemented leader election with randomized timeouts to prevent split votes",
                    "Log replication with AppendEntries RPCs ensuring linearizable consistency",
                    "Log compaction and snapshotting to manage memory and disk usage",
                    "Handled edge cases like candidate crashes during election and log divergence",
                ],
                outcomes: "Achieved 100% correctness on the Raft test suite with sub-100ms leader election time",
                image: "https://images.unsplash.com/photo-1585822127777-5275a343d302?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWZ0JTIwY29uc2Vuc3VzJTIwYWxnb3JpdGhtJTIwZGlhZ3JhbXxlbnwxfHx8fDE3NzI5OTQxNjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
            },
            {
                name: "Distributed Key-Value Store",
                description:
                    "Created a fault-tolerant, sharded key-value store with consistent hashing, automatic failover, and multi-datacenter replication. The system supported CRUD operations with configurable consistency levels and handled up to 50k requests per second.",
                technicalDetails: [
                    "Consistent hashing with virtual nodes for load balancing across shards",
                    "Read/write quorums implementing tunable consistency (R + W > N)",
                    "Anti-entropy via Merkle trees for detecting and repairing inconsistencies",
                    "Gossip protocol for membership and failure detection",
                ],
                outcomes: "Scaled to 10 nodes handling 50k QPS with 99.9% availability under single-node failures",
                image: "https://images.unsplash.com/photo-1589889331261-b3a111db4467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXN0cmlidXRlZCUyMGtleSUyMHZhbHVlJTIwc3RvcmV8ZW58MXx8fHwxNzcyOTk0MTYxfDA&ixlib=rb-4.1.0&q=80&w=1080",
            },
        ],
    },
    {
        code: "CS 229",
        title: "Machine Learning",
        semester: "Fall 2021",
        professor: "Prof. Andrew Ng",
        grade: "A",
        credits: 3,
        color: "#8e7dbe",
        image: "https://images.unsplash.com/photo-1717501219263-9aa2d6a768d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBuZXVyYWwlMjBuZXR3b3JrfGVufDF8fHx8MTc3Mjk5MzIxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
        description:
            "Comprehensive introduction to machine learning covering supervised, unsupervised, and reinforcement learning. Focus on both theory and practical implementation.",
        objectives: [
            "Master foundational ML algorithms including linear models, trees, and neural networks",
            "Understand mathematical foundations: gradient descent, backpropagation, and optimization",
            "Apply ML techniques to real-world datasets and evaluate model performance",
            "Implement algorithms from scratch and use modern frameworks (TensorFlow, PyTorch)",
        ],
        topics: ["Neural Networks", "SVMs", "Decision Trees", "K-Means Clustering", "RL Algorithms"],
        projects: [
            {
                name: "Image Classification with CNNs",
                description:
                    "Designed and trained a convolutional neural network achieving 94.2% accuracy on CIFAR-10 dataset. The architecture featured residual connections, batch normalization, and data augmentation strategies.",
                technicalDetails: [
                    "Custom ResNet-inspired architecture with 18 layers and skip connections",
                    "Data augmentation: random crops, horizontal flips, and color jittering",
                    "Learning rate scheduling with warm restarts and cosine annealing",
                    "Regularization via dropout (p=0.3) and weight decay (1e-4)",
                ],
                outcomes: "Achieved 94.2% test accuracy, outperforming baseline VGG-16 by 3.5%",
                image: "https://images.unsplash.com/photo-1664526937033-fe2c11f1be25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwdHJhaW5pbmclMjBncmFwaHxlbnwxfHx8fDE3NzI5OTQxNjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
            },
            {
                name: "Collaborative Filtering Recommendation System",
                description:
                    "Built a hybrid recommendation system combining matrix factorization and deep learning embeddings. The system analyzed user-item interactions to predict ratings and generate personalized recommendations.",
                technicalDetails: [
                    "Matrix factorization with alternating least squares (ALS) for baseline",
                    "Neural collaborative filtering with learned embeddings (dim=128)",
                    "Incorporated side information: user demographics and item features",
                    "Cold-start problem addressed via content-based fallback",
                ],
                outcomes: "RMSE of 0.82 on MovieLens-1M, achieving top-10% on Kaggle leaderboard",
                image: "https://images.unsplash.com/photo-1658408068887-72a9572099b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWNvbW1lbmRhdGlvbiUyMHN5c3RlbSUyMG1hdHJpeHxlbnwxfHx8fDE3NzI5OTQxNjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
            },
        ],
    },
    {
        code: "CS 140",
        title: "Operating Systems",
        semester: "Winter 2022",
        professor: "Prof. David Mazières",
        grade: "A+",
        credits: 4,
        color: "#99c1b9",
        image: "https://images.unsplash.com/photo-1679403766665-67ed6cd2df30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcGVyYXRpbmclMjBzeXN0ZW0lMjBrZXJuZWx8ZW58MXx8fHwxNzcyOTkzMjEzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        description:
            "Core OS concepts including processes, threads, synchronization, virtual memory, file systems, and I/O. Implemented a complete OS kernel from scratch.",
        objectives: [
            "Understand low-level system architecture: CPU scheduling, memory management, I/O",
            "Implement kernel-level synchronization primitives and solve concurrency challenges",
            "Design and build file systems with crash recovery and consistency guarantees",
            "Debug complex race conditions and deadlocks in multi-threaded environments",
        ],
        topics: ["Process Scheduling", "Virtual Memory", "File Systems", "Synchronization", "System Calls"],
        projects: [
            {
                name: "Pintos Operating System Kernel",
                description:
                    "Implemented critical OS components for the Pintos educational operating system: thread management, user programs with system calls, virtual memory with demand paging, and a complete file system with buffer caching.",
                technicalDetails: [
                    "Priority-based thread scheduler with MLFQ for aging prevention",
                    "User program support: argument passing, process control, file operations",
                    "Virtual memory: page tables, lazy loading, stack growth, memory-mapped files",
                    "File system: inode-based design with extensible files and subdirectory support",
                ],
                outcomes: "Passed all 140+ Pintos test cases with zero memory leaks or race conditions",
                image: "https://images.unsplash.com/photo-1512455102796-376c00aaacb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcGVyYXRpbmclMjBzeXN0ZW0lMjBrZXJuZWwlMjBjb2RlfGVufDF8fHx8MTc3Mjk5NDE2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
            },
            {
                name: "High-Performance Multi-threaded Web Server",
                description:
                    "Built a concurrent HTTP/1.1 web server in C using thread pools and epoll-based event-driven I/O. The server handled 10k+ concurrent connections with minimal latency.",
                technicalDetails: [
                    "Thread pool with work-stealing queues for load balancing",
                    "epoll for efficient event notification (vs. select/poll)",
                    "Zero-copy file transmission via sendfile() system call",
                    "HTTP pipelining and persistent connections (Keep-Alive)",
                ],
                outcomes: "Benchmarked at 50k req/s with avg latency <5ms under 10k concurrent connections",
                image: "https://images.unsplash.com/photo-1739289043191-201357661bb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aHJlYWQlMjBzeW5jaHJvbml6YXRpb24lMjBkaWFncmFtfGVufDF8fHx8MTc3Mjk5NDE2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
            },
        ],
    },
    {
        code: "CS 145",
        title: "Introduction to Databases",
        semester: "Winter 2022",
        professor: "Prof. Jennifer Widom",
        grade: "A",
        credits: 3,
        color: "#f2d0a9",
        image: "https://images.unsplash.com/photo-1633412802994-5c058f151b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhYmFzZSUyMGFyY2hpdGVjdHVyZSUyMGRlc2lnbnxlbnwxfHx8fDE3NzI5OTMyMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
        description:
            "Relational databases, SQL, data modeling, indexing, query optimization, transactions, and NoSQL systems. Hands-on experience with PostgreSQL and MongoDB.",
        objectives: [
            "Master relational data modeling: normalization, ER diagrams, and schema design",
            "Write complex SQL queries with joins, aggregations, subqueries, and window functions",
            "Understand database internals: B+ tree indexing, query optimization, and execution plans",
            "Implement transactions with ACID guarantees and handle concurrency control",
        ],
        topics: ["SQL & Relational Algebra", "Indexing (B+ Trees)", "Query Optimization", "ACID Properties", "NoSQL"],
        projects: [
            {
                name: "Social Media Database Design",
                description:
                    "Designed a normalized relational schema for a Twitter-like social media platform supporting users, posts, follows, likes, and timeline generation. Optimized complex queries for scalability.",
                technicalDetails: [
                    "3NF normalized schema with 8 tables and proper foreign key constraints",
                    "Compound B-tree indexes for timeline queries: (user_id, created_at DESC)",
                    "Materialized views for trending topics refreshed via incremental updates",
                    "Query optimization: join reordering, index-only scans, and pushed-down filters",
                ],
                outcomes: "Timeline generation optimized from 2.3s to 45ms using covering indexes",
                image: "https://images.unsplash.com/photo-1616861771635-49063a4636ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhYmFzZSUyMHNjaGVtYSUyMGRlc2lnbnxlbnwxfHx8fDE3NzI5OTQxNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
            },
            {
                name: "Query Optimizer Implementation",
                description:
                    "Implemented key components of a query optimizer for a simple DBMS including query rewrite rules, cost-based optimization, and join ordering algorithms.",
                technicalDetails: [
                    "Query rewrite rules: predicate pushdown, projection elimination, and subquery flattening",
                    "Cost model considering I/O cost, CPU cost, and cardinality estimation",
                    "Dynamic programming for optimal join ordering (System R approach)",
                    "Statistics collection: histograms for selectivity estimation",
                ],
                outcomes: "Reduced query execution time by 10x on TPC-H benchmark queries",
                image: "https://images.unsplash.com/photo-1599344941194-5eb5eaaaf73d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTUUwlMjBxdWVyeSUyMG9wdGltaXphdGlvbnxlbnwxfHx8fDE3NzI5OTQxNjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
            },
        ],
    },
    {
        code: "CS 243",
        title: "Program Analysis and Optimization",
        semester: "Spring 2022",
        professor: "Prof. Monica Lam",
        grade: "A-",
        credits: 3,
        color: "#d88c9a",
        image: "https://images.unsplash.com/photo-1568716353609-12ddc5c67f04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21waWxlciUyMGNvZGUlMjBvcHRpbWl6YXRpb258ZW58MXx8fHwxNzcyOTkzMjEzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        description:
            "Compiler optimizations including dataflow analysis, SSA form, loop optimizations, and register allocation. Studied LLVM infrastructure extensively.",
        objectives: [
            "Understand compiler architecture: frontend, IR, optimization passes, and code generation",
            "Implement dataflow analyses: reaching definitions, liveness, and available expressions",
            "Apply program transformations: constant propagation, dead code elimination, and inlining",
            "Optimize loops: invariant code motion, strength reduction, and vectorization",
        ],
        topics: ["Dataflow Analysis", "SSA Form", "Loop Optimizations", "Register Allocation", "LLVM"],
        projects: [
            {
                name: "LLVM Optimization Passes",
                description:
                    "Wrote custom LLVM passes implementing constant propagation, sparse conditional constant propagation, and aggressive dead code elimination. Integrated passes into LLVM's pass manager.",
                technicalDetails: [
                    "Constant propagation using worklist algorithm for iterative dataflow",
                    "SCCP (Sparse Conditional Constant Propagation) with executable edge tracking",
                    "Dead code elimination removing unreachable blocks and unused values",
                    "Pass integration with proper invalidation and preservation of analyses",
                ],
                outcomes: "Achieved 15-20% code size reduction and 8% runtime improvement on SPEC benchmarks",
                image: "https://images.unsplash.com/photo-1676837333462-2fd319efc76a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21waWxlciUyMGFic3RyYWN0JTIwc3ludGF4JTIwdHJlZXxlbnwxfHx8fDE3NzI5OTQxNjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
            },
            {
                name: "JIT Compiler with IR and Code Generation",
                description:
                    "Built a simple just-in-time compiler for a subset of C featuring lexing, parsing, IR generation, and x86-64 code emission. Supported variables, control flow, and function calls.",
                technicalDetails: [
                    "Recursive descent parser generating abstract syntax tree (AST)",
                    "Three-address code IR with SSA form for optimization",
                    "x86-64 code generation with register allocation via linear scan",
                    "Runtime system with garbage collection for heap-allocated objects",
                ],
                outcomes: "JIT compilation overhead <10ms, execution speed within 2x of GCC -O0",
                image: "https://images.unsplash.com/photo-1692598578454-570cb62ecf2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxMTFZNJTIwY29kZSUyMGdlbmVyYXRpb258ZW58MXx8fHwxNzcyOTk0MTYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
            },
        ],
    },
    {
        code: "CS 161",
        title: "Design and Analysis of Algorithms",
        semester: "Spring 2022",
        professor: "Prof. Tim Roughgarden",
        grade: "A",
        credits: 3,
        color: "#8e7dbe",
        image: "https://images.unsplash.com/photo-1764258057610-be7ca21a0978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGFsZ29yaXRobXMlMjB2aXN1YWxpemF0aW9ufGVufDF8fHx8MTc3Mjk5MzIxMnww&ixlib=rb-4.1.0&q=80&w=1080",
        description:
            "Advanced algorithms and data structures. Topics included dynamic programming, graph algorithms, NP-completeness, approximation algorithms, and randomized algorithms.",
        objectives: [
            "Analyze algorithm complexity using asymptotic notation and recurrence relations",
            "Design efficient algorithms using divide-and-conquer, greedy, and dynamic programming",
            "Understand computational complexity theory: P vs NP, reductions, and hardness",
            "Apply approximation and randomized algorithms to intractable problems",
        ],
        topics: ["Dynamic Programming", "Graph Algorithms", "NP-Completeness", "Approximation", "Randomization"],
        projects: [
            {
                name: "Competitive Programming Contest Solutions",
                description:
                    "Solved 150+ algorithmic problems across LeetCode, Codeforces, and CodeChef focusing on advanced techniques: segment trees, suffix arrays, flow networks, and computational geometry.",
                technicalDetails: [
                    "Dynamic programming: knapsack variants, longest common subsequence, matrix chain",
                    "Graph algorithms: Dijkstra, Bellman-Ford, Floyd-Warshall, and topological sort",
                    "Advanced data structures: segment trees, Fenwick trees, disjoint-set union",
                    "String algorithms: KMP, Z-algorithm, and suffix automaton",
                ],
                outcomes: "Achieved Codeforces rating of 1850+ (Candidate Master) and LeetCode top 5%",
                image: "https://images.unsplash.com/photo-1664854953181-b12e6dda8b7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGdvcml0aG0lMjBjb21wbGV4aXR5JTIwZ3JhcGh8ZW58MXx8fHwxNzcyOTk0MTY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
            },
            {
                name: "Interactive Algorithm Visualizer",
                description:
                    "Created a web application visualizing classic algorithms with step-by-step animations including sorting (quicksort, mergesort), pathfinding (A*, Dijkstra), and graph traversal (BFS, DFS).",
                technicalDetails: [
                    "React frontend with Canvas API for smooth animations",
                    "Visualization controls: speed adjustment, step-through, and breakpoints",
                    "Algorithm implementations with instrumentation for state tracking",
                    "Educational overlays showing time/space complexity and invariants",
                ],
                outcomes: "Featured on Reddit r/programming, reached 5k+ users in first week",
                image: "https://images.unsplash.com/photo-1649451844931-57e22fc82de3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkeW5hbWljJTIwcHJvZ3JhbW1pbmclMjB2aXN1YWxpemF0aW9ufGVufDF8fHx8MTc3Mjk5NDE2NHww&ixlib=rb-4.1.0&q=80&w=1080",
            },
        ],
    },
];

export default function Coursework() {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    const toggleCourse = (index: number) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    return (
        <div className="min-h-screen pt-24 pb-12 relative">
            {/* Hero Section */}
            <section className="relative px-6 py-20" style={{ background: "#ede0d0" }}>
                <SquareGrid />
                <div className="relative max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <BookOpen size={20} className="text-[#8e7dbe]" />
                            <span
                                className="text-[#8e7dbe] tracking-[0.2em] uppercase"
                                style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.5rem" }}
                            >
                // MASTER&apos;S COURSEWORK
                            </span>
                        </div>
                        <GlitchText
                            as="h1"
                            className="text-[#2a2438] mb-6"
                            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "1.5rem", lineHeight: 1.8 }}
                        >
                            Stanford M.S. Computer Science
                        </GlitchText>
                        <p
                            className="text-[#2a2438]/60 max-w-3xl mb-8"
                            style={{ fontFamily: "'VT323', monospace", fontSize: "1.3rem", lineHeight: 1.6 }}
                        >
                            A selection of graduate courses that shaped my understanding of distributed systems,
                            machine learning, and systems programming. Click on each course to explore detailed
                            objectives, projects, and technical implementations with visual documentation.
                        </p>

                        {/* Stats */}
                        <div className="flex flex-wrap gap-4">
                            {[
                                { label: "Courses", value: courses.length },
                                { label: "Total Credits", value: courses.reduce((sum, c) => sum + c.credits, 0) },
                                { label: "GPA", value: "3.92" },
                            ].map((stat) => (
                                <div
                                    key={stat.label}
                                    className="px-4 py-3 border-2 border-[#2a2438]/10 bg-[#f7efe6dd]"
                                    style={{ backdropFilter: "blur(8px)", boxShadow: "3px 3px 0px #8e7dbe20" }}
                                >
                                    <p
                                        className="text-[#8e7dbe]"
                                        style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.8rem" }}
                                    >
                                        {stat.value}
                                    </p>
                                    <p
                                        className="text-[#2a2438]/40 mt-1"
                                        style={{ fontFamily: "'VT323', monospace", fontSize: "1rem" }}
                                    >
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Courses List */}
            <section className="relative px-6 py-12" style={{ background: "#f1e3d3" }}>
                <SquareGrid />
                <div className="relative max-w-6xl mx-auto space-y-6">
                    {courses.map((course, index) => (
                        <motion.div
                            key={course.code}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.08 }}
                        >
                            <div
                                className="border-2 border-[#2a2438]/15 bg-[#f7efe6dd] overflow-hidden hover:border-[#2a2438]/25 transition-all"
                                style={{
                                    boxShadow: `4px 4px 0px ${course.color}30`,
                                    backdropFilter: "blur(8px)",
                                }}
                            >
                                {/* Course Header - Always Visible */}
                                <button
                                    onClick={() => toggleCourse(index)}
                                    className="w-full text-left cursor-pointer transition-colors"
                                >
                                    <div className="flex items-start gap-4 p-5 md:p-6">
                                        {/* Course Image */}
                                        <div
                                            className="hidden sm:block w-24 h-24 shrink-0 overflow-hidden border-2"
                                            style={{
                                                borderColor: course.color + "60",
                                                imageRendering: "pixelated",
                                            }}
                                        >
                                            <ImageWithFallback
                                                src={course.image}
                                                alt={course.title}
                                                className="w-full h-full object-cover opacity-80"
                                                style={{ filter: "contrast(1.1) saturate(0.8)" }}
                                            />
                                        </div>

                                        {/* Course Info */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-4 mb-2">
                                                <div>
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <span
                                                            className="inline-block px-2.5 py-1 border-2"
                                                            style={{
                                                                borderColor: course.color,
                                                                background: course.color + "20",
                                                                fontFamily: "'Press Start 2P', cursive",
                                                                fontSize: "0.45rem",
                                                                color: course.color,
                                                            }}
                                                        >
                                                            {course.code}
                                                        </span>
                                                        <span
                                                            className="text-[#2a2438]/40"
                                                            style={{ fontFamily: "'VT323', monospace", fontSize: "1rem" }}
                                                        >
                                                            {course.semester}
                                                        </span>
                                                    </div>
                                                    <h3
                                                        className="text-[#2a2438] mb-1"
                                                        style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.65rem", lineHeight: 1.8 }}
                                                    >
                                                        {course.title}
                                                    </h3>
                                                    <p
                                                        className="text-[#2a2438]/50"
                                                        style={{ fontFamily: "'VT323', monospace", fontSize: "1.05rem" }}
                                                    >
                                                        {course.professor}
                                                    </p>
                                                </div>

                                                {/* Grade & Expand Icon */}
                                                <div className="flex items-center gap-4 shrink-0">
                                                    <div className="text-right">
                                                        <p
                                                            className="text-[#2a2438]/40 mb-0.5"
                                                            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.35rem" }}
                                                        >
                                                            GRADE
                                                        </p>
                                                        <p
                                                            style={{
                                                                color: course.color,
                                                                fontFamily: "'Press Start 2P', cursive",
                                                                fontSize: "0.8rem",
                                                            }}
                                                        >
                                                            {course.grade}
                                                        </p>
                                                    </div>
                                                    <motion.div
                                                        animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                                                        transition={{ duration: 0.3 }}
                                                    >
                                                        <ChevronDown size={24} style={{ color: course.color }} />
                                                    </motion.div>
                                                </div>
                                            </div>

                                            {/* Quick Description */}
                                            <p
                                                className="text-[#2a2438]/50 text-sm sm:text-base"
                                                style={{ fontFamily: "'VT323', monospace", fontSize: "1rem", lineHeight: 1.5 }}
                                            >
                                                {course.description}
                                            </p>
                                        </div>
                                    </div>
                                </button>

                                {/* Expandable Content */}
                                <AnimatePresence>
                                    {expandedIndex === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="border-t-2 border-[#2a2438]/10 p-5 md:p-6 space-y-8">
                                                {/* Course Objectives */}
                                                <div>
                                                    <div className="flex items-center gap-2 mb-4">
                                                        <Target size={16} style={{ color: course.color }} />
                                                        <h4
                                                            className="text-[#2a2438]"
                                                            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.5rem" }}
                                                        >
                                                            LEARNING OBJECTIVES
                                                        </h4>
                                                    </div>
                                                    <div className="grid gap-3">
                                                        {course.objectives.map((objective, idx) => (
                                                            <div
                                                                key={idx}
                                                                className="flex items-start gap-3 p-3 border-2 border-[#2a2438]/10 bg-[#f1e3d3]/30"
                                                            >
                                                                <div
                                                                    className="w-2 h-2 mt-1.5 shrink-0"
                                                                    style={{ background: course.color }}
                                                                />
                                                                <p
                                                                    className="text-[#2a2438]/60 flex-1"
                                                                    style={{ fontFamily: "'VT323', monospace", fontSize: "1rem", lineHeight: 1.6 }}
                                                                >
                                                                    {objective}
                                                                </p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Topics */}
                                                <div>
                                                    <div className="flex items-center gap-2 mb-3">
                                                        <Lightbulb size={16} style={{ color: course.color }} />
                                                        <h4
                                                            className="text-[#2a2438]"
                                                            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.5rem" }}
                                                        >
                                                            KEY TOPICS
                                                        </h4>
                                                    </div>
                                                    <div className="flex flex-wrap gap-2">
                                                        {course.topics.map((topic) => (
                                                            <span
                                                                key={topic}
                                                                className="px-3 py-1.5 border-2 text-[#2a2438]/60"
                                                                style={{
                                                                    borderColor: course.color + "40",
                                                                    background: course.color + "10",
                                                                    fontFamily: "'VT323', monospace",
                                                                    fontSize: "0.95rem",
                                                                }}
                                                            >
                                                                {topic}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Major Projects */}
                                                <div>
                                                    <div className="flex items-center gap-2 mb-4">
                                                        <Code size={16} style={{ color: course.color }} />
                                                        <h4
                                                            className="text-[#2a2438]"
                                                            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.5rem" }}
                                                        >
                                                            MAJOR PROJECTS
                                                        </h4>
                                                    </div>
                                                    <div className="space-y-6">
                                                        {course.projects.map((project, idx) => (
                                                            <div
                                                                key={idx}
                                                                className="border-2 border-[#2a2438]/15 bg-[#f1e3d3]/40 overflow-hidden"
                                                                style={{ boxShadow: `2px 2px 0px ${course.color}20` }}
                                                            >
                                                                {/* Project Image */}
                                                                <div className="relative h-48 md:h-64 overflow-hidden border-b-2 border-[#2a2438]/10">
                                                                    <ImageWithFallback
                                                                        src={project.image}
                                                                        alt={project.name}
                                                                        className="w-full h-full object-cover"
                                                                        style={{ filter: "contrast(1.05) saturate(0.85)" }}
                                                                    />
                                                                    <div
                                                                        className="absolute inset-0"
                                                                        style={{
                                                                            background: `linear-gradient(180deg, transparent 0%, ${course.color}15 100%)`,
                                                                        }}
                                                                    />
                                                                </div>

                                                                {/* Project Details */}
                                                                <div className="p-5">
                                                                    <h5
                                                                        className="text-[#2a2438] mb-3"
                                                                        style={{
                                                                            fontFamily: "'Press Start 2P', cursive",
                                                                            fontSize: "0.55rem",
                                                                            lineHeight: 1.8,
                                                                        }}
                                                                    >
                                                                        {project.name}
                                                                    </h5>
                                                                    <p
                                                                        className="text-[#2a2438]/60 mb-4"
                                                                        style={{ fontFamily: "'VT323', monospace", fontSize: "1.05rem", lineHeight: 1.6 }}
                                                                    >
                                                                        {project.description}
                                                                    </p>

                                                                    {/* Technical Details */}
                                                                    <div className="mb-4">
                                                                        <p
                                                                            className="text-[#2a2438]/40 mb-2"
                                                                            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: "0.4rem" }}
                                                                        >
                                                                            TECHNICAL HIGHLIGHTS
                                                                        </p>
                                                                        <div className="space-y-2">
                                                                            {project.technicalDetails.map((detail, detailIdx) => (
                                                                                <div key={detailIdx} className="flex items-start gap-2">
                                                                                    <span
                                                                                        className="text-[#2a2438]/30 shrink-0"
                                                                                        style={{ fontFamily: "'VT323', monospace", fontSize: "0.9rem" }}
                                                                                    >
                                                                                        &gt;
                                                                                    </span>
                                                                                    <p
                                                                                        className="text-[#2a2438]/50 flex-1"
                                                                                        style={{ fontFamily: "'VT323', monospace", fontSize: "0.95rem", lineHeight: 1.5 }}
                                                                                    >
                                                                                        {detail}
                                                                                    </p>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>

                                                                    {/* Outcomes */}
                                                                    <div
                                                                        className="px-4 py-3 border-2"
                                                                        style={{
                                                                            borderColor: course.color + "40",
                                                                            background: course.color + "15",
                                                                        }}
                                                                    >
                                                                        <p
                                                                            className="mb-1"
                                                                            style={{
                                                                                color: course.color,
                                                                                fontFamily: "'Press Start 2P', cursive",
                                                                                fontSize: "0.35rem"
                                                                            }}
                                                                        >
                                                                            OUTCOME
                                                                        </p>
                                                                        <p
                                                                            className="text-[#2a2438]/60"
                                                                            style={{ fontFamily: "'VT323', monospace", fontSize: "1rem", lineHeight: 1.5 }}
                                                                        >
                                                                            {project.outcomes}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Course Metadata */}
                                                <div className="flex flex-wrap gap-4 pt-4 border-t border-[#2a2438]/10">
                                                    <div className="flex items-center gap-2 text-[#2a2438]/40">
                                                        <Award size={14} />
                                                        <span style={{ fontFamily: "'VT323', monospace", fontSize: "0.95rem" }}>
                                                            {course.credits} Credits
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-[#2a2438]/40">
                                                        <Calendar size={14} />
                                                        <span style={{ fontFamily: "'VT323', monospace", fontSize: "0.95rem" }}>
                                                            {course.semester}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-[#2a2438]/40">
                                                        <Users size={14} />
                                                        <span style={{ fontFamily: "'VT323', monospace", fontSize: "0.95rem" }}>
                                                            {course.professor}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}
