import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experience } from "@/data/portfolio";
import { Reveal } from "@/components/fx/Reveal";
import { SectionHeader } from "./About";

export function Experience() {
  return (
    <section id="experience" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          eyebrow="Experience"
          title="Internship Timeline."
          description="Building cross-platform mobile apps, responsive web platforms, and AI-automated engineering workflows."
        />

        <div className="relative mt-14 pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px sm:left-3.5"
            style={{
              background:
                "linear-gradient(180deg, var(--brand-violet), var(--brand-cyan), transparent)",
            }}
          />

          <div className="space-y-8">
            {experience.map((e, i) => (
              <Reveal key={e.role + e.company} delay={i * 0.06} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[23px] top-7 h-3.5 w-3.5 rounded-full sm:-left-[31px]"
                  style={{
                    background: "var(--gradient-primary)",
                    boxShadow: "0 0 0 5px color-mix(in oklab, var(--brand-cyan) 18%, transparent)",
                  }}
                />

                <div className="glass gradient-border rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[var(--shadow-glow)] sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl glass"
                        style={{ color: i === 0 ? "var(--brand-violet)" : "var(--brand-cyan)" }}
                      >
                        <Briefcase className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-widest text-gradient">
                          {e.mode}
                        </span>
                        <h3 className="mt-0.5 font-display text-xl font-semibold">{e.role}</h3>
                        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                          <span className="font-medium text-foreground/90">{e.company}</span>
                          <span className="inline-flex items-center gap-1 text-xs">
                            <MapPin className="h-3.5 w-3.5" /> {e.location}
                          </span>
                        </p>
                      </div>
                    </div>
                    <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-foreground/85">
                      <Calendar className="h-3.5 w-3.5" /> {e.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                    {e.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: "var(--gradient-primary)" }}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {e.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-foreground/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
