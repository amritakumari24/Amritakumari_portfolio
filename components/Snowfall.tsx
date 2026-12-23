"use client";

import { useMemo } from "react";

type Flake = {
  left: string;
  delay: string;
  duration: string;
  size: string;
  opacity: number;
};

export default function Snowfall({ snowflakeCount = 200 }: { snowflakeCount?: number }) {
  const flakes = useMemo<Flake[]>(() =>
    Array.from({ length: snowflakeCount }, (_, index) => ({
      left: `${(index * 37.7) % 100}%`,
      delay: `${-((index * 1.73) % 18)}s`,
      duration: `${12 + ((index * 2.41) % 14)}s`,
      size: `${2 + ((index * 1.19) % 4)}px`,
      opacity: 0.35 + ((index * 0.17) % 0.6),
    })), [snowflakeCount]);

  return (
    <div aria-hidden="true" className="snowfall-layer">
      {flakes.map((flake, index) => (
        <span
          key={index}
          className="snowfall-flake"
          style={{
            left: flake.left,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
          }}
        />
      ))}
    </div>
  );
}
