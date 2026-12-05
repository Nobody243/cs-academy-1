import type { Level, LessonKind, Track } from "@/lib/data/types";

/** Lessons are written as "Title|kind|minutes" to keep the syllabus readable. */
type SeedLesson = `${string}|${LessonKind}|${number}`;

export interface SeedCourse {
  id: string;
  slug: string;
  code: string;
  title: string;
  summary: string;
  description: string;
  track: Track;
  level: Level;
  weeks: number;
  hoursPerWeek: number;
  topics: string[];
  outcomes: string[];
  featured?: boolean;
  instructorId: string;
  modules: [title: string, lessons: SeedLesson[]][];
}

export const seedCourses: SeedCourse[] = [
  {
    id: "c-python",
    slug: "programming-with-python",
    code: "CS 101",
    title: "Programming with Python",
    summary:
      "A first course in programming: values, control flow, functions and data, taught through small programs you write and test yourself.",
    description:
      "No experience is assumed. Each week pairs a short lecture with a lab where you write, run and debug real programs. By the end you will be comfortable reading unfamiliar code, breaking a problem into functions and writing tests that tell you when you have broken something.",
    track: "Foundations",
    level: "Beginner",
    weeks: 8,
    hoursPerWeek: 6,
    topics: ["Python", "Testing", "Debugging"],
    outcomes: [
      "Write programs of a few hundred lines using functions, lists and dictionaries",
      "Read a stack trace and find the line that caused it",
      "Write unit tests before changing working code",
      "Use the command line and a version control workflow",
    ],
    featured: true,
    instructorId: "t-kenji",
    modules: [
      [
        "Values and control flow",
        [
          "Running your first program|video|14",
          "Variables, types and expressions|video|22",
          "Conditionals and loops|video|26",
          "Lab: a number guessing game|lab|45",
        ],
      ],
      [
        "Functions",
        [
          "Defining and calling functions|video|20",
          "Scope and the call stack|reading|18",
          "Lab: refactoring into functions|lab|40",
        ],
      ],
      [
        "Working with data",
        [
          "Lists and iteration|video|24",
          "Dictionaries and sets|video|21",
          "Reading and writing files|video|17",
          "Lab: analysing a text file|lab|50",
        ],
      ],
      [
        "Writing code you can trust",
        [
          "Unit tests with pytest|video|23",
          "Debugging strategies|reading|15",
          "Checkpoint quiz|quiz|20",
        ],
      ],
    ],
  },
  {
    id: "c-dsa",
    slug: "data-structures-and-algorithms",
    code: "CS 201",
    title: "Data Structures and Algorithms",
    summary:
      "Arrays to graphs, with the analysis to back it up. Implement the classic structures yourself and learn to reason about cost.",
    description:
      "The core second course. You will implement each structure from scratch, analyse it, then use it to solve a problem where the naive approach is too slow. Assessment is by problem sets and labs rather than a final exam.",
    track: "Foundations",
    level: "Intermediate",
    weeks: 12,
    hoursPerWeek: 8,
    topics: ["Complexity", "Hashing", "Trees", "Graphs", "Dynamic programming"],
    outcomes: [
      "State and justify the time and space cost of an algorithm",
      "Choose a data structure by the operations a problem needs",
      "Implement hash tables, heaps, balanced trees and graph traversals",
      "Recognise problems with optimal substructure and solve them with dynamic programming",
    ],
    featured: true,
    instructorId: "t-mara",
    modules: [
      [
        "Analysis",
        [
          "What we count and why|video|18",
          "Asymptotic notation|video|25",
          "Recurrences and the master theorem|reading|30",
          "Problem session: analysing loops|lab|40",
        ],
      ],
      [
        "Linear structures and hashing",
        [
          "Dynamic arrays and amortised cost|video|22",
          "Linked lists, stacks and queues|video|20",
          "Hash functions and collision handling|video|28",
          "Lab: build a hash map|lab|60",
        ],
      ],
      [
        "Trees and heaps",
        [
          "Binary search trees|video|24",
          "Balancing: red-black trees|video|32",
          "Heaps and priority queues|video|21",
          "Checkpoint quiz|quiz|20",
        ],
      ],
      [
        "Graphs",
        [
          "Representations and traversal|video|26",
          "Shortest paths|video|30",
          "Minimum spanning trees|reading|25",
          "Lab: route planner|lab|60",
        ],
      ],
      [
        "Dynamic programming",
        [
          "Overlapping subproblems|video|24",
          "From recursion to tables|video|27",
          "Problem session: sequence alignment|lab|50",
        ],
      ],
    ],
  },
  {
    id: "c-react",
    slug: "frontend-engineering-with-react",
    code: "WEB 110",
    title: "Frontend Engineering with React",
    summary:
      "Build interfaces that are fast, accessible and maintainable, starting from HTML and ending with a tested React application.",
    description:
      "Starts with the platform (HTML, CSS, the DOM) before introducing React, so that the framework is something you understand rather than something you copy. Accessibility is assessed in every assignment.",
    track: "Web Engineering",
    level: "Beginner",
    weeks: 8,
    hoursPerWeek: 7,
    topics: ["HTML", "CSS", "TypeScript", "React", "Accessibility"],
    outcomes: [
      "Write semantic, keyboard-accessible markup",
      "Lay out responsive pages with modern CSS",
      "Model UI state with components, props and hooks",
      "Test components the way a user would use them",
    ],
    instructorId: "t-idris",
    modules: [
      [
        "The platform",
        [
          "Semantic HTML|video|20",
          "Layout with flexbox and grid|video|28",
          "Lab: a responsive article page|lab|45",
        ],
      ],
      [
        "TypeScript for the browser",
        [
          "Types, interfaces and narrowing|video|26",
          "The DOM and events|video|22",
          "Lab: a typed to-do list|lab|40",
        ],
      ],
      [
        "React",
        [
          "Components and props|video|24",
          "State and effects|video|30",
          "Forms and validation|video|25",
          "Lab: a searchable catalogue|lab|60",
        ],
      ],
      [
        "Quality",
        [
          "Accessibility auditing|reading|20",
          "Testing components|video|27",
          "Checkpoint quiz|quiz|15",
        ],
      ],
    ],
  },
  {
    id: "c-fullstack",
    slug: "full-stack-web-development",
    code: "WEB 240",
    title: "Full-Stack Web Development",
    summary:
      "Design, build and deploy a typed web application end to end: routing, data, authentication and the parts in between.",
    description:
      "A project course. Over fourteen weeks you build one application in stages, each stage reviewed like a pull request. Topics follow the needs of the project: HTTP, server rendering, relational data, sessions, deployment.",
    track: "Web Engineering",
    level: "Intermediate",
    weeks: 14,
    hoursPerWeek: 9,
    topics: ["Next.js", "PostgreSQL", "REST", "Authentication", "Deployment"],
    outcomes: [
      "Design a REST API and document its contract",
      "Model relational data and write safe queries",
      "Implement authentication and authorisation correctly",
      "Deploy an application and monitor it in production",
    ],
    featured: true,
    instructorId: "t-idris",
    modules: [
      [
        "HTTP and the server",
        [
          "Requests, responses and status codes|video|22",
          "Routing and handlers|video|24",
          "Lab: a JSON API for notes|lab|60",
        ],
      ],
      [
        "Data",
        [
          "Relational modelling|video|26",
          "Migrations and queries|video|28",
          "Validation at the boundary|reading|18",
          "Lab: persisting the notes app|lab|60",
        ],
      ],
      [
        "Rendering",
        [
          "Server and client components|video|30",
          "Forms, mutations and optimistic UI|video|27",
          "Caching and revalidation|reading|22",
        ],
      ],
      [
        "Identity",
        [
          "Sessions and cookies|video|25",
          "Authorisation and row level security|video|29",
          "Lab: adding accounts|lab|70",
        ],
      ],
      [
        "Shipping",
        [
          "Environments and secrets|reading|15",
          "Deploying and observing|video|24",
          "Capstone review|quiz|30",
        ],
      ],
    ],
  },
  {
    id: "c-sql",
    slug: "databases-and-sql",
    code: "SYS 120",
    title: "Databases and SQL",
    summary:
      "The relational model, practical SQL and enough about indexes and transactions to keep your data correct and your queries quick.",
    description:
      "Six weeks, one PostgreSQL database and a lot of queries. You will design a schema from a written brief, load it with data, and answer questions about it, then find out why some of your queries are slow.",
    track: "Systems",
    level: "Beginner",
    weeks: 6,
    hoursPerWeek: 6,
    topics: ["SQL", "PostgreSQL", "Schema design", "Indexes", "Transactions"],
    outcomes: [
      "Write joins, aggregates and window queries with confidence",
      "Normalise a schema and explain when not to",
      "Read a query plan and add the right index",
      "Use transactions and isolation levels deliberately",
    ],
    instructorId: "t-lucia",
    modules: [
      [
        "The relational model",
        [
          "Tables, keys and relationships|video|20",
          "Selecting and filtering|video|22",
          "Lab: first queries|lab|40",
        ],
      ],
      [
        "Asking harder questions",
        [
          "Joins|video|28",
          "Grouping and aggregates|video|24",
          "Window functions|video|26",
          "Lab: reporting queries|lab|50",
        ],
      ],
      [
        "Design and performance",
        [
          "Normalisation|reading|25",
          "Indexes and query plans|video|30",
          "Transactions and isolation|video|27",
          "Checkpoint quiz|quiz|20",
        ],
      ],
    ],
  },
  {
    id: "c-os",
    slug: "operating-systems",
    code: "SYS 310",
    title: "Operating Systems",
    summary:
      "Processes, memory and files from the inside. Write a shell, a scheduler and an allocator in C, and learn what your programs take for granted.",
    description:
      "A demanding systems course taught in C. Each unit ends with a lab where you build a simplified version of the mechanism you have just studied. Comfort with pointers and the command line is expected.",
    track: "Systems",
    level: "Advanced",
    weeks: 10,
    hoursPerWeek: 10,
    topics: ["C", "Processes", "Scheduling", "Virtual memory", "File systems"],
    outcomes: [
      "Explain what happens between typing a command and seeing its output",
      "Implement process creation, pipes and signals",
      "Compare scheduling and paging policies with measurements",
      "Reason about races and use locks correctly",
    ],
    instructorId: "t-mara",
    modules: [
      [
        "Processes",
        [
          "The process abstraction|video|24",
          "fork, exec and wait|video|28",
          "Pipes and redirection|video|22",
          "Lab: build a shell|lab|90",
        ],
      ],
      [
        "Scheduling",
        [
          "Policies and metrics|video|26",
          "Multi-level feedback queues|reading|25",
          "Lab: scheduler simulation|lab|75",
        ],
      ],
      [
        "Memory",
        [
          "Address spaces|video|24",
          "Paging and the TLB|video|32",
          "Page replacement|video|26",
          "Checkpoint quiz|quiz|20",
        ],
      ],
      [
        "Concurrency and storage",
        [
          "Threads and locks|video|30",
          "Condition variables|video|25",
          "File system layout|reading|28",
        ],
      ],
    ],
  },
  {
    id: "c-distributed",
    slug: "distributed-systems",
    code: "SYS 420",
    title: "Distributed Systems",
    summary:
      "What changes when one machine becomes many: time, failure, replication and consensus, studied through papers and a replicated key-value store.",
    description:
      "A seminar-style course built around reading primary sources and implementing the ideas. The term project is a fault-tolerant key-value store that survives the failures we inject into it.",
    track: "Systems",
    level: "Advanced",
    weeks: 10,
    hoursPerWeek: 9,
    topics: ["Replication", "Consensus", "Consistency models", "Go"],
    outcomes: [
      "Describe the guarantees of common consistency models",
      "Implement leader election and log replication",
      "Design tests that inject partitions and crashes",
      "Read and critique a systems paper",
    ],
    instructorId: "t-lucia",
    modules: [
      [
        "Time and failure",
        [
          "Why distribution is hard|video|22",
          "Clocks and ordering|video|28",
          "Failure models|reading|20",
        ],
      ],
      [
        "Replication",
        [
          "Primary-backup replication|video|26",
          "Quorums|video|24",
          "Lab: a replicated register|lab|80",
        ],
      ],
      [
        "Consensus",
        [
          "The consensus problem|video|25",
          "Raft: elections|video|30",
          "Raft: log replication|video|32",
          "Lab: fault-tolerant key-value store|lab|120",
        ],
      ],
    ],
  },
  {
    id: "c-ml",
    slug: "machine-learning-foundations",
    code: "DATA 230",
    title: "Machine Learning Foundations",
    summary:
      "Supervised learning from linear regression to gradient-boosted trees, with honest evaluation at every step.",
    description:
      "Covers the methods that solve most practical problems and the statistics needed to know whether they worked. You will implement the simple models from scratch in NumPy before reaching for a library.",
    track: "Data & ML",
    level: "Intermediate",
    weeks: 12,
    hoursPerWeek: 8,
    topics: ["Python", "NumPy", "Regression", "Classification", "Evaluation"],
    outcomes: [
      "Frame a problem as supervised learning and choose a baseline",
      "Implement linear and logistic regression with gradient descent",
      "Diagnose over- and under-fitting from learning curves",
      "Report results with appropriate metrics and uncertainty",
    ],
    featured: true,
    instructorId: "t-priya",
    modules: [
      [
        "Foundations",
        [
          "Learning from data|video|20",
          "Linear regression|video|28",
          "Gradient descent|video|26",
          "Lab: regression from scratch|lab|60",
        ],
      ],
      [
        "Classification",
        [
          "Logistic regression|video|27",
          "Decision trees|video|24",
          "Ensembles and boosting|video|30",
          "Lab: a tabular classifier|lab|60",
        ],
      ],
      [
        "Evaluation",
        [
          "Train, validation and test|video|22",
          "Metrics beyond accuracy|reading|20",
          "Leakage and other ways to fool yourself|reading|18",
          "Checkpoint quiz|quiz|20",
        ],
      ],
    ],
  },
  {
    id: "c-security",
    slug: "applied-security",
    code: "SEC 250",
    title: "Applied Security",
    summary:
      "Find, exploit and fix the vulnerabilities that actually appear in web applications, inside an isolated lab environment.",
    description:
      "A hands-on course. Each week you attack a deliberately vulnerable service in a sandbox, then write the patch and a short incident report. Covers the common web vulnerability classes, applied cryptography and threat modelling.",
    track: "Security",
    level: "Intermediate",
    weeks: 8,
    hoursPerWeek: 7,
    topics: ["Web security", "Cryptography", "Threat modelling"],
    outcomes: [
      "Identify injection, broken access control and session flaws in code review",
      "Use cryptographic primitives without inventing your own",
      "Write a threat model for a small system",
      "Communicate a vulnerability clearly to the people who must fix it",
    ],
    instructorId: "t-tobias",
    modules: [
      [
        "Thinking like an attacker",
        [
          "Threat modelling|video|24",
          "The web security model|video|26",
          "Lab: mapping an attack surface|lab|45",
        ],
      ],
      [
        "Common vulnerabilities",
        [
          "Injection|video|28",
          "Cross-site scripting|video|25",
          "Broken access control|video|27",
          "Lab: exploit and patch|lab|75",
        ],
      ],
      [
        "Defences",
        [
          "Applied cryptography|video|30",
          "Secrets and key management|reading|18",
          "Writing an incident report|reading|15",
          "Checkpoint quiz|quiz|20",
        ],
      ],
    ],
  },
];
