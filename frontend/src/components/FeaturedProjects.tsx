import Link from "next/link";
import type { Project } from "@/lib/types";
import { ProjectCard } from "./ProjectCard";
import { SectionReveal } from "./SectionReveal";

type Props = {
  projects: Project[];
};

export function FeaturedProjects({ projects }: Props) {
  const [first, second, third] = projects;

  return (
    <section id="proyectos" className="mx-auto max-w-6xl px-6 py-24">
      <SectionReveal>
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-indigo-400">
              Selección
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">
              Proyectos destacados
            </h2>
          </div>
          <Link
            href="/proyectos"
            className="text-sm text-zinc-400 transition hover:text-white"
          >
            Ver todos →
          </Link>
        </div>
      </SectionReveal>

      <div className="grid gap-5 md:grid-cols-12 md:grid-rows-2">
        {first && (
          <SectionReveal className="md:col-span-7 md:row-span-2" delay={0.05}>
            <ProjectCard project={first} featured className="h-full" />
          </SectionReveal>
        )}
        {second && (
          <SectionReveal className="md:col-span-5" delay={0.1}>
            <ProjectCard project={second} featured className="h-full" />
          </SectionReveal>
        )}
        {third && (
          <SectionReveal className="md:col-span-5" delay={0.15}>
            <ProjectCard project={third} featured className="h-full" />
          </SectionReveal>
        )}
      </div>
    </section>
  );
}
