export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export interface Skill {
  id: number;
  name: string;
  level: number;          // 0-100
  levelLabel: SkillLevel;
  category: string;
  icon: string;
  color: string;
  yearsExp?: number;
}

export interface SkillCategory {
  name: string;
  icon: string;
  description: string;
  skills: Skill[];
}
