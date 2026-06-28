export interface Skill {
  name: string;
  category: 'Databases' | 'Programming' | 'Data Engineering' | 'Data Visualization' | 'Data Tools';
  level: number; // 0 to 100
  details: string[];
}

export interface WorkExperience {
  role: string;
  company: string;
  location?: string;
  period: string;
  type: 'Full-time' | 'Internship';
  highlights: string[];
  metrics: { label: string; value: string }[];
}

export interface Project {
  title: string;
  category: 'Corporate' | 'Academic' | 'Internship';
  subtitle?: string;
  description: string[];
  technologies: string[];
  metrics?: { label: string; value: string }[];
}

export interface Certification {
  title: string;
  provider: string;
  highlights: string[];
}
