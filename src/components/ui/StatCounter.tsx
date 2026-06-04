"use client";

import { useEffect, useRef, useState } from "react";

interface StatCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel?: string;
}

export default function StatCounter({
  value,
  suffix = "",
  prefix = "",
  label,
  sublabel,
}: StatCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

    const duration = 2000;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [visible, value]);

  return (
    <div ref={ref} className="text-center py-8 px-4">
      <div className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary">
        {prefix}
        {count}
        {suffix}
      </div>
      <div className="text-white font-heading font-semibold text-lg mt-2 uppercase tracking-wider">
        {label}
      </div>
      {sublabel && (
        <div className="text-gray-mid text-sm mt-1">{sublabel}</div>
      )}
    </div>
  );
}
