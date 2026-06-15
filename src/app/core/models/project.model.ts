export type ProjectStatus = 'Completed' | 'In Progress' | 'Archived';
export type ProjectCategory = 'Full Stack' | 'AI/ML' | 'Frontend' | 'Backend' | 'Mobile' | 'Data Science';

export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription?: string;
  thumbnail: string;
  techStack: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  year: number;
  highlights?: string[];
}
