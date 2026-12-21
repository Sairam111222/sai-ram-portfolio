import { Download, Eye, FileText } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/fx/Reveal";
import { SectionHeader } from "./About";

export function Resume() {
  return (
    <section id="resume" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          eyebrow="Resume"
          title="Grab the Full Resume."
          description="Updated with my AllCloud & Elevate Lab internships, SIH 2025 Finalist project, and 2026 certifications."
        />
        <Reveal className="mt-14">
          <div className="glass gradient-border flex flex-col items-center gap-6 rounded-3xl p-8 sm:flex-row sm:items-stretch sm:p-10">
            <div
              className="flex aspect-[3/4] w-40 shrink-0 flex-col items-center justify-center rounded-2xl border border-white/10 p-4 text-center"
              style={{ background: "var(--gradient-soft)" }}
            >
              <FileText className="h-12 w-12 text-foreground/85" />
              <span className="mt-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                PDF · 1 Page
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-center text-center sm:text-left">
              <p className="text-xs font-semibold uppercase tracking-widest text-gradient">
                {profile.role}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold sm:text-2xl">
                {profile.name} — Resume
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Includes B.Tech CSE (Data Science &amp; AI) at Dr. M.G.R. Educational and Research
                Institute (CGPA {profile.education.cgpa}), internships at AllCloud Enterprise
                Solutions and Elevate Lab, 4 shipped projects, and 6 verified credentials.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
                <a
                  href={profile.resume}
                  download={profile.resumeFileName}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.03]"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <Download className="h-4 w-4" /> Download Resume
                </a>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass gradient-border inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-white/5"
                >
                  <Eye className="h-4 w-4" /> View Resume
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
