/**
 * Portfolio Data Store
 * ---------------------------------------------------------------------------
 * Centralized data for Aryan Pal's AI Engineer & Software Developer portfolio.
 */

export const HERO_DATA = {
  status: "Available for opportunities",
  name: "Aryan Pal",
  roles: [
    { text: "AI Engineer", color: "#2563eb" },
    { text: "Software Developer", color: "#7c3aed" }
  ],
  bio: "Sophomore at Xavier Institute of Engineering building RAG voice assistants, ML document forensics, and real-time web applications.",
  socials: {
    github: "https://github.com/aryanpalv01-png",
    linkedin: "https://www.linkedin.com/in/aryan-pal-5170b132b/",
    leetcode: "https://leetcode.com/u/Aryan_Pal8820/",
    email: "aryanpalv01@gmail.com"
  }
};

export const ABOUT_ME = {
  eyebrow: "About Me",
  title: "Who I Am",
  paragraphs: [
    "I'm Aryan Pal, a Sophomore at Xavier Institute of Engineering and an AI Engineer who loves turning frontier models and ideas into real, shipped products.",
    "From an in-campus marketplace used by 50+ students to a RAG-based desktop voice assistant and CAT-Net fake document forensics, I build end-to-end systems that solve real problems."
  ],
  stats: [
    { value: "3+", label: "Shipped Projects" },
    { value: "XIE", label: "Sophomore · B.E." },
    { value: "India", label: "AI & Full-Stack" }
  ],
  codeFile: "about-me.ts",
  githubUsername: "aryanpalv01-png",
  githubUrl: "https://github.com/aryanpalv01-png",
  profileObj: {
    name: "Aryan Pal",
    role: "AI Engineer",
    college: "Xavier Institute of Engineering",
    year: "Sophomore",
    focus: ["LLM Agents", "RAG Systems", "ML Forensics"],
    languages: ["Python", "JavaScript", "TypeScript"],
    currentlyBuilding: "intelligent, real-world AI apps",
    openTo: "internships & collaborations"
  }
};

export const TECH_STACK_ROWS = [
  {
    id: "ai-ml",
    direction: "left",
    speed: "28s",
    items: [
      { id: "python", name: "Python" },
      { id: "pytorch", name: "PyTorch" },
      { id: "rag", name: "RAG Pipelines" },
      { id: "llm", name: "Prompt Engineering" },
      { id: "vision", name: "CAT-Net & Vision" },
      { id: "voice", name: "Voice AI" }
    ]
  },
  {
    id: "web-core",
    direction: "right",
    speed: "32s",
    items: [
      { id: "react", name: "React.js" },
      { id: "nextjs", name: "Next.js" },
      { id: "typescript", name: "TypeScript" },
      { id: "javascript", name: "JavaScript" },
      { id: "html", name: "HTML5" },
      { id: "css", name: "CSS3" }
    ]
  },
  {
    id: "tools-deploy",
    direction: "left",
    speed: "26s",
    items: [
      { id: "git", name: "Git" },
      { id: "github", name: "GitHub" },
      { id: "vscode", name: "VS Code" },
      { id: "vercel", name: "Vercel" },
      { id: "api", name: "REST APIs" },
      { id: "linux", name: "Linux" }
    ]
  }
];

export const PROJECTS = [
  {
    id: "xie-connect",
    category: "fullstack",
    visualClass: "visual-blue",
    badge: "Campus Marketplace",
    metricLabel: "Active Users",
    metricValue: "50+",
    tags: ["Full-Stack", "Real-Time Chat"],
    year: "2026",
    title: "XIE - Connect — In-Campus Marketplace",
    description:
      "An In-Campus Marketplace Web Application used by 50+ users with 7+ successful transactions, featuring real-time chatting and peer-to-peer doubt solving.",
    tech: "Next.js · Real-Time Chat · Auth · Marketplace",
    image: "assets/projects/xie-connect.jpg",
    liveUrl: "https://xie-connect.vercel.app/",
    githubUrl: "https://github.com/aryanpalv01-png/XIE-Connect"
  },
  {
    id: "broshinki",
    category: "rag-voice",
    visualClass: "visual-ice",
    badge: "RAG Voice Assistant",
    metricLabel: "Workflow",
    metricValue: "Hands-Free",
    tags: ["RAG", "Desktop Automation"],
    year: "2026",
    title: "Broshinki — RAG Desktop Voice Assistant",
    description:
      "A RAG-based desktop voice assistant engineered for local automation tasks, combining speech-to-text, context-aware retrieval, and OS command execution.",
    tech: "Python · RAG · Voice Pipeline · Desktop Automation",
    image: "assets/projects/broshinki.jpg",
    liveUrl: null,
    githubUrl: "https://github.com/aryanpalv01-png/Broshinki"
  },
  {
    id: "veriscan",
    category: "ml-vision",
    visualClass: "visual-indigo",
    badge: "Document Forensics",
    metricLabel: "Detection",
    metricValue: "CAT-Net+",
    tags: ["Machine Learning", "Forensics"],
    year: "2026",
    title: "VeriScan — Fake Document Detector",
    description:
      "An ML-based forensic verification tool for identifying forged and tampered documents using CAT-Net compression artifact analysis alongside a secondary verification model.",
    tech: "PyTorch · CAT-Net · Dual-Model ML · Web App",
    image: "assets/projects/veriscan.jpg",
    liveUrl: "https://sih-2026-mauve.vercel.app/",
    githubUrl: "https://github.com/aryanpalv01-png/VERISCAN"
  }
];

export const CASE_STUDIES = {
  "xie-connect": {
    category: "In-Campus Marketplace & Real-Time Chat",
    year: "2026",
    title: "XIE - Connect",
    summary:
      "An In-Campus Marketplace Web Application built for students to buy, sell, and exchange campus essentials with real-time chatting and peer doubt solving.",
    bullets: [
      "Adopted by 50+ active campus users with 7+ completed peer-to-peer transactions.",
      "Implemented real-time messaging for instant buyer-seller negotiation and live doubt solving.",
      "Designed a clean, mobile-friendly listing and discovery experience tailored for campus communities."
    ],
    metrics: [
      { label: "Campus Users", value: "50+" },
      { label: "Transactions", value: "7+" },
      { label: "Messaging", value: "Real-Time" }
    ],
    image: "assets/projects/xie-connect.jpg",
    liveUrl: "https://xie-connect.vercel.app/",
    githubUrl: "https://github.com/aryanpalv01-png/XIE-Connect"
  },
  broshinki: {
    category: "RAG & Desktop Voice Automation",
    year: "2026",
    title: "Broshinki — RAG Desktop Voice Assistant",
    summary:
      "A Retrieval-Augmented Generation (RAG) desktop voice assistant built to understand spoken commands, retrieve relevant personal/system context, and automate everyday desktop tasks.",
    bullets: [
      "Integrated a voice capture & speech-to-text pipeline for natural hands-free command triggering.",
      "Added a RAG knowledge layer so responses and actions are grounded in indexed local documents and context.",
      "Built modular desktop automation tools to launch apps, manage workflows, and execute multi-step tasks."
    ],
    metrics: [
      { label: "Interaction", value: "Voice-First" },
      { label: "Grounding", value: "RAG Pipeline" },
      { label: "Target", value: "Desktop OS" }
    ],
    image: "assets/projects/broshinki.jpg",
    liveUrl: null,
    githubUrl: "https://github.com/aryanpalv01-png/Broshinki"
  },
  veriscan: {
    category: "ML Document Forensics",
    year: "2026",
    title: "VeriScan — Fake Document Detection",
    summary:
      "A machine learning verification system engineered to detect forged, spliced, or tampered documents by combining CAT-Net compression artifact localization with a complementary verification model.",
    bullets: [
      "Leveraged CAT-Net (Compression Artifact Tracing Network) to detect subtle JPEG/DCT tampering and splicing regions.",
      "Paired CAT-Net with a secondary verification model to cross-check document consistency and improve detection reliability.",
      "Deployed an accessible web interface for uploading and inspecting suspicious documents in real time."
    ],
    metrics: [
      { label: "Primary Model", value: "CAT-Net" },
      { label: "Architecture", value: "Dual-Model" },
      { label: "Use Case", value: "Anti-Forgery" }
    ],
    image: "assets/projects/veriscan.jpg",
    liveUrl: "https://sih-2026-mauve.vercel.app/",
    githubUrl: "https://github.com/aryanpalv01-png/VERISCAN"
  }
};
