
export interface Publication {
  id: string;
  title: string;
  author: string;
  year: number;
  category: string;
  abstract: string;
  link: string;
}

export interface ResearchProject {
  id: string;
  title: string;
  description: string;
  leads: string[];
  status: 'Ongoing' | 'Completed';
  category: string;
  impactScore: number;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  interests: string[];
  bio: string;
  imageUrl: string;
  socials?: {
    linkedin?: string;
    scholar?: string;
    email?: string;
  };
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  imageUrl: string;
  readTime: string;
}

export enum Section {
  HERO = 'hero',
  ABOUT = 'about',
  FACULTY = 'faculty',
  PUBLICATIONS = 'publications',
  RESEARCH = 'research',
  BLOG = 'blog',
  CONTACT = 'contact'
}
