export interface Project {
  slug: string;
  title: string;
  category: string;
  status: "live" | "development" | "concept";
  shortDescription: string;
  overview: string;
  problem: string;
  solution: string;
  objectives: string[];
  technicalApproach: string[];
  architecture?: string[];
  features: string[];
  technologies: string[];
  images: string[];
  liveUrl?: string;
  repoUrl?: string;
  role?: string;
  hidden?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  type: string;
  location: string;
  startDate: string;
  endDate: string | "Present";
  responsibilities: string[];
  technologies: string[];
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  problemSolved: string;
  deliverables: string[];
}