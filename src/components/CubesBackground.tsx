"use client";

import Cubes from "@/components/Cubes";

export function CubesBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
    >
      <div className="absolute inset-0 flex h-full w-full items-center justify-center">
        <Cubes
          autoAnimate
          trackWindowPointer
          gridSize={14}
          maxAngle={42}
          radius={5}
          cellGap={4}
          faceColor="#0c1220"
          borderStyle="1px solid rgba(56, 189, 248, 0.38)"
          shadow="0 0 10px rgba(56, 189, 248, 0.12)"
          rippleOnClick={false}
          className="h-full min-h-screen w-full min-w-full"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-black/25" />
    </div>
  );
}
