"use client";
import { cva, type VariantProps } from "class-variance-authority";
import React from "react";

const chip = cva("capitalize w-fit", {
  variants: {
    intent: {
      primary: ["bg-indigo-400", "font-bold", "text-white", "rounded-md"],
      secondary: ["bg-verdigris-900", "rounded-md", "font-bold", "text-white"],
      grey: [
        "bg-grey-100",
        "rounded",
        "text-black-900",
        "border",
        "border-grey-100",
      ],
      blueDark: ["bg-blue-600", "rounded-md", "font-bold", "text-white"],
      greyDark: ["bg-grey-500", "rounded-md", "font-bold", "text-white", "p-3"],
      greyOutline: [
        "bg-transparent",
        "rounded-[20px]",
        "text-black-800",
        "border",
        "border-grey-100",
      ],
      white: ["bg-white", "rounded-[20px]", "text-black-800"],
      whiteBlue: ["bg-white", "rounded-[20px]", "text-blue-600"],
    },
    size: {
      small: ["text-body8", "py-[5px]", "px-3"],
      medium: ["xl:text-body6", "text-body7", "py-2.5", "md:px-4", "px-3"],
    },
  },
  defaultVariants: {
    intent: "primary",
    size: "medium",
  },
});

export interface ChipProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof chip> {
  label: string;
}
const Chip: React.FC<ChipProps> = ({
  className,
  intent,
  size,
  label,
  ...props
}) => (
  <div className={chip({ intent, size, className })} {...props}>
    {label}
  </div>
);

export default Chip;
