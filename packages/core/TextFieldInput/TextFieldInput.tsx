"use client";
import type { CVAConfig, Intent, Size } from "@/lib";
import { cva } from "class-variance-authority";
import React, { forwardRef } from "react";
import Typography from "../Typography";

const config: CVAConfig = {
  variants: {
    intent: {
      primary: [
        "bg-grey-100/40",
        "text-black-900",
        "border",
        "border-grey-400",
        "rounded-md",
      ],
      secondary: ["bg-black-700", "text-white", "border", "border-black-700"],
      tertiary: ["bg-white", "text-black-900", "border", "border-grey-100"],
      disabled: ["bg-grey-100", "text-grey-500", "rounded-md", "capitalize"],
    },
    size: {
      small: ["text-xs", "py-2", "px-5", "rounded"],
      normal: ["xl:text-body8", "py-2", "text-body8", "px-5", "rounded"],
      medium: ["xl:text-body7", "py-2", "text-body8", "px-5", "rounded"],
      large: ["xl:text-body5", "py-2", "text-body7", "px-5", "rounded"],
      full: [
        "xl:text-body5",
        "text-body7",
        "py-2",
        "px-5",
        "rounded",
        "w-full",
      ],
    },
  },
  defaultVariants: {
    intent: "primary",
    size: "normal",
  },
};

const input = cva("input", config);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  intent?: Intent;
  size?: Size;
  error?: string;
  placeholder?: string;
  value?: string;
  type?: string;
  labelClass?: string;
  errorClass?: string;
  icon?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export type Ref = HTMLInputElement;

export const TextFieldInput = forwardRef<Ref, InputProps>(
  (
    {
      id,
      className,
      intent,
      size,
      label,
      error,
      disabled,
      placeholder,
      labelClass,
      onChange,
      type = "text",
      errorClass = "text-error",
      value,
      icon,
      ...props
    },
    ref
  ) => (
    <>
      {label && (
        <label
          htmlFor={id}
          className={`capitalize block xl:text-20 text-16 mb-2 ${labelClass}`}
        >
          {label}
        </label>
      )}
      <div className="relative w-full">
        {icon && (
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white z-10">
            {icon}
          </span>
        )}

        <input
          id={id}
          type={type}
          placeholder={placeholder}
          className={input({ intent, className, size })}
          value={value}
          {...props}
          onChange={onChange}
        />
        {error && (
          <Typography size={12} className={`${errorClass} text-left`}>
            {error}
          </Typography>
        )}
      </div>
    </>
  )
);

TextFieldInput.displayName = "TextFieldInput";

export default TextFieldInput;
