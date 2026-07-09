export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  duration: string;
  teamSize: string;
  role: string;
  featured: boolean;
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  employmentType: string;
  bullets?: string[];
  description?: string;
}
