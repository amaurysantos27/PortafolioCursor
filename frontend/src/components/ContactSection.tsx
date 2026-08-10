import type { Profile } from "@/lib/types";
import { SectionReveal } from "./SectionReveal";

type Props = {
  profile: Profile;
};

export function ContactSection({ profile }: Props) {
  return (
    <section id="contacto" className="mx-auto max-w-6xl px-6 py-24">
      <SectionReveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-indigo-500/10 via-transparent to-cyan-500/10 p-10 md:p-14">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-400">
            Contacto
          </p>
          <h2 className="font-display mt-3 max-w-xl text-3xl font-bold md:text-4xl">
            ¿Tienes un proyecto en mente? Construyámoslo juntos.
          </h2>
          <p className="mt-4 max-w-lg text-zinc-400">
            Escríbeme por correo o conecta en LinkedIn. Respondo en menos de 48
            horas.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
            >
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-6 py-3 text-sm text-zinc-300 transition hover:border-white/30 hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-6 py-3 text-sm text-zinc-300 transition hover:border-white/30 hover:text-white"
            >
              GitHub
            </a>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
