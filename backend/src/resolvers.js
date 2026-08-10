import { projects, profile } from "./data/projects.js";

export const resolvers = {
  Query: {
    projects: () => projects,
    featuredProjects: () => projects.filter((p) => p.featured),
    project: (_, { id, slug }) => {
      if (id) return projects.find((p) => p.id === id) ?? null;
      if (slug) return projects.find((p) => p.slug === slug) ?? null;
      return null;
    },
    profile: () => profile,
  },
};
