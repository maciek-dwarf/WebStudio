"use client";

import ClickSpark from "@/components/ClickSpark";
import { CubesBackground } from "@/components/CubesBackground";

export function ClickSparkPage({ children }: { children: React.ReactNode }) {
  return (
    <ClickSpark
      overlay
      sparkColor="#38bdf8"
      sparkCount={10}
      sparkRadius={22}
      sparkSize={12}
      duration={450}
    >
      <div className="relative min-h-screen w-full bg-black">
        <CubesBackground />
        {children}
      </div>
    </ClickSpark>
  );
}