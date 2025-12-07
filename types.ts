export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  category: 'IoT' | 'Web' | 'Automation' | 'AI' | 'Other';
  images: string[];
  features?: string[];
  technologies: string[];
  timeline?: string;
  role?: string;
  link?: string;
  github?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  technologies: string[];
}

export interface SkillCategory {
  name: string;
  skills: string[];
}