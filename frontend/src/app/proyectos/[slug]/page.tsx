import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionReveal } from "@/components/SectionReveal";
import { graphqlRequest } from "@/lib/graphql";
import { PROJECT_BY_SLUG_QUERY } from "@/lib/queries";
import type { Project } from "@/lib/types";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  try {
    const data = await graphqlRequest<{ project: Project | null }>(
      PROJECT_BY_SLUG_QUERY,
      { slug },
    );
    if (!data.project) return { title: "Proyecto no encontrado" };
    return {
      title: `${data.project.title} · Portafolio`,
      description: data.project.description,
    };
  } catch {
    return { title: "Proyecto" };
  }
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const data = await graphqlRequest<{ project: Project | null }>(
    PROJECT_BY_SLUG_QUERY,
    { slug },
  );

  const project = data.project;
  if (!project) notFound();

  const accent = project.accent ?? "#6366f1";

  return (
    <article className="mx-auto max-w-4xl px-6 pb-24 pt-28">
      <SectionReveal>
        <Link
          href="/proyectos"
          className="text-sm text-zinc-500 transition hover:text-white"
        >
          ← Volver a proyectos
        </Link>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.3em] text-zinc-500">
          {project.category} · {project.year}
        </p>
        <h1 className="font-display mt-3 text-4xl font-bold md:text-5xl">
          {project.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-zinc-400">
          {project.longDescription ?? project.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-6 py-3 text-sm font-semibold text-white"
              style={{ background: accent }}
            >
              Ver demo
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-6 py-3 text-sm text-zinc-300 transition hover:border-white/30"
            >
              Repositorio
            </a>
          )}
        </div>
      </SectionReveal>

      {project.imageUrl && (
        <SectionReveal className="mt-12" delay={0.1}>
          <div className="relative aspect-video overflow-hidden rounded-3xl border border-white/10">
            <Image
              src={project.imageUrl}
              alt={project.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>
        </SectionReveal>
      )}

      <SectionReveal className="mt-12" delay={0.15}>
        <h2 className="font-display text-xl font-semibold">Stack</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </SectionReveal>
    </article>
  );
}
