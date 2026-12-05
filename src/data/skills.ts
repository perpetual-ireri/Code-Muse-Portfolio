import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  { category: "Frontend", icon: "layout", skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS"] },
  { category: "Backend", icon: "server", skills: ["Node.js", "PHP", "Laravel", "Python", "REST APIs", "Backend Architecture"] },
  { category: "Databases", icon: "database", skills: ["MySQL", "PostgreSQL", "MongoDB"] },
  { category: "Mobile", icon: "smartphone", skills: ["Flutter", "Dart"] },
  { category: "Game Development", icon: "gamepad-2", skills: ["Unreal Engine", "C++", "Blueprints", "Unreal Editor for Fortnite", "Verse"] },
  { category: "AI & Automation", icon: "sparkles", skills: ["AI API Integrations", "AI-Powered Applications", "Workflow Automation", "LLM Integrations", "Intelligent Systems"] },
  { category: "Tools & Infrastructure", icon: "wrench", skills: ["Git", "GitHub", "Docker", "Linux", "Firebase", "Vercel"] },
];
