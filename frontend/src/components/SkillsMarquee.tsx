"use client";

import type { Profile } from "@/lib/types";

type Props = {
  skills: Profile["skills"];
};

export function SkillsMarquee({ skills }: Props) {
  const row = [...skills, ...skills];

  return (
    <section className="border-y border-white/5 py-10">
      <div className="overflow-hidden">
        <div className="animate-marquee flex w-max gap-4">
          {row.map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-sm text-zinc-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
