"use client";

import { useEffect, useRef, useState } from "react";

type Stat = { value: number | null; suffix: string; label: string };

const DURATION = 1600; // ms

function CountUp({ value, start }: { value: number; start: boolean }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!start) return;
    // People who switch off motion see the final number straight away
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : DURATION;
    let frame = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = duration === 0 ? 1 : Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // fast start, gentle finish
      setN(Math.round(value * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value]);

  return <>{n.toLocaleString("en-GB")}</>;
}

export default function StatStrip({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="border-b border-black/5 bg-brand-ivory">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 text-center md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="font-display text-3xl font-bold uppercase tabular-nums text-brand-dark sm:text-4xl">
              {s.value === null ? "XX" : <CountUp value={s.value} start={inView} />}
              {s.suffix}
            </div>
            <div className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-neutral-500">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
