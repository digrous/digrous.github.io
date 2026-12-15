export type ProjectCategory =
  | "personal"
  | "research"
  | "academic"
  | "open-source";

export type ProjectStatus =
  | "development"
  | "completed"
  | "production"
  | "prototype"
  | "archived";

export interface Project {
  id: string;
  title: string;
  description: string;

  category: ProjectCategory;
  status: ProjectStatus;

  technologies: string[];

  featured?: boolean;
  confidential?: boolean;

  repositoryUrl?: string;
  liveUrl?: string;
  image?: string;

  highlights?: string[];
}