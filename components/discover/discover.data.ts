import { Skill } from "@/features/skills/skills.interface";

export type Organization = {
  id: string;
  name: string;
  slug: string;
  description: string;
  industry: string;
  logo: string;
  initials: string;
  members: number;
  location: string;
  verified?: boolean;
  tags: string[];
};

export const trendingSkills = [
  "React",
  "TypeScript",
  "Product Design",
  "AI Engineering",
  "Node.js",
  "Leadership",
];

export const discoveryCategories = [
  { label: "Software Engineering", icon: "Code2" },
  { label: "Product & Design", icon: "Palette" },
  { label: "Artificial Intelligence", icon: "BrainCircuit" },
  { label: "Leadership", icon: "Users" },
];
