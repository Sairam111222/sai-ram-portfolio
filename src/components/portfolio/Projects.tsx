import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  HeartPulse,
  Landmark,
  Route,
  Sparkles,
  Wallet,
} from "lucide-react";
import { profile, projects, type Project } from "@/data/portfolio";
import { Reveal } from "@/components/fx/Reveal";
import { SectionHeader } from "./About";
import { CaseStudyModal } from "./CaseStudyModal";

const projectIcons = {
  Route,
  Wallet,
  Landmark,
  HeartPulse,
} as const;

function TiltCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useTransform(my, [0, 1], [5, -5]);
  const ry = useTransform(mx, [0, 1], [-5, 5]);
  const rxs = useSpring(rx, { stiffness: 200, damping: 22 });
  const rys = useSpring(ry, { stiffness: 200, damping: 22 });

  const Icon = projectIcons[project.icon] ?? Sparkles;

  const onMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rxs, rotateY: rys, transformPerspective: 1000 }}
      className="group relative h-full"
    >
      <div className="glass gradient-border relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[var(--shadow-glow)]">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                style={{ background: "var(--gradient-soft)", color: "var(--brand-cyan)" }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <span
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest"
                  style={{ color: project.featured ? "var(--brand-cyan)" : "var(--brand-violet)" }}
                >
                  {project.featured && <Sparkles className="h-2.5 w-2.5" />}
                  {project.badge}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug">
                  {project.title}
                </h3>
              </div>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.tagline}</p>

          {project.highlights.length > 0 && (
            <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-foreground/80">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: "var(--gradient-primary)" }}
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-foreground/80"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {project.caseStudy && (
              <button
                type="button"
                onClick={() => onOpen(project)}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
                style={{ background: "var(--gradient-primary)" }}
              >
                Project Details <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs hover:bg-white/10"
              >
                <Github className="h-3.5 w-3.5" /> GitHub
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs hover:bg-white/10"
              >
                <ExternalLink className="h-3.5 w-3.5" /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function FeaturedProject({ onOpen }: { onOpen: (p: Project) => void }) {
  const featured = projects.find((p) => p.featured);
  if (!featured) return null;
  return (
    <div id="featured" className="mx-auto max-w-6xl">
      <SectionHeader
        eyebrow="Featured Project"
        title="AI-Driven Logistics Automation Platform"
        description="Smart India Hackathon 2025 Finalist — combining Python ML route optimization, AWS automation, LLM exception handling, and React.js KPI dashboards."
      />
      <Reveal className="mt-14">
        <div className="grid gap-6 md:grid-cols-5">
          <div className="md:col-span-3">
            <TiltCard project={featured} onOpen={onOpen} />
          </div>
          <div className="glass gradient-border flex flex-col justify-between rounded-2xl p-6 md:col-span-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gradient">
                Measured Impact
              </p>
              <h3 className="mt-1.5 font-display text-lg font-semibold">
                Automating Logistics Decisions
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Integrated ML route optimization with AWS services, internal APIs, LLM-driven
                exception handling, and end-to-end SOP documentation with Loom tutorials.
              </p>
            </div>
            {featured.metrics && (
              <div className="mt-5 grid grid-cols-2 gap-3">
                {featured.metrics.map((s) => (
                  <div key={s.k} className="rounded-xl glass p-3.5">
                    <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
                      {s.k}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-gradient">{s.v}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <FeaturedProject onOpen={setOpen} />
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeader
            eyebrow="More Projects"
            title="Web, Mobile, Backend & ML Builds."
            description="Selected projects across React Native, Java + MySQL Workbench, and Python machine learning."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="h-full">
                <TiltCard project={p} onOpen={setOpen} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-10 flex justify-center">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass gradient-border inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-white/5"
            >
              <Github className="h-4 w-4" /> View GitHub Profile
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </div>
      <CaseStudyModal project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
