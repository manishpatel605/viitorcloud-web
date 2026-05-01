"use client";
import { useIntersectionObserver } from "@/hooks";
import { Typography } from "@/packages/core";
import { useRef } from "react";
import CounterAnimation from "../../Capabilities/DigitalTransform/CounterAnimation";

function Factors({
  multipleFactors,
  boxClass = "col-span-6",
  gridClass = "grid grid-cols-12 md:gap-8 gap-y-8",
}) {
  const ref = useRef(null);
  const entry = useIntersectionObserver(ref, {
    threshold: 0.2,
    freezeOnceVisible: true,
  });
  const isVisible = !!entry?.isIntersecting;

  return (
    <div className={gridClass} ref={ref}>
      {multipleFactors?.map(
        ({ counter, description, text, sign, iconPosition }) => (
          <div className={boxClass} key={description}>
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
              <Typography size={18} className=" text-black-800">
                {description}
              </Typography>
            )}
          </div>
        )
      )}
    </div>
  );
}

export default Factors;
