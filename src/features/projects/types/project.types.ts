export type ProjectStatus = "completed" | "in-development" | "planned";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectCaseStudy {
  objective: string;
  architecture: string;
  implementation: string;
  challenges: string;
  testing: string;
  lessons: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  status: ProjectStatus;
  description: string;
  technologies: string[];
  image?: string;
  screenshots?: ProjectScreenshot[];
  repositoryUrl?: string;
  liveUrl?: string;
  caseStudy: ProjectCaseStudy;
}
