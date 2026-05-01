import { CVAConfig } from "@/lib";
import { VariantProps, cva } from "class-variance-authority";
import Link from "next/link";
import React from "react";

const config: CVAConfig = {
  variants: {
    intent: {
      primary: ["bg-transparent", "capitalize ", "inline-flex", "items-center"],
      secondary: [
        "flex",
        "items-center",
        "bg-indigo-900",
        "inline-flex",
        "capitalize",
        "hover:text-indigo-900",
        "text-white",
      ],
      tertiary: [],
      disabled: ["bg-grey-100", "text-grey-500", "rounded-md", "capitalize"],
    },
    size: {
      small: ["xl:text-body7 text-body5", "lineHeight-35", "py-2", "rounded"],
      normal: ["text-body7", "lineHeight-35", "py-2", "rounded"],
      medium: ["xl:text-body7", "text-body7", "py-2", "rounded"],
      large: ["text-body6", "py-2", "mx-8", "rounded"],
      full: ["text-body6", "py-2", "rounded", "w-full"],
    },
  },
  defaultVariants: {
    intent: "primary",
    size: "medium",
  },
};
const link = cva("link", config);

export interface NavbarLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof link> {
  label?: string;
  children?: React.ReactNode;
  icon?: React.ReactNode;
  path?: string;
}

const NavbarLink: React.FC<NavbarLinkProps> = ({
  className,
  intent,
  size,
  label,

  children,
  path,
  icon,
  ...props
}) => {
  return (
    <div className="relative w-full">
      <Link href={`${path}`} legacyBehavior>
        <a
          className={`${link({
            intent,
            className,
            size,
          })}`}
          {...props}>
          {children}
          {label}
          {icon && <span className="ml-2">{icon}</span>}
        </a>
      </Link>
    </div>
  );
};

export default NavbarLink;
