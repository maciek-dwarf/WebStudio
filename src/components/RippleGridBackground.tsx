"use client";

import RippleGrid from "@/components/RippleGrid";

export function RippleGridBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
    >
      <div className="absolute inset-0 h-full w-full">
        <RippleGrid
          trackWindowPointer
          enableRainbow={false}
          gridColor="#38bdf8"
          rippleIntensity={0.08}
          gridSize={12}
          gridThickness={12}
          fadeDistance={1.4}
          vignetteStrength={1.8}
          glowIntensity={0.15}
          opacity={0.45}
          mouseInteraction
          mouseInteractionRadius={1.2}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-black/50" />
    </div>
  );
}
