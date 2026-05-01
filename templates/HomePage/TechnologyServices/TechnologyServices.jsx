import { Animation } from "@/components";
import { ArrowRight } from "@/icons";
import { Button, Section, SliderComponent, Typography } from "@/packages/core";
import DigitalCard from "@/templates/Capabilities/ExperienceDigital/DigitalCard";
import { getData } from "@/utils/useServer";
import Link from "next/link";

const settings = {
  className: "md:-mr-8 -mr-3",
  dots: true,
  speed: 500,
  slidesToShow: 4,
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

async function TechnologyServices() {
  const { body } = await getData();
  const { title, technologyDetails, button, path } =
    body?.technologyServices ?? {};
  return (
    <Section className="overflow-hidden bg-gradient-op-10">
      <div className="container">
        {title && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="mb-4 text-center xl:mb-10 md:mb-6">
            <Typography className="text-black-900" size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        {Boolean(technologyDetails?.length) && (
          <SliderComponent size={4} sliderSettings={settings}>
            {technologyDetails?.map((experience, index) => (
              <div className="pr-3 md:pr-8" key={index}>
                <Animation
                  data-aos="fade-up"
                  data-aos-duration="500"
                  data-aos-offset="50">
                  <DigitalCard experience={experience} />
                </Animation>
              </div>
            ))}
          </SliderComponent>
        )}
        {button && path && (
          <div className="text-center">
            <Link href={path}>
              <Button
                intent="primaryFillWhite"
                label={button}
                size="medium2"
                className="mt-4 xl:mt-15 md:mt-10 w-full md:w-[350px] justify-center"
                endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
              />
            </Link>
          </div>
        )}
      </div>
    </Section>
  );
}
export default TechnologyServices;
