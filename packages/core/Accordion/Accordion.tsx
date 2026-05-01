"use client";
import React, { useState } from "react";
import Typography from "../Typography";
import { TypographyProps } from "../Typography/Typography";
import findIcons from "@/utils/icons";

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  accordionData: { title: string; content: string; icon: React.ReactNode }[];
  children?: React.ReactNode;
  titleSize: TypographyProps["size"];
  titleClass?: string;
  iconActive?: React.ReactNode;
  iconInactive?: React.ReactNode;
  titleWrapper?: string;
  iconWrapperClass?: string;
  accordionWrapperClass?: string;
  beforeTitle?: React.ReactNode;
  activeClass?: string;
  activeTextClass?: string;
  titleWidth?: string;
  numberIndex?: boolean;
  numberIndexClass?: string;
  beforeIndex?: number;
  title?: string;
  defaultAllFalse?: boolean;
}

const Accordion: React.FC<AccordionProps> = ({
  accordionData,
  children,
  titleSize = 22,
  titleClass,
  iconActive,
  iconInactive,
  titleWrapper,
  iconWrapperClass,
  accordionWrapperClass,
  beforeTitle,
  activeClass,
  activeTextClass,
  titleWidth = "w-fit",
  numberIndex,
  numberIndexClass,
  beforeIndex,
  defaultAllFalse,
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number): void => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="[&>*:last-child]:mb-0">
      {accordionData.map((accordion, index) => {
        const svgIcon = findIcons(
          accordion?.icon,
          activeIndex === index ? "active" : "notactive"
        );
        return (
          <div className={`${accordionWrapperClass}`} key={index}>
            <div
              role="button"
              onClick={() => toggleAccordion(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  toggleAccordion(index);
                }
              }}
              tabIndex={0}
              className={`cursor-pointer ${titleWidth}`}
            >
              <div
                className={`${titleWrapper} ${
                  index === activeIndex && activeClass
                } `}
              >
                <Typography
                  size={titleSize}
                  className={`flex items-center text-black-800 ${titleClass} ${
                    index === activeIndex && activeTextClass
                  }`}
                >
                  {iconActive && iconInactive && (
                    <span className={`${iconWrapperClass}`}>
                      {index === activeIndex ? iconInactive : iconActive}
                    </span>
                  )}
                  {numberIndex && (
                    <span className={`${numberIndexClass}`}>
                      {beforeIndex === 0
                        ? ("0" + (beforeIndex + (index + 1))).slice(-2)
                        : beforeIndex + (index + 1).toString()}
                    </span>
                  )}
                  {beforeTitle ? beforeTitle : null}

                  {accordion?.icon && <span className="mr-3">{svgIcon}</span>}
                  <h3 className=" text-balance text-body6 max-w-[90%]">
                    {accordion?.title}
                  </h3>
                </Typography>
              </div>
            </div>
            <div
              className={`transition-height duration-300  overflow-hidden ${
                index === activeIndex ? "h-auto" : "h-0"
              }`}
            >
              {React.Children.toArray(children)?.[activeIndex ?? 0]}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
