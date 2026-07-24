"use client";

import { useEffect, useState } from "react";

interface StatCounterProps {
  label: string;
  value: number;
  duration?: number;
}

export default function StatCounter({ label, value, duration = 3000 }: StatCounterProps) {
  const [count, setCount] = useState(value);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setCount(0);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // easeOutQuad
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.round(easeProgress * value);

      setCount(currentCount);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);

    return () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [value, duration, isMounted]);

  return (
    <div className="flex flex-col items-center">
      <span className="text-2xl font-bold text-white">{count.toLocaleString()}</span>
      <span className="text-xs text-zinc-400">{label}</span>
    </div>
  );
}
