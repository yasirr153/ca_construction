export interface Project {
  id: string;
  title: string;
  category: 'commercial' | 'residential' | 'restoration';
  location: string;
  year: number;
  cost: string;
  squareFeet: string;
  description: string;
  image: string;
  beforeImage?: string;
  achievements: string[];
}

export interface ProcessStep {
  phase: string;
  title: string;
  description: string;
  duration: string;
  details: string[];
  blueprintCode: string;
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  subtext: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  videoUrl?: string; // or placeholder indicating high-quality cinematic link
  rating: number;
  tags: string[];
}
