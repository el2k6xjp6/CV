export interface Experience {
  company: string;
  location: string;
  period: string;
  role: string;
  techStack: string[];
  achievements: string[];
}

export interface Skill {
  category: string;
  items: Array<{
    name: string;
    /** Main strengths; highlighted on the website. */
    core?: boolean;
  }>;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
}

export interface Project {
  title: string;
  description: string;
  url?: string;
  techStack: string[];
  achievements: string[];
}

export interface PortfolioData {
  name: string;
  title: string;
  location: string;
  summary: string;
  experiences: Experience[];
  projects: Project[];
  skills: Skill[];
  education: Education[];
  contact: {
    email: string;
    linkedin: string;
    github: string;
  };
}
