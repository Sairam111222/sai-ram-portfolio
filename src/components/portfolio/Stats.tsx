import { useEffect, useRef, useState } from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { stats } from "@/data/portfolio";
import { Reveal } from "@/components/fx/Reveal";

function Counter({
  to,
  decimals = 0,
  suffix = "",
}: {
  to: number;
  decimals?: number;
  suffix?: string;
}) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            const start = performance.now();
            const dur = 1200;
            const tick = (t: number) => {
              const p = Math.min(1, (t - start) / dur);
              const eased = 1 - Math.pow(1 - p, 3);
              setN(to * eased);
              if (p < 1) raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
            io.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref}>
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section aria-label="Portfolio highlights" className="relative px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="glass gradient-border grid grid-cols-2 gap-6 rounded-3xl p-8 sm:grid-cols-4">
            {stats.map((s) => {
              const Icon =
                (Icons as unknown as Record<string, LucideIcon>)[s.icon] ?? Icons.Sparkles;
              return (
                <div key={s.label} className="flex flex-col items-center text-center">
                  <div
                    className="mb-3 grid h-10 w-10 place-items-center rounded-xl glass"
                    style={{ color: "var(--brand-cyan)" }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="font-display text-4xl font-bold text-gradient sm:text-5xl">
                    <Counter to={s.value} decimals={s.decimals ?? 0} />
                  </p>
                  <p className="mt-1.5 text-xs uppercase tracking-widest text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
