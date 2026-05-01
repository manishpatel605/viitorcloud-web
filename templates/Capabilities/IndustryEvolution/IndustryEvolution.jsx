import { Animation } from "@/components";
import { Section, SliderComponent, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import DetailCard from "./DetailCard";
const settings = {
  className: "md:-mr-8 -mr-3 slider-component-full-height",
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
export default async function IndustryEvolution({ id }) {
  const { body } = await getData();
  const { title, description, tabs } = body?.cloudServices ?? {};
  return (
    <Section className="bg-turquoise-700/40" id={id}>
      <div className="container">
        {description && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="mb-5">
            <Typography className="text-black-700" as="h4" size={20}>
              {description}
            </Typography>
          </Animation>
        )}
        {title && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="mb-4 xl:mb-10 md:mb-6">
            <Typography className="text-black-900" as="h2" size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        {Boolean(tabs?.length) && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <SliderComponent size={3} sliderSettings={settings}>
              {tabs?.map((card, index) => (
                <div className="h-full pr-3 md:pr-8" key={index}>
                  <DetailCard data={card} />
                </div>
              ))}
            </SliderComponent>
          </Animation>
        )}
      </div>
    </Section>
  );
}
