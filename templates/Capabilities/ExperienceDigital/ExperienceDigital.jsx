import { Animation } from "@/components";
import { ArrowRight } from "@/icons";
import { Button, Section, SliderComponent, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import DigitalCard from "./DigitalCard";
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
async function ExperienceDigital() {
  const { body } = await getData();
  const { title, experienceDetails, buttonLabel } =
    body?.experienceDigital ?? {};

  return (
    <Section className="text-center overflow-hidden bg-[linear-gradient(110deg,rgba(58,119,238,0.10)_0%,rgba(103,40,245,0.10)_32.73%,rgba(12,179,183,0.10)_64.29%,rgba(0,235,210,0.10)_100%)]">
      <div className="container">
        {title && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="mb-4 text-center xl:mb-10 md:mb-6">
            <Typography className="text-black-900" as="h2" size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        {Boolean(experienceDetails?.length) && (
          <SliderComponent size={4} sliderSettings={settings}>
            {experienceDetails?.map((experience, index) => (
              <Animation
                data-aos={`${
                  index == 0 || index == 2 ? "fade-up" : "fade-down"
                }`}
                data-aos-duration="1000"
                className="pr-3 md:pr-8"
                key={index}>
                <DigitalCard experience={experience} />
              </Animation>
            ))}
          </SliderComponent>
        )}
        {buttonLabel && (
          <Button
            size="medium"
            label={buttonLabel}
            endIcon={<ArrowRight />}
            className="mt-4 xl:mt-15 md:mt-10"
          />
        )}
      </div>
    </Section>
  );
}

export default ExperienceDigital;
