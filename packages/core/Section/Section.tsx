"use client";
import { VariantProps, cva } from "class-variance-authority";
import React, { ReactNode } from "react";

const section = cva("section", {
  variants: {
    size: {
      verySmall: ["py-10"],
      small: ["xl:py-15 py-10"],
      normal: ["xl:py-20 py-10"],
      medium: ["xl:py-28 md:py-14 py-10"],
      large: ["xl:py-30 md:py-15 py-10"],
    },
  },
  defaultVariants: {
    size: "normal",
  },
});

export interface SectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof section> {
  children: ReactNode;
  className: string;
}

const Section: React.FC<SectionProps> = ({ children, className, size, id }) => {
  return (
    <section className={section({ className, size })} id={id}>
      {children}
    </section>
  );
};

export default Section;
