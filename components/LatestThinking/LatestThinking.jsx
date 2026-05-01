import { Animation, LatestThinkingCard } from "@/components";
import { Section, SliderComponent, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";

const settings = {
  className: "md:-mr-8 -mr-3",
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  initialSlide: 0,
  autoplay: true,
  arrows: false,
  responsive: [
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
async function LatestThinking({ sectionClass, id }) {
  const { body } = await getData();
  const { title, latestThinkingCards } = body?.latestThinking ?? {};

  return (
    <Section className={`${sectionClass} overflow-hidden`} id={id}>
      <div className="container">
        {title && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="mb-4 text-center xl:mb-10 md:mb-6"
          >
            <Typography className="text-black-900" as="h3" size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        {Boolean(latestThinkingCards?.length) && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <SliderComponent size={2} sliderSettings={settings}>
              {latestThinkingCards?.map((card, index) => (
                <div className="h-full pr-3 md:pr-8" key={index}>
                  <LatestThinkingCard content={card} />
                </div>
              ))}
            </SliderComponent>
          </Animation>
        )}
      </div>
    </Section>
  );
}
export default LatestThinking;
