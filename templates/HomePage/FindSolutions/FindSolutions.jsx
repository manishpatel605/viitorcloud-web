"use client";
import { CrossRightArrow } from "@/icons";
import { Button, Section, SliderComponent, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import { useState } from "react";

export default function FindSolutions({
  data,
  id,
  sectionClass = "bg-gradient-op-10",
  titleSize,
  titleClass,
  descriptionClass,
  descriptionSize,
  child,
  titleTag = "h2",
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const { title, storyCards } = data ?? {};
  const settings = {
    className: "static md:-mr-8 -mr-3",
    autoplay: true,
    infinite: true,
    arrows: false,
    dots: true,
    autoplaySpeed: 7000,
    pauseOnHover: false,
    adaptiveHeight: true,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1499,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1023,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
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
    beforeChange: (current, next) => {
      setActiveSlide(next);
    },
  };

  return (
    <div className="overflow-hidden">
      <Section id={id} className={`${sectionClass} common-dots find-section `}>
        <div className="container">
          <div className="custom-container relative">
            <div className="flex gap-8 flex-col lg:flex-row">
              {title && (
                <div className="lg:w-[350px]">
                  <Typography
                    className="text-black-900"
                    as={titleTag}
                    size={54}>
                    {title}
                  </Typography>
                  <Typography className="text-black-600 mt-4" size={20}>
                    Highlighting the ability to address a wide range of customer
                    needs.
                  </Typography>
                  <div className="mt-10 text-left">
                    <Button
                      label={"Talk To Expert"}
                      intent="label"
                      size="medium2"
                      className="!min-h-fit !p-0 mt-3 font-semibold text-blue-600 bg-transparent xl:mt-6"
                      endIcon={
                        <CrossRightArrow className="ml-auto text-blue-600 group-hover:text-black-900" />
                      }
                      type="button"
                    />
                  </div>
                </div>
              )}
              <div className="lg:w-[calc(100%_-_350px)]">
                <SliderComponent
                  size={3}
                  sliderSettings={settings}
                  className="white">
                  {storyCards?.map(({ subTitle, title, img, path }, index) => (
                    <div
                      className="h-full min-h-[250px] lg:min-h-[300px] xl:min-h-[480px] pr-3 md:pr-8"
                      key={index}>
                      <div
                        id="main-banner"
                        className={`transition-all duration-300 flex items-end pb-5 md:pb-0  relative success-banner-shadow rounded-[8px] overflow-hidden ${
                          activeSlide === index
                            ? "min-h-[250px] max-h-[250px] lg:min-h-[300px] lg:max-h-[300px] xl:min-h-[480px]  xl:max-h-[480px]"
                            : "min-h-[250px] max-h-[250px]  lg:mt-[25px]  lg:min-h-[250px] lg:max-h-[250px] xl:min-h-[350px] xl:mt-[75px] xl:max-h-[350px] lg:grayscale"
                        }`}>
                        {img && (
                          <div className="absolute top-0 left-0 z-[-1] w-full h-full">
                            <div className="relative w-full h-full">
                              <picture>
                                <source
                                  media="(max-width: 767px)"
                                  srcSet={getImageSrc(img)}
                                />
                                <source
                                  media="(min-width: 768px)"
                                  srcSet={getImageSrc(img)}
                                />
                                <Image
                                  src={getImageSrc(img)} // Default image
                                  alt={"bg-images"}
                                  quality={100}
                                  fill
                                  unoptimized
                                  priority
                                  className={`object-cover object-top`}
                                />
                              </picture>
                            </div>
                          </div>
                        )}

                        <div
                          className={`z-[1] xl:p-10 p-5 transition-all duration-300  ${
                            activeSlide === index ? "" : "lg:opacity-0"
                          }`}>
                          <div className="mt-4 md:mt-6">
                            {subTitle && (
                              <Typography
                                size={titleSize}
                                className={`${titleClass} md:mb-3 mb-2 line-clamp-2 text-white`}>
                                {subTitle}
                              </Typography>
                            )}
                            {title && (
                              <Typography
                                size={descriptionSize}
                                className={`${descriptionClass} text-white line-clamp-6 xl:line-clamp-none`}>
                                {title}
                              </Typography>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </SliderComponent>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
