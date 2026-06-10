import React from "react";

import { cn } from "@/lib/utils";

type StarBorderProps<T extends React.ElementType> =
  React.ComponentPropsWithoutRef<T> & {
    as?: T;
    className?: string;
    innerClassName?: string;
    children?: React.ReactNode;
    color?: string;
    speed?: React.CSSProperties["animationDuration"];
    thickness?: number;
  };

const defaultInnerClassName =
  "bg-gradient-to-b from-black to-gray-900 border border-gray-800 text-white text-center text-[16px] py-[16px] px-[26px] rounded-[20px]";

const StarBorder = <T extends React.ElementType = "button">({
  as,
  className = "",
  innerClassName,
  color = "white",
  speed = "6s",
  thickness = 2,
  children,
  ...rest
}: StarBorderProps<T>) => {
  const Component = (as || "button") as React.ElementType;
  const componentProps = {
    className: cn(
      "relative inline-block overflow-hidden rounded-[20px]",
      className,
    ),
    ...rest,
    style: {
      padding: `${thickness}px`,
      ...(rest as { style?: React.CSSProperties }).style,
    },
    children: (
      <>
        <div
          className="pointer-events-none absolute z-0 h-[50%] w-[300%] rounded-full opacity-70 animate-star-movement-bottom bottom-[-11px] right-[-250%]"
          style={{
            background: `radial-gradient(circle, ${color}, transparent 10%)`,
            animationDuration: speed,
          }}
        />
        <div
          className="pointer-events-none absolute z-0 h-[50%] w-[300%] rounded-full opacity-70 animate-star-movement-top top-[-10px] left-[-250%]"
          style={{
            background: `radial-gradient(circle, ${color}, transparent 10%)`,
            animationDuration: speed,
          }}
        />
        <div
          className={cn(
            "relative z-[1] block",
            innerClassName ?? defaultInnerClassName,
          )}
        >
          {children}
        </div>
      </>
    ),
  };

  return React.createElement(Component, componentProps);
};

export default StarBorder;
