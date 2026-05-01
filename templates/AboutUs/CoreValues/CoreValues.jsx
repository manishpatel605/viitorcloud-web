import { Animation, ResponsiveContentRenderer } from "@/components";
import { ArrowRight } from "@/icons";
import { Button, Section, SliderComponent, Typography } from "@/packages/core";
import findIcons from "@/utils/icons";
import { getData } from "@/utils/useServer";
import Link from "next/link";

async function CoreValues({ id }) {
  const data = await getData();
  const { body } = data;
  const { title, content, values, button, path } = body?.coreValues ?? {};
  const settings = {
    className: "md:-mr-8 -mr-3",
    dots: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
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
  const getDataAos = (condition) => {
    switch (condition) {
      case 0:
        return "fade-left";
      case 1:
        return "fade-left";
      case 3:
        return "fade-right";
      case 4:
        return "fade-right";
      default:
        return "";
    }
  };
  return (
    <Section className="overflow-hidden bg-black-900" id={id}>
      <div className="container">
        <div className="mb-10">
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography className="mb-5 text-center text-white" size={54}>
              {title}
            </Typography>
          </Animation>
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography
              className="mb-5 font-light text-center text-grey-100"
              size={20}>
              {content}
            </Typography>
          </Animation>
        </div>
        {Boolean(values?.length) && (
          <>
            <ResponsiveContentRenderer showInDesktop={true}>
              <div className="grid grid-cols-5">
                {values.map((data, index) => {
                  const svgIcon = findIcons(
                    data?.icon,
                    "xl:w-[160px] xl:h-[145px] md:w-[120px] md:h-[115px] w-10 h-10"
                  ); // Find the icon
                  return (
                    <Animation
                      key={index}
                      data-aos={getDataAos(index)}
                      data-aos-duration="1200"
                      data-aos-offset="200">
                      <div className="p-4 text-center xl:p-8">
                        <div className="flex items-center justify-center xl:mb-15 md:mb-8 ">
                          {svgIcon}
                        </div>
                        <Typography
                          size={20}
                          className="mb-3 text-indigo-800 xl:leading-30">
                          {data?.title}
                        </Typography>
                        <Typography size={16} className="text-grey-500">
                          {data?.content}
                        </Typography>
                      </div>
                    </Animation>
                  );
                })}
              </div>
            </ResponsiveContentRenderer>
            <ResponsiveContentRenderer showInMobile={true} showInTablet={true}>
              <SliderComponent
                size={3}
                className="white"
                sliderSettings={settings}>
                {values.map((data, index) => {
                  const svgIcon = findIcons(
                    data?.icon,
                    "xl:w-[160px] xl:h-[145px] md:w-[120px] md:h-[115px] w-10 h-10"
                  ); // Find the icon
                  return (
                    <div key={index} className="pr-3 text-center md:pr-8">
                      <div className="flex items-center justify-center xl:mb-15 md:mb-8 ">
                        {svgIcon}
                      </div>
                      <Typography
                        size={20}
                        className="mb-3 text-indigo-800 xl:leading-30">
                        {data?.title}
                      </Typography>
                      <Typography size={16} className="text-grey-500">
                        {data?.content}
                      </Typography>
                    </div>
                  );
                })}
              </SliderComponent>
            </ResponsiveContentRenderer>
          </>
        )}
        {button && (
          <div className="flex justify-center mt-4 xl:mt-10 md:mt-6">
            <Link href={`${path}`} passHref>
              <Button
                label={button}
                intent="primaryFillWhite"
                endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
              />
            </Link>
          </div>
        )}
      </div>
    </Section>
  );
}

export default CoreValues;
