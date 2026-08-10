export const typeDefs = `#graphql
  type Project {
    id: ID!
    title: String!
    slug: String!
    description: String!
    longDescription: String
    techStack: [String!]!
    imageUrl: String
    demoUrl: String
    repoUrl: String
    featured: Boolean!
    category: String
    year: Int
    accent: String
  }

  type Profile {
    name: String!
    role: String!
    tagline: String!
    email: String!
    github: String!
    linkedin: String!
    location: String!
    skills: [String!]!
  }

  type Query {
    projects: [Project!]!
    project(id: ID, slug: String): Project
    featuredProjects: [Project!]!
    profile: Profile!
  }
`;
