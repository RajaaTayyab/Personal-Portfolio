export const profile = {
  name: "Tayyab Ahmed Janjua",
  role: "AI Engineering Intern @ GrowthRise Solutions · Building Agentic & Generative AI Systems",
  location: "Islamabad, Pakistan",
  email: "tayyabjanjua14@gmail.com",
  github: "https://github.com/RajaaTayyab",
  linkedin: "https://www.linkedin.com/in/tayyab-ahmed-janjua-8479a7247/", 
  summary:
    "Software Engineering student with a growing interest in cloud computing and data science. Currently building agentic and generative AI systems as an AI Engineering Intern at GrowthRise Solutions, with prior DevOps experience at Eurus Technologies and a track record shipping RAG pipelines, multi-agent systems, and production APIs.",
  topSkills: ["Automation", "Artificial Neural Networks", "Prompt Engineering"],
};

export const experience = [
  {
    role: "AI Engineering Intern",
    company: "GrowthRise Solutions",
    period: "Jul 2026 – Present",
    points: [
      "Reverse engineered and documented automated workflows in a production ecommerce CRM to support onboarding and process handoff.",
      "Built a full-stack employee monitoring platform with 7-role RBAC, using FastAPI, PostgreSQL/TimescaleDB, React/TypeScript, and a MediaPipe-based desktop agent for real-time face/hand detection.",
      "Designed and deployed a remote MCP (Model Context Protocol) server enabling semantic memory for Claude, using Node.js, Express, Postgres/pgvector, and Gemini embeddings, hosted live on Render.",
      "Researched and implemented multi-agent orchestration using OpenClaw sub-agents, exploring agent swarming patterns for distributed task execution.",
    ],
  },
  {
    role: "DevOps Intern",
    company: "Eurus Technologies",
    period: "Jul 2025 – Sep 2025",
    points: [
      "Optimized system administration tasks by developing custom Bash scripts and automating routine maintenance.",
      "Built a 3-tier web application using Python (Flask API) for the backend, ensuring seamless data flow between the presentation and data layers.",
      "Configured cross-platform networking to link a local MySQL instance with a remote Apache server, managing firewall rules and network protocols for a stable, secure LAMP environment.",
      "Orchestrated containerization strategies with Docker and Docker Compose, writing custom YAML configs to manage multi-container environments, networking, and persistent data volumes.",
      "Automated CI/CD pipelines by implementing Jenkins and GitHub Actions, reducing manual deployment time.",
    ],
  },
];

export const projects = [
  {
    title: "Pakistan AI Travel Planner",
    tag: "Multi-Agent · Agentic AI",
    date: "Jun 2026",
    description:
      "Production multi-agent AI concierge for Pakistan tourism. Four specialist agents (Tool Use, ReAct, Prompt Chaining, Reflection) run in parallel via asyncio, grounded by live Google Search data. Featuring a Bilingual English/Urdu output with RTL layout.",
    stack: ["Python", "FastAPI", "Agentic AI", "Groq LLaMA-3.3", "Multi-Agent", "Serper API", "Multi Language"],
    codeUrl: "https://github.com/RajaaTayyab/Agentic-AI-Pakistan-Travel-PLanner",
    liveUrl: "https://agentic-ai-pakistan-travel-planner.onrender.com/",
  },
  {
    title: "Cinematrics Intelligence Dashboard",
    tag: "Data Analytics · Business Intelligence",
    date: "Dec 2025",
    description:
      "Interactive cinema analytics dashboard exploring 5,000 TMDB films, with dynamic filters for budget, revenue, ROI, ratings, and genres. Features a budget-vs-revenue scatter plot with a break-even line, genre ROI analysis, popularity trend visualizations, and a sortable top-10 movie leaderboard built in Streamlit with a custom dark cinematic theme.",
    stack: ["Python", "Pandas", "Streamlit", "Matplotlib", "Data Visualization", "EDA"],
    codeUrl: "https://github.com/RajaaTayyab/Data-Projects",
    liveUrl: "https://data-projects-7epqoypmgxxoaeepcrbl42.streamlit.app/",
  },
  {
    title: "AI-Powered RAG Chatbot",
    tag: "RAG · Vector Search · LLM",
    date: "Apr 2026",
    description:
      "Natural language querying over private PDF documents. Semantic search powered by Pinecone vector embeddings with Groq LLaMA-3.1 for generation zero hallucination on grounded data.",
    stack: ["Python", "FastAPI", "Pinecone", "LLaMA-3.1", "Vector DB", "RAG"],
    codeUrl: "https://github.com/RajaaTayyab/AI-Powered-RAG-Chatbot",
    liveUrl: null,
  },
  {
    title: "Multi-Agent FYP Proposal Evaluator",
    tag: "Agentic AI · LLM Orchestration",
    date: "2026",
    description:
      "An automated, multi-agent intelligent system engineered to evaluate Final Year Project (FYP) proposals. Systematically assesses project feasibility, methodologies, and architectural frameworks to streamline the academic review workflow.",
    stack: ["LangGraph", "CrewAI", "Multi-Agent Systems", "LLM Orchestration", "Pydantic", "Python"],
    codeUrl: "https://github.com/RajaaTayyab/Multi-Agent-FYP-Proposal-Evaluator",
    liveUrl: null,
  },
  {
    title:"RBAC Monitoring Platform",
    tag: "FullStack · Computer Vision",
    date: "2026",
    description:"An employee attentiveness monitoring platform featuring a 7-role RBAC backend, a real-time web dashboard, and a computer vision desktop agent for edge detection, automated flagging, and audit logging.",
    stack:["FastAPI", "React JS", "Next JS", "TypeScript", "MediaPipe","PostgreSQL", "TimeescaleDB", "Docker"],
    codeUrl:"https://github.com/RajaaTayyab/rbac_monitoring",
    liveUrl: null,
  },
  {
    title: "Disaster Response Simulator",
    tag: "Multi-Agent · Event-Driven",
    date: "2026",
    description:
      "Event-driven emergency simulation with intelligent Python agents. Models movement, routing, panic response, and triage configurable via YAML for realistic scenario tuning.",
    stack: ["Python", "Agents", "Event-Driven", "YAML", "Message Bus"],
    codeUrl: "https://github.com/RajaaTayyab/DisasterManagementSystem",
    liveUrl: null,
  },
];

export const stack = {
  "AI / ML": [
    "Python",
    "Pandas",
    "NumPy",
    "PyTorch",
    "scikit-learn",
    "TensorFlow",
    "LangGraph",
    "RAG",
    "Artificial Neural Networks",
    "MCP Servers",
    "OpenClaw Agents",
  ],
  Backend: ["FastAPI", "Flask", "Pydantic", "REST APIs", "n8n", "django", "Node.js"],
  Databases: ["MySQL", "MongoDB", "Redis", "Firebase", "Pinecone", "Supabase"],
  DevOps: ["Docker", "Nginx", "Jenkins", "GitHub Actions", "Bash", "ngrok"],
};

export const certifications = [
  {
    name: "Machine Learning Specialization",
    issuer: "Andrew Ng, Stanford University",
    url: "https://www.coursera.org/account/accomplishments/specialization/DHP4I3Q0Q1BT",
  },
  {
    name: "Introduction to Generative AI",
    issuer: "Google",
    url: "https://www.skills.google/public_profiles/af716ca3-807d-4fe4-baca-451f550dbf61/badges/25139388",
  },
  {
    name: "Claude 101",
    issuer: "Anthropic",
    url: "https://verify.skilljar.com/c/7ps2ivpbhtwh",
  },
];

export const education = [
  {
    school: "Air University, Islamabad, Pakistan",
    degree: "BS in Software Engineering",
    period: "Sep 2023 – Aug 2027",
  },
  {
    school: "Roots IVY International School",
    degree: "A Levels | Pre Engineering",
    period: "Aug 2021 - Aug 2023",
  },
  {
    school: "Roots IVY International School",
    degree: "IGCSE | Computer and General Sciences",
    period: "Aug 2019 - Aug 2020",
  },
];


