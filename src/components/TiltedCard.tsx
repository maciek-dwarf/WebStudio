"use client";

import React, { useRef, useState } from "react";

import { cn } from "@/lib/utils";

interface TiltedCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  rotateAmplitude?: number;
}

const TiltedCard: React.FC<TiltedCardProps> = ({
  children,
  className = "",
  rotateAmplitude = 10,
  ...props
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove: React.MouseEventHandler<HTMLDivElement> = (e) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    setRotate({
      x: ((y - centerY) / centerY) * -rotateAmplitude,
      y: ((x - centerX) / centerX) * rotateAmplitude,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  const isResting = rotate.x === 0 && rotate.y === 0;

  return (
    <div
      className="h-full [perspective:1000px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={ref}
        className={cn(
          "h-full transition-transform will-change-transform",
          className
        )}
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transition: isResting
            ? "transform 0.5s ease-out"
            : "transform 0.1s ease-out",
          transformStyle: "preserve-3d",
        }}
        {...props}
      >
        {children}
      </div>
    </div>
  );
};

export default TiltedCard;
