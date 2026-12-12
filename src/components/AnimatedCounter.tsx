"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  suffix?: string;
}

export function AnimatedCounter({
  target,
  decimals = 0,
  suffix = "",
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState<string>(
    `${target.toFixed(decimals)}${suffix}`
  );
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const duration = 900;
            const start = performance.now();

            const tick = (now: number) => {
              const elapsed = now - start;
              const progress = Math.min(1, elapsed / duration);
              // Ease out cubic
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = target * eased;
              setDisplayValue(`${current.toFixed(decimals)}${suffix}`);
              if (progress < 1) {
                requestAnimationFrame(tick);
              } else {
                setDisplayValue(`${target.toFixed(decimals)}${suffix}`);
              }
            };

            requestAnimationFrame(tick);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, decimals, suffix]);

  return <span ref={ref}>{displayValue}</span>;
}
