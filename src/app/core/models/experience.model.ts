export interface ExperienceItem {
  id: number;
  company: string;
  role: string;
  type: string;           // Full-time, Contract, Freelance
  location: string;
  startDate: string;
  endDate: string | 'Present';
  logo: string;
  color: string;
  responsibilities: string[];
  achievements: string[];
  techStack: string[];
  current: boolean;
}
