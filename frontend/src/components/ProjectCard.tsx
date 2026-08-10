"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Project } from "@/lib/types";
import { MouseEvent } from "react";

type Props = {
  project: Project;
  featured?: boolean;
  className?: string;
};

export function ProjectCard({ project, featured = false, className = "" }: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

  function onMove(e: MouseEvent<HTMLAnchorElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  const accent = project.accent ?? "#6366f1";

  return (
    <motion.div
      className={className}
      style={{ perspective: 1000 }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <Link
        href={`/proyectos/${project.slug}`}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={`group relative block h-full overflow-hidden rounded-3xl glass ${
          featured ? "min-h-[320px]" : "min-h-[280px]"
        }`}
      >
        <motion.div
          style={{ rotateX, rotateY }}
          className="relative flex h-full flex-col"
        >
          <div
            className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full opacity-40 blur-3xl transition group-hover:opacity-70"
            style={{ background: accent }}
          />
          {project.imageUrl && (
            <div className="relative h-44 overflow-hidden md:h-48">
              <Image
                src={project.imageUrl}
                alt={project.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/40 to-transparent" />
            </div>
          )}
          <div className="flex flex-1 flex-col p-6">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                {project.category} · {project.year}
              </span>
              {project.featured && (
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-zinc-300">
                  Destacado
                </span>
              )}
            </div>
            <h3 className="font-display text-xl font-semibold text-white">
              {project.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
              {project.description}
            </p>
            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              {project.techStack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
