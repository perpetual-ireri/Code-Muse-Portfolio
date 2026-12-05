export interface AIProject {
  title: string;
  status: "Concept" | "Prototype" | "In Development";
  description: string;
}

export const aiProjects: AIProject[] = [
  {
    title: "AI Business Assistant",
    status: "Concept",
    description: "A workflow assistant concept for business process automation and content generation.",
  },
  {
    title: "Intelligent Document Processing",
    status: "Prototype",
    description: "Prototype pipeline for extracting structured data from documents using LLM integrations.",
  },
  {
    title: "AI Customer Support",
    status: "Concept",
    description: "AI-assisted support system concept layered on top of business help content.",
  },
  {
    title: "Automated Workflow Systems",
    status: "Prototype",
    description: "Automation experiments connecting tools and reducing manual operations.",
  },
  {
    title: "AI Market Analysis Tools",
    status: "Concept",
    description: "Concept for AI-assisted interpretation of market data — related to Algorynth.",
  },
];

export const algorynth = {
  name: "Algorynth",
  tagline: "Experimental Algorithmic Trading Technology",
  description:
    "An envisioned platform focused on automated trading tools, market scanning, trading strategy backtesting and broker integration. Algorynth is in development and not yet an established commercial product.",
  broker: "Deriv",
  phases: [
    { n: "01", title: "Backtesting", detail: "Evaluate strategies against historical market data." },
    { n: "02", title: "Demo Trading", detail: "Test strategies in a simulated broker environment." },
    { n: "03", title: "Live Automation", detail: "Deploy validated strategies to live broker execution." },
  ],
};
