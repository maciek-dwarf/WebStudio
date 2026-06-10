"use client";

import Antigravity from "@/components/Antigravity";

export function AntigravityBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 h-full w-full bg-black"
    >
      <Antigravity
        color="#38bdf8"
        count={280}
        depthFactor={1.2}
        fieldStrength={12}
        lerpSpeed={0.08}
        magnetRadius={14}
        particleSize={1.6}
        ringRadius={9}
        rotationSpeed={0.15}
        waveAmplitude={0.8}
      />
    </div>
  );
}
