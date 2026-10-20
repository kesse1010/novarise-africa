"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  id: string;
  title: string;
  value: number;
  suffix: string | null;
}

function Counter({ target }: { target: number }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !done.current) {
            done.current = true;
            const duration = 1400;
            const start = performance.now();
            const step = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setValue(Math.floor(eased * target));
              if (progress < 1) requestAnimationFrame(step);
              else setValue(target);
            };
            requestAnimationFrame(step);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{value.toLocaleString()}</span>;
}

export default function ImpactStats({ stats }: { stats: Stat[] }) {
  if (stats.length === 0) return null;

  return (
    <section className="bg-ivory-dim py-20 lg:py-28">
      <div className="mx-auto max-w-wrap px-6">
        <div className="max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-deep">Our Impact</span>
          <h2 className="mt-4 font-display text-3xl font-medium lg:text-4xl">
            Measured results, updated every year.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-px bg-charcoal/10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="bg-ivory p-8">
              <div className="flex items-baseline gap-0.5 font-display text-4xl text-charcoal">
                <Counter target={stat.value} />
                {stat.suffix && <span className="text-2xl text-gold-deep">{stat.suffix}</span>}
              </div>
              <div className="mt-2 text-sm text-slate">{stat.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}