import { useState } from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { skillCategories, skillGroups, type SkillCategory } from "@/data/portfolio";
import { Reveal } from "@/components/fx/Reveal";
import { SectionHeader } from "./About";

const accentMap = {
  violet: "var(--brand-violet)",
  cyan: "var(--brand-cyan)",
  emerald: "var(--brand-emerald)",
} as const;

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>("All");

  const visibleGroups =
    selectedCategory === "All"
      ? skillGroups
      : skillGroups.filter((group) => group.category === selectedCategory);

  return (
    <section id="skills" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Skills"
          title="Technical Stack & AI Toolchain."
          description="Hands-on across programming, web and mobile frameworks, AI orchestration, databases, cloud, and modern developer tools."
        />

        <Reveal delay={0.05} className="mt-10 flex flex-wrap justify-center gap-2">
          {skillCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                  active ? "text-foreground" : "glass text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    className="gradient-border absolute inset-0 rounded-full glass"
                    style={{
                      background: "color-mix(in oklab, var(--brand-violet) 20%, transparent)",
                    }}
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  />
                )}
                <span className="relative">{category}</span>
              </button>
            );
          })}
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleGroups.map((g, i) => {
            const Icon = (Icons as unknown as Record<string, LucideIcon>)[g.icon] ?? Icons.Code2;
            const iconColor = accentMap[g.accent];
            return (
              <Reveal
                key={g.title}
                delay={i * 0.04}
                className="group glass gradient-border flex h-full flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-glow)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl glass"
                      style={{ color: iconColor }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold">{g.title}</h3>
                  </div>
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {g.items.length}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-foreground/85 transition-colors group-hover:border-white/20 hover:bg-white/[0.07]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
