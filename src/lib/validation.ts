import { z } from "zod";

export const PROJECT_TYPES = [
  "Website Development",
  "Software Development",
  "Backend Systems",
  "Mobile Application",
  "AI & Automation",
  "E-commerce",
  "Payment Integration",
  "Game Development",
  "Other",
] as const;

export const BUDGET_RANGES = [
  "Under KES 50,000",
  "KES 50,000 – 150,000",
  "KES 150,000 – 500,000",
  "KES 500,000+",
  "Not sure yet",
] as const;

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name").max(100),
  email: z.string().email("Please enter a valid email"),
  company: z.string().max(120).optional().or(z.literal("")),
  projectType: z.enum(PROJECT_TYPES),
  budget: z.enum(BUDGET_RANGES).optional().or(z.literal("")),
  message: z.string().min(20, "Please describe your project (min 20 characters)").max(5000),
  // Anti-spam honeypot: must be empty
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
