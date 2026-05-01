"use client";
import { cva } from "class-variance-authority";
import React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  intent?:
    | "primaryFill"
    | "secondaryFill"
    | "whiteFill"
    | "primaryOutline"
    | "whiteOutline"
    | "blackOutline";
  size?: "small" | "normal" | "medium" | "large" | "extraLarge";
  icon?: React.ReactNode;
  currentSlide?: string;
  slideCount?: string;
}
const button = cva(
  [
    "rounded-[3px]",
    "capitalize",
    "transition",
    "duration-300",
    "ease-in-out",
    "inline-flex",
    "items-center",
  ],
  {
    variants: {
      intent: {
        primaryFill: ["bg-indigo-900", "text-white", "hover:bg-primary-400"],
        secondaryFill: ["bg-verdigris-900", "text-white", "hover:bg-blue-800"],
        whiteFill: [
          "bg-white",
          "text-black-800",
          "hover:bg-grey-100",
          "focus:bg-grey-500",
        ],
        primaryOutline: [
          "bg-transparent",
          "text-white",
          "border",
          "border-white",
          "hover:text-electric-900",
          "hover:border-electric-900",
          "hover:bg-indigo-700/40",
          "focus:text-indigo-900",
          "focus:border-indigo-900",
          "focus:bg-indigo-700",
        ],
        whiteOutline: [
          "bg-transparent",
          "text-white",
          "border",
          "border-white",
          "hover:text-verdigris-900",
          "hover:border-verdigris-900",
          "hover:bg-black-800",
          "focus:text-turquoise-900",
          "focus:border-turquoise-900",
          "focus:bg-black-800",
        ],
        blackOutline: [
          "bg-transparent",
          "text-black-900",
          "border",
          "border-black-900",
          "hover:text-electric-900",
          "hover:border-electric-900",
          "hover:bg-indigo-700/40",
          "focus:text-indigo-900",
          "focus:border-indigo-900",
          "focus:bg-indigo-700",
        ],
        disabledFill: ["bg-grey-100", "text-grey-500"],
      },
      size: {
        small: ["px-4 min-h-[28px]"],
        normal: ["px-5 min-h-[36px]"],
        medium: ["px-6 min-h-[48px]"],
        large: ["xl:px-6 xl:min-h-[56px] px-5 min-h-[48px]"],
        extraLarge: ["px-6 min-h-[56px]"],
      },
    },
    defaultVariants: {
      intent: "primaryFill",
      size: "large",
    },
  }
);

export const IconButton: React.FC<ButtonProps> = ({
  intent,
  className,
  size,
  icon,
  currentSlide,
  slideCount,
  ...props
}) => {
  return (
    <button className={button({ intent, className, size })} {...props}>
      <div className="xl:w-[26px] w-5">{icon}</div>
    </button>
  );
};

export default IconButton;
