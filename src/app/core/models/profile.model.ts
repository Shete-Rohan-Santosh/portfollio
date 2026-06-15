export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  grade?: string;
  icon: string;
}

export interface Stat {
  label: string;
  value: string;
  icon: string;
  suffix?: string;
}

export interface Profile {
  name: string;
  title: string;
  roles: string[];
  bio: string;
  summary: string;
  location: string;
  email: string;
  phone?: string;
  avatar: string;
  resumeUrl: string;
  available: boolean;
  socialLinks: SocialLink[];
  education: Education[];
  stats: Stat[];
}
