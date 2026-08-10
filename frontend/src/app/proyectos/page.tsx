import Link from "next/link";
import { ProjectGallery } from "@/components/ProjectGallery";
import { SectionReveal } from "@/components/SectionReveal";
import { graphqlRequest } from "@/lib/graphql";
import { ALL_PROJECTS_QUERY } from "@/lib/queries";
import type { Project } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Proyectos · Portafolio",
};

export default async function ProjectsPage() {
  const data = await graphqlRequest<{ projects: Project[] }>(ALL_PROJECTS_QUERY);

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-28">
      <SectionReveal>
        <Link
          href="/"
          className="text-sm text-zinc-500 transition hover:text-white"
        >
          ← Inicio
        </Link>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.3em] text-indigo-400">
          Galería
        </p>
        <h1 className="font-display mt-2 text-4xl font-bold md:text-5xl">
          Todos los proyectos
        </h1>
        <p className="mt-4 max-w-2xl text-zinc-400">
          Explora el trabajo completo. Filtra por categoría y abre cada proyecto
          para ver detalles, stack y enlaces.
        </p>
      </SectionReveal>

      <div className="mt-12">
        <ProjectGallery projects={data.projects} />
      </div>
    </div>
  );
}
