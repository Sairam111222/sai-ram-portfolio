import { motion } from "framer-motion";
import { ArrowRight, Download, Eye, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { profile, roles } from "@/data/portfolio";
import { useEffect, useState } from "react";

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top: y, behavior: "smooth" });
}

function Typer() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = roles[i % roles.length];
    let pauseTimer: ReturnType<typeof setTimeout> | undefined;
    const speed = del ? 35 : 70;
    const t = setTimeout(() => {
      if (!del) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          pauseTimer = setTimeout(() => setDel(true), 1300);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDel(false);
          setI((v) => v + 1);
        }
      }
    }, speed);
    return () => {
      clearTimeout(t);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [text, del, i]);

  return (
    <span className="text-gradient font-medium">
      {text}
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-5 w-[2px] translate-y-1 animate-pulse sm:h-6"
        style={{ background: "var(--brand-cyan)" }}
      />
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center px-4 pb-20 pt-28"
    >
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto inline-flex items-center gap-2 rounded-full glass gradient-border px-3.5 py-1.5 text-xs text-muted-foreground"
        >
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
              style={{ background: "var(--brand-emerald)" }}
            />
            <span
              className="relative inline-flex h-2 w-2 rounded-full"
              style={{ background: "var(--brand-emerald)" }}
            />
          </span>
          {profile.status}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06, duration: 0.55 }}
          className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground"
        >
          {profile.role} · {profile.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.6 }}
          className="mt-3 font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl md:text-7xl"
        >
          Hi, I&apos;m <span className="text-gradient">{profile.shortName}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-5 min-h-[2rem] text-lg text-muted-foreground sm:text-xl"
        >
          Building as an <Typer />
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.6 }}
          className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36, duration: 0.6 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-foreground/80"
        >
          {[
            "SIH 2025 Finalist",
            "2 Engineering Internships",
            "B.Tech CSE (DS & AI) · 8.1 CGPA",
          ].map((pill) => (
            <span
              key={pill}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1"
            >
              {pill}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.44, duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={() => scrollTo("projects")}
            className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.03]"
            style={{ background: "var(--gradient-primary)" }}
          >
            <Sparkles className="h-4 w-4" /> Explore Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <a
            href={profile.resume}
            download={profile.resumeFileName}
            className="glass gradient-border inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-white/5"
          >
            <Download className="h-4 w-4" /> Download Resume
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-white/5"
          >
            <Eye className="h-4 w-4" /> View Resume
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          className="mt-8 flex items-center justify-center gap-3"
        >
          {[
            { href: profile.github, icon: Github, label: "GitHub" },
            { href: profile.linkedin, icon: Linkedin, label: "LinkedIn" },
            { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              aria-label={label}
              className="glass gradient-border grid h-10 w-10 place-items-center rounded-full text-foreground/80 transition-all hover:-translate-y-0.5 hover:text-foreground"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollTo("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1, y: { repeat: Infinity, duration: 1.8 } }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-foreground"
      >
        Scroll ↓
      </motion.button>
    </section>
  );
}
