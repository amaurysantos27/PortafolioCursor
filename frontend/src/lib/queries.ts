export const PROFILE_QUERY = `
  query Profile {
    profile {
      name
      role
      tagline
      email
      github
      linkedin
      location
      skills
    }
  }
`;

export const FEATURED_PROJECTS_QUERY = `
  query FeaturedProjects {
    featuredProjects {
      id
      title
      slug
      description
      techStack
      imageUrl
      demoUrl
      repoUrl
      featured
      category
      year
      accent
    }
  }
`;

export const ALL_PROJECTS_QUERY = `
  query AllProjects {
    projects {
      id
      title
      slug
      description
      longDescription
      techStack
      imageUrl
      demoUrl
      repoUrl
      featured
      category
      year
      accent
    }
  }
`;

export const PROJECT_BY_SLUG_QUERY = `
  query ProjectBySlug($slug: String!) {
    project(slug: $slug) {
      id
      title
      slug
      description
      longDescription
      techStack
      imageUrl
      demoUrl
      repoUrl
      featured
      category
      year
      accent
    }
  }
`;
