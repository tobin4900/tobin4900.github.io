/**
 * Featured projects.
 *
 * Source of truth: the resume. Do not add features, links, screenshots or
 * results that are not real. Optional fields are simply hidden when absent:
 *
 *  - `links`: add any of github, website, demo, playStore, appStore. Each real URL
 *    you add shows its own button on the card and in the details dialog.
 *  - To add a new project (e.g. a mobile app), copy an existing entry, set
 *    `platform` and fill in only facts that are true.
 *  - `image`: add a screenshot to /public/projects/ (e.g. "/projects/smarthire.png")
 *    and it replaces the illustrative placeholder preview.
 */

export type Project = {
  id: string;
  name: string;
  kind: "Client engagement (anonymised)" | "Personal project";
  platform: "Web" | "Mobile" | "Web & Mobile" | "AI & Backend";
  /** Optional real screenshot, path under /public. */
  image?: string;
  tagline: string;
  description: string;
  features: string[];
  stack: string[];
  result?: { value: string; label: string };
  links?: {
    github?: string;
    website?: string;
    demo?: string;
    playStore?: string;
    appStore?: string;
  };
  /** Shown on the card and in the dialog when set. */
  note?: string;
  featured?: boolean;
  details: {
    problem: string;
    solution: string;
    /** High-level flow, derived from the technologies used. */
    architecture: { steps: { label: string; detail: string }[]; note: string };
    implementation: string[];
    highlights: string[];
  };
};

export const projects: Project[] = [
  {
    id: "enterprise-ai",
    name: "Enterprise AI Solutions",
    kind: "Client engagement (anonymised)",
    platform: "AI & Backend",
    featured: true,
    tagline: "RAG chatbots and SQL-driven applications for an enterprise real-estate client.",
    description:
      "Production AI applications that let users get answers from business data, backed by FastAPI services and PostgreSQL.",
    features: [
      "RAG chatbots built on LLMs",
      "SQL-driven application logic over PostgreSQL",
      "AI workflows with LangChain, integrating external tools and multi-step processing",
      "Backend APIs handling 10,000+ daily requests",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "LLMs", "RAG", "LangChain", "Docker", "React"],
    result: { value: "40%", label: "reduction in query resolution time" },
    note: "Client details are confidential.",
    details: {
      problem:
        "Users of an enterprise real-estate system needed answers to their queries from the data the business holds, and resolving those queries took longer than it needed to.",
      solution:
        "I built production RAG chatbots and SQL-driven applications that use LLMs to answer queries against the client's data, exposed through reliable FastAPI services. This reduced query resolution time by 40%.",
      architecture: {
        steps: [
          { label: "Client interface", detail: "React.js front end used by end users" },
          { label: "FastAPI service", detail: "Validated REST endpoints with error handling" },
          { label: "AI workflow", detail: "LangChain, RAG retrieval and SQL-driven steps with LLMs" },
          { label: "PostgreSQL", detail: "Relational data the answers are grounded in" },
        ],
        note: "High-level view based on the technologies used. Client-specific architecture is confidential.",
      },
      implementation: [
        "Developed backend services and RESTful APIs in Python with FastAPI, focused on maintainable code, reliability and debugging.",
        "Implemented API validation, database interactions, testing and error handling on endpoints serving 10,000+ requests a day.",
        "Built AI workflows with LangChain that integrate external tools and multi-step processing into the backend.",
        "Developed and tested React.js interfaces, and containerised application components with Docker for consistent development and deployment.",
      ],
      highlights: [
        "40% reduction in query resolution time",
        "10,000+ daily API requests handled",
        "Running in production for an enterprise client",
        "Delivered both RAG chatbots and SQL-driven applications",
      ],
    },
  },
  {
    id: "smarthire",
    name: "SmartHire",
    kind: "Personal project",
    platform: "AI & Backend",
    tagline: "AI resume analyser that produces structured data, ATS match scores and feedback.",
    description:
      "A backend application that processes resumes with the Google Gemini API and turns them into structured qualifications and actionable feedback.",
    features: [
      "Processes resumes and extracts structured qualifications",
      "Generates ATS match scores",
      "Produces feedback on each resume",
    ],
    stack: ["Python", "FastAPI", "Google Gemini API", "MongoDB"],
    links: {
      // github: "https://github.com/...",
      // website: "https://...",
      // playStore: "https://play.google.com/store/apps/details?id=...",
    },
    details: {
      problem:
        "Resumes are unstructured documents, which makes it hard to compare them against a role consistently or to give candidates clear feedback.",
      solution:
        "SmartHire is a FastAPI backend that sends resume content to the Google Gemini API, extracts structured qualifications, and returns an ATS match score together with feedback.",
      architecture: {
        steps: [
          { label: "Resume input", detail: "Resume content submitted to the API" },
          { label: "FastAPI backend", detail: "Python service that orchestrates processing" },
          { label: "Gemini API", detail: "LLM extraction of qualifications, scoring and feedback" },
          { label: "MongoDB", detail: "Document database used by the application" },
        ],
        note: "High-level view based on the technologies used.",
      },
      implementation: [
        "Built the backend in Python with FastAPI.",
        "Integrated the Google Gemini API to extract structured qualifications from resumes.",
        "Generated ATS match scores and written feedback from the extracted data.",
        "Used MongoDB as the application's database.",
      ],
      highlights: [
        "Turns unstructured resumes into structured data",
        "Returns a match score plus feedback, not just raw extraction",
        "Practical LLM integration behind a clean REST backend",
      ],
    },
  },
  {
    id: "stockinsight",
    name: "StockInsight Pro",
    kind: "Personal project",
    platform: "Web",
    tagline: "Stock market dashboard with a FastAPI backend and cached data.",
    description:
      "A dashboard that processes market data through a Python/FastAPI REST API and displays it with React.js and Chart.js.",
    features: [
      "REST API that processes market data",
      "React.js dashboard with Chart.js visualisations",
      "SQLite caching for faster responses",
    ],
    stack: ["Python", "FastAPI", "React.js", "Chart.js", "SQLite"],
    result: { value: "40%", label: "faster API response times" },
    links: {
      // github: "https://github.com/...",
      // website: "https://...",
      // playStore: "https://play.google.com/store/apps/details?id=...",
    },
    details: {
      problem:
        "Market data has to be fetched, processed and presented clearly, and repeatedly requesting the same data makes a dashboard slower than it should be.",
      solution:
        "StockInsight Pro exposes market data through a FastAPI REST API and renders it in a React.js and Chart.js dashboard. A SQLite caching layer reduced API response times by 40%.",
      architecture: {
        steps: [
          { label: "React + Chart.js", detail: "Dashboard that visualises the data" },
          { label: "FastAPI REST API", detail: "Processes and serves market data" },
          { label: "SQLite cache", detail: "Stores results to avoid repeated work" },
        ],
        note: "High-level view based on the technologies used.",
      },
      implementation: [
        "Built the REST API in Python with FastAPI to process market data.",
        "Built the front end with React.js and Chart.js.",
        "Added SQLite caching in the backend to cut response times.",
      ],
      highlights: [
        "40% faster API response times from caching",
        "Clear separation between API and dashboard",
      ],
    },
  },
  {
    id: "canvas-editor",
    name: "Collaborative Canvas Editor",
    kind: "Personal project",
    platform: "Web",
    tagline: "A real-time editor where several people work on one canvas.",
    description:
      "A collaborative application built with React.js, Firebase and Firestore that keeps multiple users in sync.",
    features: [
      "Real-time, multi-user synchronisation",
      "Object-locking so users do not overwrite each other",
    ],
    stack: ["React.js", "Firebase", "Firestore"],
    links: {
      // github: "https://github.com/...",
      // website: "https://...",
      // playStore: "https://play.google.com/store/apps/details?id=...",
    },
    details: {
      problem:
        "When several people edit the same canvas at once, changes can conflict and one person's work can overwrite another's.",
      solution:
        "The editor synchronises state between users in real time using Firebase and Firestore, and uses object-locking to prevent conflicting edits to the same object.",
      architecture: {
        steps: [
          { label: "React.js clients", detail: "Each user's canvas interface" },
          { label: "Firebase / Firestore", detail: "Shared real-time state between all users" },
        ],
        note: "High-level view based on the technologies used.",
      },
      implementation: [
        "Built the canvas interface with React.js.",
        "Implemented multi-user synchronisation with Firebase and Firestore.",
        "Implemented object-locking so only one user edits an object at a time.",
      ],
      highlights: [
        "Real-time synchronisation across users",
        "Conflict avoidance through object-locking",
      ],
    },
  },
];
