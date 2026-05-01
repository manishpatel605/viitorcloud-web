import { Section, SliderComponent, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import ChooseUsCard from "./ChooseUsCard";
import { Animation } from "@/components";

export default async function WhyChooseUse({ id, sectionClass = "" }) {
  const { body } = await getData();
  const { title, cards, description } = body?.whyChooseUs ?? {};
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
  return (
    <Section id={id} className={`overflow-hidden ${sectionClass}`}>
      <div className="container">
        {title && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="text-center">
            <Typography className="text-black-900" as="h2" size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        {description && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="mt-5 mb-4 text-center xl:mb-10 md:mb-6">
            <Typography className="text-black-600" as="h4" size={20}>
              {description}
            </Typography>
          </Animation>
        )}
        {Boolean(cards?.length) && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <SliderComponent size={3} sliderSettings={settings}>
              {cards?.map((card, index) => (
                <div className="h-full pr-3 md:pr-8" key={index}>
                  <ChooseUsCard card={card} />
                </div>
              ))}
            </SliderComponent>
          </Animation>
        )}
      </div>
    </Section>
  );
}
