"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const links = [
  { href: "/#inicio", label: "Inicio" },
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/proyectos", label: "Galería" },
  { href: "/#contacto", label: "Contacto" },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <motion.header
      className="fixed top-0 z-50 w-full border-b border-white/5 bg-background/60 backdrop-blur-xl"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight text-white"
        >
          A<span className="text-indigo-400">.</span>
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active =
              link.href === "/proyectos"
                ? pathname.startsWith("/proyectos")
                : false;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                    active ? "text-white" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href="/#contacto"
          className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-zinc-200"
        >
          Hablemos
        </Link>
      </nav>
    </motion.header>
  );
}
