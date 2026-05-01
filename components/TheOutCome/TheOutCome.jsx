"use client";

import { IMAGE_URL } from "@/config";
import { ArrowRight } from "@/icons";
import { Button, Section, SliderComponent, Typography } from "@/packages/core";
import { scrollToContact } from "@/utils";
import Image from "next/image";

function TheOutCome({ ourPortfolio, industriesExpertise }) {
  const { title, sliderImages, content, button } = ourPortfolio;
  const settings = {
    className: "md:-mr-8 -mr-3",
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow:
      Boolean(sliderImages?.length) && sliderImages.length > 1 ? 2 : 1,
    slidesToScroll: 1,
    initialSlide: 0,

    autoplay: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1399,
        settings: {
          slidesToShow:
            Boolean(sliderImages?.length) && sliderImages?.length > 1 ? 2 : 1,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow:
            Boolean(sliderImages?.length) && sliderImages?.length > 1 ? 2 : 1,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  return (
    <Section className={`${industriesExpertise ? "!pt-0" : ""}`}>
      <div className="container">
        <div
          className={`${Boolean(sliderImages?.length) ? "xl:mb-10 mb-8" : ""}`}>
          {title && (
            <Typography className="mb-4 xl:mb-6 text-black-900 " size={30}>
              {title?.first} {title?.second}
            </Typography>
          )}
          {content && (
            <Typography className="text-black-700 " size={20}>
              {content}
            </Typography>
          )}
        </div>
        {Boolean(sliderImages?.length) && sliderImages?.length > 1 ? (
          <SliderComponent
            size={sliderImages.length > 1 ? 2 : 1}
            sliderSettings={settings}>
            {sliderImages.map((item, index) => (
              <div className="pr-3 md:pr-8" key={index}>
                <Image
                  src={`${IMAGE_URL}${item?.path}`}
                  alt={item?.name}
                  width={600}
                  height={260}
                />
              </div>
            ))}
          </SliderComponent>
        ) : (
          sliderImages?.map((item, index) => (
            <div key={index} className="flex justify-center">
              <Image
                src={`${IMAGE_URL}${item?.path}`}
                alt={item?.name}
                width={600}
                height={260}
              />
            </div>
          ))
        )}
        {button && (
          <div className="pt-5 text-center xl:pt-14 md:pt-10">
            <Button
              intent="blackFill"
              label="let's Connect"
              endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
              onClick={scrollToContact}></Button>
          </div>
        )}
      </div>
    </Section>
  );
}

export default TheOutCome;
