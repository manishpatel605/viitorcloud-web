import { Animation } from "@/components";
import { ArrowTop, SliderArrow } from "@/icons";
import {
  Button,
  IconButton,
  Section,
  SliderComponent,
  Typography,
} from "@/packages/core";
import Link from "next/link";

const settings = {
  className: "md:-mr-8 -mr-3 custom-arrow down-arrows",
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  initialSlide: 0,
  autoplay: false,
  arrows: true,
  nextArrow: (
    <IconButton
      aria-label="Next"
      icon={<SliderArrow className="w-4 h-3 md:w-6" />}
    />
  ),
  prevArrow: (
    <IconButton
      aria-label="Prev"
      icon={<SliderArrow className="w-4 h-3 transform rotate-180 md:w-6" />}
    />
  ),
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
        variableWidth: false,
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
export default async function WhyChoose({ whyChoose }) {
  const { title, card } = whyChoose ?? {};
  return (
    <Section className=" bg-grey-200">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography
              className="mb-4 text-black-900 xl:mb-10 md:mb-6 text-center"
              as="h3"
              size={54}
            >
              {title}
            </Typography>
          </Animation>
        )}
      </div>
      <div className="container">
        <Animation
          data-aos="fade-up"
          data-aos-duration="500"
          className="mt-5 pb-10"
        >
          {Boolean(card?.length) && (
            <SliderComponent
              size={3}
              sliderSettings={settings}
              className="!overflow-visible tech-slider"
            >
              {card?.map(
                ({ title, description, button, path, linkPath }, index) => (
                  <div className="pr-3 md:pr-8" key={index}>
                    <div className="group flex flex-col rounded-[8px] h-full py-7 px-5 bg-white border border-grey-100">
                      {title && (
                        <Typography
                          size={18}
                          className="transition-colors duration-300 text-black-700 group-hover:text-indigo-900 font-semibold"
                        >
                          {title}
                        </Typography>
                      )}
                      {description && (
                        <Typography
                          size={16}
                          className="my-3 transition-colors duration-300 text-black-600 group-hover:text-black-900"
                        >
                          {description}
                        </Typography>
                      )}
                    </div>
                  </div>
                )
              )}
            </SliderComponent>
          )}
        </Animation>
      </div>
    </Section>
  );
}
