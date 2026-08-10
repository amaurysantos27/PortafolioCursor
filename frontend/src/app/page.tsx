import { ContactSection } from "@/components/ContactSection";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Hero } from "@/components/Hero";
import { SkillsMarquee } from "@/components/SkillsMarquee";
import { graphqlRequest } from "@/lib/graphql";
import {
  ALL_PROJECTS_QUERY,
  FEATURED_PROJECTS_QUERY,
  PROFILE_QUERY,
} from "@/lib/queries";
import type { Profile, Project } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [profileData, featuredData, allData] = await Promise.all([
    graphqlRequest<{ profile: Profile }>(PROFILE_QUERY),
    graphqlRequest<{ featuredProjects: Project[] }>(FEATURED_PROJECTS_QUERY),
    graphqlRequest<{ projects: Project[] }>(ALL_PROJECTS_QUERY),
  ]);

  const profile = profileData.profile;
  const featured = featuredData.featuredProjects;
  const projectCount = allData.projects.length;

  return (
    <>
      <Hero profile={profile} projectCount={projectCount} />
      <SkillsMarquee skills={profile.skills} />
      <FeaturedProjects projects={featured} />
      <ContactSection profile={profile} />
    </>
  );
}
