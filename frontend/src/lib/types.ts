export type Project = {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription?: string | null;
  techStack: string[];
  imageUrl?: string | null;
  demoUrl?: string | null;
  repoUrl?: string | null;
  featured: boolean;
  category?: string | null;
  year?: number | null;
  accent?: string | null;
};

export type Profile = {
  name: string;
  role: string;
  tagline: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  skills: string[];
};
