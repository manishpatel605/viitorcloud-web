"use client";
import { cva } from "class-variance-authority";
import React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  intent?:
    | "primaryFill"
    | "whiteFill"
    | "blackFill"
    | "disabledFill"
    | "primaryFillWhite";

  size?: "small" | "normal" | "medium" | "large" | "extraLarge";
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  label?: string;
  iconClass?: string;
}
const button = cva(
  [
    "rounded-[6px]",
    "transition",
    "duration-300",
    "ease-in-out",
    "inline-flex",
    "items-center",
  ],
  {
    variants: {
      intent: {
        primaryFill: [
          "bg-indigo-800",
          "text-black-900",
          "hover:bg-white",
          "hover:text-black-900",
          "focus:bg-white",
          "focus:text-black-900",
        ],
        whiteFill: [
          "bg-white",
          "text-black-900",
          "hover:bg-black-900",
          "hover:text-white",
          "focus:bg-black-900",
          "focus:text-white",
        ],
        whiteFillPrimary: [
          "bg-white",
          "text-black-900",
          "hover:bg-indigo-800",
          "focus:bg-indigo-800",
        ],
        blackFill: [
          "bg-black-800",
          "text-white",
          "hover:bg-verdigris-900",
          "hover:text-white",
          "focus:bg-verdigris-900",
          "focus:text-white",
        ],
        primaryFillWhite: [
          "bg-indigo-800",
          "text-black-900",
          "hover:bg-black-900",
          "hover:text-white",
          "focus:bg-black-900",
          "focus:text-white",
        ],
        disabledFill: ["bg-grey-100", "text-grey-500"],
        label: ["hover:text-crayola-900"],
      },
      size: {
        extraSmall: "",
        small: ["text-body9 px-4 min-h-[28px] leading-18"],
        normal: ["xl:text-body8 text-body9 px-5 min-h-[36px]"],
        medium: ["text-body7 px-6 min-h-[48px]"],
        medium2: ["text-body6 px-6 min-h-[48px]"],
        large: [
          "xl:text-body6 xl:px-6 xl:min-h-[56px] text-body7 px-6 min-h-[48px]",
        ],
        extraLarge: ["xl:text-body5 text-body7 px-6 min-h-[56px]"],
      },
    },
    defaultVariants: {
      intent: "primaryFill",
      size: "medium",
    },
  }
);

export const Button: React.FC<ButtonProps> = ({
  intent,
  className,
  size,
  label,
  startIcon,
  endIcon,
  iconClass,
  type = "button",
  ...props
}) => {
  return (
    <button
      className={button({ intent, className, size })}
      type={type}
      {...props}
    >
      {startIcon && <span className={`mr-3 ${iconClass}`}>{startIcon}</span>}
      {label}
      {endIcon && <span className={`ml-3 ${iconClass}`}>{endIcon}</span>}
    </button>
  );
};

export default Button;
