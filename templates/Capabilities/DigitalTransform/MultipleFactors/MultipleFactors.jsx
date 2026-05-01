"use client";
import { useIntersectionObserver } from "@/hooks";
import { Typography } from "@/packages/core";
import { useRef } from "react";
import CounterAnimation from "../CounterAnimation";

function MultipleFactors({ multipleFactors }) {
  const ref = useRef(null);
  const entry = useIntersectionObserver(ref, {
    threshold: 0.2,
    freezeOnceVisible: true,
  });
  const isVisible = !!entry?.isIntersecting;

  return (
    <div className="py-5 border-t border-b border-black-700 md:py-10">
      <div
        className="grid grid-cols-2 md:grid-cols-4 md:gap-8 gap-y-8"
        ref={ref}>
        {multipleFactors?.map(
          ({ counter, description, text, sign, iconPosition }) => (
            <div key={description}>
              {counter && (
                <Typography
                  size={64}
                  className="relative text-verdigris-900 w-fit">
                  <CounterAnimation
                    isVisible={isVisible}
                    sign={sign}
                    counterValue={counter}
                    iconPosition={iconPosition}
                  />
                  {text && (
                    <Typography as="span" className="absolute top-0 -right-10">
                      {text}
                    </Typography>
                  )}
                </Typography>
              )}
              {description && (
                <Typography size={18} className=" text-black-700">
                  {description}
                </Typography>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default MultipleFactors;
