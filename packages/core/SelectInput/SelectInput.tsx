"use client";
import { VariantProps, cva } from "class-variance-authority";
import React, { useEffect, useRef, useState } from "react";
import Typography from "../Typography";
import SelectOption from "./SelectOption";

const select = cva("relative rounded-[3px] text-left cursor-default", {
  variants: {
    intent: {
      primary: ["ring-black-600 border-black-600  ring-1"],
      secondary: ["ring-grey-500 border-grey-500  ring-1"],
      withoutRing: ["ring-1 ring-black-700 border-black-700"],
      greyRing: ["ring-1 ring-grey-100 border-grey-100"],
      disabled: [
        "bg-grey-100",
        "text-grey-500",
        "rounded-md",
        "capitalize  ring-1",
      ],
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
});

export interface SelectInput extends VariantProps<typeof select> {
  id?: string;
  className?: string;
  label?: string;
  labelClass?: string;
  children?: React.ReactNode;
  status?: string;
  name?: string;
  value?: string;
  options: string[];
  icon?: React.ReactNode;
  iconActiveClass?: string;
  optionWrapperClass?: string;
  optionActiveIcon?: React.ReactNode;
  iconClass?: string;
  menuClass?: string;
  activeSelect?: string;
  selectedClass?: string;
  defaultValue?: string;
  errorClass?: string;
  error?: string;
  onChange?: (e: { target: { value: string; name?: string } }) => void;
}

const SelectInput: React.FC<SelectInput> = ({
  id,
  className,
  intent,
  label,
  labelClass,
  size,
  name = "customSelect",
  value = "Interest",
  options = [],
  icon,
  iconActiveClass = "",
  optionWrapperClass = "",
  optionActiveIcon,
  iconClass = "",
  menuClass = "",
  activeSelect = "",
  selectedClass = "",
  errorClass = "text-error",
  error,
  onChange = () => {},
  ...props
}) => {
  const [state, setState] = useState({
    value,
    showOptions: false,
  });

  const selectRef = useRef<HTMLDivElement>(null);

  const handleInteraction = (e: React.MouseEvent | React.TouchEvent): void => {
    e.preventDefault();
    e.stopPropagation();
    setState((p) => ({ ...p, showOptions: !state.showOptions }));
  };

  const updateValue = (
    value: string,
    e: React.FormEvent<HTMLElement>
  ): void => {
    setState((p) => ({ ...p, showOptions: false, value }));
    onChange({ target: { value, name } });
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (!selectRef?.current?.contains(event.target as Node)) {
        setState((prev) => ({ ...prev, showOptions: false }));
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchend", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchend", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative mt-1" ref={selectRef}>
      {label && (
        <label
          htmlFor={id}
          className={`block mb-2 capitalize xl:text-20 text-16 ${labelClass}`}
        >
          {label}
        </label>
      )}
      <input type="hidden" name={name} value={state.value} />
      <div
        role="button"
        tabIndex={0}
        className={`${select({ intent, className, size })}  
           ${state.showOptions ? `${activeSelect} sm:text-sm` : `sm:text-sm`}
          ${state.value !== "Interest" ? selectedClass : ""}
           w-full relative z-10
          `}
        onClick={handleInteraction}
        aria-haspopup="listbox"
        aria-expanded={state.showOptions}
        {...props}
      >
        {state.value}
        {icon && (
          <span
            className={`${iconClass} ${
              state?.showOptions ? iconActiveClass : ""
            }`}
          >
            {icon}
          </span>
        )}
      </div>
      {error && (
        <Typography size={12} className={`text-left ${errorClass}`}>
          {error}
        </Typography>
      )}
      {state.showOptions && (
        <div className="absolute mt-[2px] w-full z-[100] rounded-b-[3px] left-0 right-0 transform translate-z-0 ">
          <ul
            role="listbox"
            className={`overflow-auto max-h-48 text-base bg-transparent shadow-lg rounded-b-[3px] focus-outline-none sm:text-sm ${menuClass}`}
          >
            {options.map((option, idx) => (
              <SelectOption
                key={idx}
                value={option}
                active={state.value === option}
                updateValue={updateValue}
                icon={optionActiveIcon}
                optionWrapperClass={`${optionWrapperClass}`}
              />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SelectInput;
