import { Cpu, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/fx/Reveal";

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gradient">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">{title}</h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      )}
    </Reveal>
  );
}

export function About() {
  return (
    <section id="about" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="About"
          title="Engineering AI, Web & Mobile Systems."
          description="Turning machine learning, full-stack web, and cross-platform mobile engineering into reliable, automated software."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <Reveal
            delay={0.05}
            className="glass gradient-border rounded-2xl p-6 sm:p-7 md:col-span-2"
          >
            <div className="flex items-start gap-3.5">
              <div
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl glass"
                style={{ color: "var(--brand-violet)" }}
              >
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold">Who I am</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  I&apos;m <span className="font-medium text-foreground">{profile.name}</span>, an{" "}
                  <span className="font-medium text-foreground">{profile.role}</span> specializing
                  in machine learning, predictive modeling, and building responsive web and mobile
                  applications with JavaScript, React.js, and React Native.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  {profile.summary} Across two internships at AllCloud Enterprise Solutions and
                  Elevate Lab, I&apos;ve shipped production-ready interfaces, integrated REST APIs,
                  orchestrated LLM workflows, and documented clean engineering SOPs.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="glass gradient-border rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <div
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl glass"
                style={{ color: "var(--brand-cyan)" }}
              >
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-semibold">Education</h3>
            </div>

            <div className="mt-4 space-y-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
                <p className="text-sm font-semibold">{profile.education.degree}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{profile.education.school}</p>
                <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full glass px-2.5 py-0.5 font-medium text-foreground/90">
                    CGPA {profile.education.cgpa}
                  </span>
                  <span className="rounded-full glass px-2.5 py-0.5 text-muted-foreground">
                    {profile.education.graduation}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
                <p className="text-sm font-semibold">{profile.education.intermediate.credential}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {profile.education.intermediate.school}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full glass px-2.5 py-0.5 font-medium text-foreground/90">
                    {profile.education.intermediate.percentage}
                  </span>
                  <span className="rounded-full glass px-2.5 py-0.5 text-muted-foreground">
                    {profile.education.intermediate.year}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="glass gradient-border rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <div
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl glass"
                style={{ color: "var(--brand-emerald)" }}
              >
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-semibold">Location &amp; Availability</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Based in <span className="font-medium text-foreground">{profile.location}</span>. Open
              to remote, hybrid, and on-site engineering internships and collaborative product
              roles.
            </p>
          </Reveal>

          <Reveal
            delay={0.2}
            className="glass gradient-border rounded-2xl p-6 sm:p-7 md:col-span-2"
          >
            <div className="flex items-start gap-3.5">
              <div
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl glass"
                style={{ color: "var(--brand-cyan)" }}
              >
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold">Core Engineering Focus</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Combining Python machine learning and predictive analytics with modern React.js
                  and React Native interfaces, structured AI automation workflows, LLM
                  orchestration, and well-documented API integrations.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
