import { Award, BadgeCheck, BarChart3, Code2, Sparkles, Trophy } from "lucide-react";
import { certifications } from "@/data/portfolio";
import { Reveal } from "@/components/fx/Reveal";
import { SectionHeader } from "./About";

const certIcons = {
  Sparkles,
  Trophy,
  Code2,
  Award,
  BarChart3,
  BadgeCheck,
} as const;

export function Certifications() {
  return (
    <section id="certifications" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Certifications"
          title="Verified Credentials & Milestones."
          description="Industry certifications, national hackathon recognition, and technical assessments."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => {
            const Icon = certIcons[c.icon] ?? Award;
            return (
              <Reveal key={c.title} delay={i * 0.04} className="h-full">
                <div className="glass gradient-border flex h-full flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-glow)]">
                  <div className="flex items-start gap-3.5">
                    <div
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl glass"
                      style={{ color: "var(--brand-emerald)" }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-gradient">
                        {c.category}
                      </span>
                      <h3 className="mt-1 font-display text-base font-semibold leading-snug">
                        {c.title}
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {c.issuer} · {c.year}
                      </p>
                      {c.detail && (
                        <p className="mt-2 inline-block rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-foreground/85">
                          {c.detail}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
