import { Card, ResponsiveContentRenderer } from "@/components";
import { Section, SliderComponent, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import React from "react";
import CardBook from "./CardBook";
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
async function PlayBook({ id, wrapperClass }) {
  const data = await getData();
  const { body } = data ?? {};
  const { title, description, storyCards } = body?.vittorcloudPlayBook ?? {};
  return (
    <Section id={id} className={wrapperClass}>
      <div className="container">
        {title && (
          <Typography
            className="mb-4 text-center text-black-900 xl:mb-10 md:mb-6"
            as="h3"
            size={54}>
            {title}
          </Typography>
        )}
        {description && (
          <Typography size={20} className="mb-8 text-center md:mb-15">
            {description}
          </Typography>
        )}
        {Boolean(storyCards?.length) && (
          <>
            <ResponsiveContentRenderer showInDesktop={true} showInTablet={true}>
              <div className="grid grid-cols-12 md:gap-8 gap-x-0 gap-y-4">
                {storyCards?.map((slide, index) => (
                  <div key={slide?.subTitle} className="col-span-4">
                    <CardBook slide={slide} />
                  </div>
                ))}
              </div>
            </ResponsiveContentRenderer>
            <ResponsiveContentRenderer showInMobile={true}>
              <SliderComponent size={3} sliderSettings={settings}>
                {storyCards?.map((slide) => (
                  <div className="h-full pr-3 md:pr-8" key={slide?.subTitle}>
                    <CardBook slide={slide} />
                  </div>
                ))}
              </SliderComponent>
            </ResponsiveContentRenderer>
          </>
        )}
      </div>
    </Section>
  );
}

export default PlayBook;
