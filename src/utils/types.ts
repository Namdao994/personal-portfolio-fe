export interface PortfolioFile {
  title: string;
  viewer: string;
  preview: string;
}

export interface PanelRef {
  collapse(): void;
  expand(): void;
  getId(): string;
  getSize(): number;
  isCollapsed(): boolean;
  isExpanded(): boolean;
  resize(size: number): void;
}

export type Account = {
  role: string;
  email: string;
  password: string;
};

export type Video = {
  link: string;
  poster: string;
};

export type ProjectLinkPreview = {
  baseUrl: string;
  accounts: Account[];
};

export interface Project {
  id: string;
  name: string;
  shortName: string;
  shortDescription: string;
  longDescription: string;
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  status: 'completed' | 'in-progress' | 'planned';
  contributors: number;
  category: string;
  domain: string;
  techStack: string[];
  features: string[];
  imgs: string[];
  videos: Video[];
  links: {
    demo: string;
    github: string;
    figma: string;
    preview: ProjectLinkPreview;
  };
  keyResponsibilities: string[];
  achievements: string[];
  lessons: string[];
}
