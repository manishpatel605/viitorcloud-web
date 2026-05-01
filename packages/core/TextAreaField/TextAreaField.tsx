"use client";
import type { CVAConfig, Intent, Size } from "@/lib";
import { cva } from "class-variance-authority";
import React, { forwardRef } from "react";
import Typography from "../Typography";

const config: CVAConfig = {
  variants: {
    intent: {
      primary: [
        "bg-transparent",
        "text-black-900",
        "border",
        "border-grey-400",
        "rounded-md",
      ],
      secondary: [
        "bg-black-700",
        "text-white",
        "border",
        "border-black-700",
        "rounded-md",
      ],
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

const textarea = cva("textarea", config);

export interface InputProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
  label?: string;
  intent?: Intent;
  size?: Size;
  status?: string;
  placeholder?: string;
  value?: string;
  type?: string;
  rows?: number;
  error?: string;
  errorClass?: string;
  labelClass?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export type Ref = HTMLTextAreaElement;

export const TextAreaField = forwardRef<Ref, InputProps>(
  (
    {
      id,
      className,
      intent,
      size,
      label,
      status,
      disabled,
      placeholder,
      labelClass,
      onChange,
      type,
      value,
      error,
      rows,
      errorClass = "text-error",
      ...props
    },
    ref
  ) => (
    <>
      {label && (
        <label
          htmlFor={id}
          className={`capitalize block  xl:text-20 text-16 mb-2 ${labelClass}`}
        >
          {label}
        </label>
      )}
      <div className="relative">
        <textarea
          id={id}
          placeholder={placeholder}
          className={textarea({ intent, className, size })}
          value={value}
          name="textarea-name"
          rows={3}
          {...props}
          onChange={onChange}
        />{" "}
        {error && (
          <Typography size={12} className={`${errorClass} text-left`}>
            {error}
          </Typography>
        )}
      </div>
    </>
  )
);

TextAreaField.displayName = "TextAreaField";

export default TextAreaField;
