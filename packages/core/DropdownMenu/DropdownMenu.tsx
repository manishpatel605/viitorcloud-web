"use client";
import { CVAConfig } from "@/lib";
import { VariantProps, cva } from "class-variance-authority";
import React, { useState } from "react";

const config: CVAConfig = {
  variants: {
    intent: {
      primary: [
        "bg-transparent",
        "capitalize ",
        "inline-flex",
        "items-center",
        "hover:opacity-80",
        "text-white",
      ],
      secondary: [
        "flex",
        "items-center",
        "bg-indigo-900",
        "inline-flex",
        "capitalize",
        "hover:opacity-80",
        "text-white",
      ],
      tertiary: [],
      disabled: ["bg-grey-100", "text-grey-500", "rounded-md", "capitalize"],
    },
    size: {
      small: ["text-18", "lineHeight-35", "py-2", "px-4", "rounded"],
      normal: ["text-18", "lineHeight-35", "py-2", "px-5", "rounded"],
      medium: [
        "xl:text-18",
        "text-16",
        "xl:lineHeight-35",
        "xl:lineHeight-22",
        "py-2",
        "xl:px-6",
        "px-3",
        "rounded",
      ],
      large: ["text-18", "lineHeight-35", "py-2", "px-8", "rounded"],
      full: ["text-18", "lineHeight-35", "py-2", "rounded", "w-full"],
    },
  },
  defaultVariants: {
    intent: "primary",
    size: "medium",
  },
};
const button = cva("button", config);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof button> {
  label?: string;
  dropdownClass?: string;
  children?: React.ReactNode;
  icon?: React.ReactNode;
  path?: string;
}

const DropdownMenu: React.FC<ButtonProps> = ({
  className,
  intent,
  size,
  label,
  disabled,
  dropdownClass,
  children,
  icon,
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleOpen = () => {
    setIsOpen(true);
  };
  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="relative w-full">
      <button
        onMouseEnter={handleOpen}
        onMouseLeave={handleClose}
        className={`${isOpen ? "" : ""}  ${button({
          intent,
          className,
          size,
        })}`}
        {...props}>
        {label}
        <span className="inline-flex ml-1">{icon}</span>
      </button>
      {isOpen && children && (
        <div
          onMouseEnter={handleOpen}
          onMouseLeave={handleClose}
          className={`xl:absolute  top-[40px] min-w-full  bg-white rounded shadow-lg border border-grey-100  ${dropdownClass}`}>
          {children}
        </div>
      )}
    </div>
  );
};

export default DropdownMenu;
