"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Profile } from "@/lib/types";

type Props = {
  profile: Profile;
  projectCount: number;
};

export function Hero({ profile, projectCount }: Props) {
  return (
    <section
      id="inicio"
      className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-center px-6 pt-24"
    >
      <motion.p
        className="mb-4 font-mono text-xs uppercase tracking-[0.35em] text-cyan-400/90"
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        {profile.role} · {profile.location}
      </motion.p>

      <motion.h1
        className="font-display max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.8 }}
      >
        Hola, soy{" "}
        <span className="text-gradient">{profile.name}</span>
        <span className="text-zinc-500">.</span>
      </motion.h1>

      <motion.p
        className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 md:text-xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
      >
        {profile.tagline}
      </motion.p>

      <motion.div
        className="mt-10 flex flex-wrap items-center gap-4"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Link
          href="/proyectos"
          className="group relative overflow-hidden rounded-full bg-indigo-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25"
        >
          <span className="relative z-10">Ver {projectCount} proyectos</span>
          <motion.span
            className="absolute inset-0 bg-indigo-400"
            initial={{ x: "-100%" }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.35 }}
          />
        </Link>
        <Link
          href="#contacto"
          className="rounded-full border border-white/15 px-7 py-3.5 text-sm font-medium text-zinc-300 transition hover:border-white/30 hover:text-white"
        >
          Contacto
        </Link>
      </motion.div>

      <motion.div
        className="mt-16 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        {[
          { label: "Stack", value: "Node · GraphQL" },
          { label: "Frontend", value: "Next.js" },
          { label: "Enfoque", value: "Producto" },
        ].map((item) => (
          <div key={item.label}>
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              {item.label}
            </p>
            <p className="mt-1 text-sm font-medium text-zinc-200">{item.value}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
