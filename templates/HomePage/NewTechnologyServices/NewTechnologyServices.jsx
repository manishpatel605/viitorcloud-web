import { Animation, ResponsiveContentRenderer } from "@/components";
import { ArrowRight } from "@/icons";
import { Button, Section, SliderComponent, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Link from "next/link";
import DigitalCards from "./DigitalCards/DigitalCards";

const settings = {
  className: "md:-mr-8 -mr-3 slider-component-full-height",
  dots: true,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,
  arrows: false,
  infinite: true,
  autoplay: true,
  responsive: [
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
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

async function NewTechnologyServices() {
  const { body } = await getData();
  const {
    title,
    technologyDetails,
    button,
    path,
    subtitle,
    description,
    topButton,
  } = body?.technologyServices ?? {};
  const getCardNumber = (index) => {
    switch (index) {
      case 0:
        return { grid: "col-span-6 ", bgColor: "bg-blue-200" };
      case 1:
        return { grid: "col-span-6 ", bgColor: "bg-violet-700" };
      case 2:
        return { grid: "col-span-7 ", bgColor: "bg-indigo-500" };
      case 3:
        return { grid: "col-span-5", bgColor: "bg-crayola-700" };

      default:
        return null;
    }
  };
  return (
    <Section className="overflow-hidden bg-grey-200">
      <div className="container">
        <Animation
          data-aos="fade-up"
          data-aos-offset="50"
          data-aos-duration="1000"
        >
          <div className="flex justify-center mb-4">
            <span className="inline-block px-4 py-1 bg-[#D1F0F1] text-black-800 rounded-full text-sm font-medium border border-[#0CB3B7]">
              {topButton}
            </span>
          </div>
        </Animation>
        {title && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="mb-4 text-center xl:mb-10 md:mb-6"
          >
            <Typography className="text-black-900" as="h2" size={40}>
              {title}
            </Typography>
          </Animation>
        )}
        {description && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <div className="mb-4 text-center">
              <p className="mb-10 text-black-600 text-body6">{description}</p>
            </div>
          </Animation>
        )}
        {Boolean(technologyDetails?.length) && (
          <>
            <ResponsiveContentRenderer showInMobile={true}>
              <SliderComponent size={4} sliderSettings={settings}>
                {technologyDetails?.map((experience, index) => {
                  const { grid, bgColor } = getCardNumber(index);
                  return (
                    <div className="pr-3 md:pr-8" key={index}>
                      <Animation
                        data-aos="fade-up"
                        data-aos-duration="500"
                        data-aos-offset="50"
                        className={`p-2 py-4 h-full rounded-lg shadow-sm ${bgColor}`}
                      >
                        <DigitalCards experience={experience} />
                      </Animation>
                    </div>
                  );
                })}
              </SliderComponent>
            </ResponsiveContentRenderer>
            <ResponsiveContentRenderer showInDesktop={true} showInTablet={true}>
              <div className="flex flex-wrap md:gap-6 lg:gap-8">
                {technologyDetails?.map((experience, index) => {
                  const { grid, bgColor } = getCardNumber(index);
                  return (
                    <Animation
                      data-aos="fade-up"
                      data-aos-duration="500"
                      className={`${bgColor} w-full md:w-[48%] rounded-lg shadow-sm`}
                      key={index}
                    >
                      <DigitalCards experience={experience} index={index} />
                    </Animation>
                  );
                })}
              </div>
            </ResponsiveContentRenderer>
          </>
        )}
        {subtitle && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <div className="mt-10 text-center">
              <p className="text-black-900 text-body1">{subtitle}</p>
            </div>
          </Animation>
        )}

        {button && path && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <div className="text-center">
              <Link href={path} target="_blank">
                <Button
                  intent="primaryFillWhite"
                  label={button}
                  size="medium2"
                  className="mt-4 xl:mt-15 md:mt-10 w-full md:w-[350px] justify-center"
                />
              </Link>
            </div>
          </Animation>
        )}
      </div>
    </Section>
  );
}
export default NewTechnologyServices;
