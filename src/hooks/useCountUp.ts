"use client";

import { useEffect, useRef, useState } from "react";

type CountUpOptions = {
  end: number;
  duration?: number;
  decimals?: number;
  enabled?: boolean;
};

export function useCountUp({
  end,
  duration = 1400,
  decimals = 0,
  enabled = false,
}: CountUpOptions) {
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!enabled || started.current) return;
    started.current = true;

    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Number((eased * end).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [decimals, duration, enabled, end]);

  return value;
}
