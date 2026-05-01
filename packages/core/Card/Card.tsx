import { VariantProps, cva } from "class-variance-authority";
import Image from "next/image";
import React, { ReactNode } from "react";
import Typography from "../Typography";

const card = cva("card", {
  variants: {
    size: {
      normal: [""],
    },
  },
  compoundVariants: [
    {
      size: "normal",
    },
  ],
  defaultVariants: {
    size: "normal",
  },
});

export interface CardProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof card> {
  children?: ReactNode;
  className?: string;
  img?: string;
  imgAlt?: string;
  cardClassName?: string;
}

const Card: React.FC<CardProps> = ({
  img,
  children,
  className,
  size,
  imgAlt,
  cardClassName,
}) => {
  return (
    <div className={card({ className, size })}>
      <div className="w-full h-[200px] md:h-[250px] xl:h-[300px] relative">
        {img && (
          <Image src={img} alt={`${imgAlt}`} fill className="object-cover" />
        )}
      </div>
      <div className={cardClassName}>{children}</div>
    </div>
  );
};

export default Card;
