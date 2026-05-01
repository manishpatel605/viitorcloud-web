"use client";
import { VariantProps, cva } from "class-variance-authority";
import React, { ReactNode, forwardRef } from "react";

export type HeadingLevel =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span";

const heading = cva("heading", {
  variants: {
    size: {
      80: [
        "xl:text-h2",
        "lg:text-h4",
        "md:text-h5",
        "text-body1",
        "capitalize",
      ],
      64: ["xl:text-h3", "md:text-h5", "text-body1"],
      54: ["xl:text-h4", "text-body3"],
      40: ["xl:text-font40", "text-body4"],
      30: ["xl:text-h5", "md:text-body4", "text-body5"],
      24: ["xl:text-body3", "md:text-body5", "text-body6"],
      22: ["xl:text-body4", "md:text-body5", "text-body6"],
      20: ["xl:text-body5", "text-body7"],
      18: ["xl:text-body6", "text-body7"],
      16: ["lg:text-body7", "md:text-body8", "text-body8"],
      14: ["text-body8"],
      12: ["text-body9"],
    },
  },
  compoundVariants: [
    {
      size: 80,
      className: "capitalize",
    },
  ],
  defaultVariants: {
    size: 16,
  },
});

export interface TypographyProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof heading> {
  as?: HeadingLevel;
  children: ReactNode;
  size?: 80 | 16 | 64 | 54 | 40 | 30 | 24 | 22 | 20 | 18 | 14 | 12 | null;
}

const Typography = forwardRef<HTMLHeadingElement, TypographyProps>(
  function MyInput({ as = "p", children, className, size }, ref) {
    const Tag = as;
    return (
      <Tag ref={ref} className={heading({ className, size })}>
        {children}
      </Tag>
    );
  }
);

// const Typography: React.FC<TypographyProps> = ({
//   as = "p",
//   children,
//   className,
//   size,
// }) => {
//   const Tag = as;

//   return <Tag className={heading({ className, size })}>{children}</Tag>;
// };

export default Typography;
