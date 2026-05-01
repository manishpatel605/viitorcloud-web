"use client";
import ResponsiveContentRenderer from "@/components/ResponsiveContentRenderer";
import { ArrowBottom } from "@/icons";
import { Button, SliderComponent } from "@/packages/core";
import { useState } from "react";
import SolutionCard from "../SolutionCard";

const settings = {
  className: "md:-mr-8 -mr-3",
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 3,
  initialSlide: 0,
  autoplay: false,
  arrows: false,
  responsive: [
    {
      breakpoint: 1199,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 0,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};
function Cards({ data }) {
  const [showCards, setShowCards] = useState(4);

  return (
    <>
      {Boolean(data?.length) && (
        <>
          <ResponsiveContentRenderer showInDesktop={true} showInTablet={true}>
            <div className="grid grid-cols-12 md:gap-8 gap-x-0 gap-y-4">
              {data?.slice(0, showCards).map((slide, index) => (
                <div
                  key={slide?.subTitle}
                  className="col-span-12 md:col-span-4 xl:col-span-3">
                  <SolutionCard slide={slide} />
                </div>
              ))}
            </div>
          </ResponsiveContentRenderer>
          <ResponsiveContentRenderer showInMobile={true}>
            <SliderComponent size={3} sliderSettings={settings}>
              {data?.map((slide) => (
                <div className="h-full pr-3 md:pr-8" key={slide?.subTitle}>
                  <SolutionCard slide={slide} />
                </div>
              ))}
            </SliderComponent>
          </ResponsiveContentRenderer>
        </>
      )}
      <div className="hidden text-center md:block">
        {data?.length > showCards && (
          <Button
            label={"View All"}
            intent="label"
            size="medium2"
            className="pl-0 mt-3 font-semibold bg-transparent xl:mt-6 text-black-900"
            onClick={() => setShowCards(data?.length)}
            endIcon={
              <ArrowBottom className="transform rotate-360 text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900" />
            }
            type="button"
          />
        )}
        {/* <Button
            label={"View less"}
            intent="label"
            size="medium2"
            className="pl-0 mt-3 font-semibold bg-transparent xl:mt-6 text-black-900"
            onClick={() => setShowCards(4)}
            endIcon={
              <ArrowBottom className="transform rotate-180 text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900" />
            }
            type="button"
          /> */}
      </div>
    </>
  );
}

export default Cards;
