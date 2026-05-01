import { Animation, StoryCard } from "@/components";
import { Section, SliderComponent, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";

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
async function OurSuccessStory({
  data,
  id,
  sectionClass = "bg-gradient-op-10",
  titleSize,
  titleClass,
  descriptionClass,
  descriptionSize,
  child,
  titleTag = "h3",
}) {
  const { body } = await getData();
  const { title, storyCards } = data ?? {};
  return (
    <Section id={id} className={`${sectionClass} overflow-hidden`}>
      <div className="container">
        {title && (
          <Animation
            className="mb-4 text-center xl:mb-10 md:mb-6"
            data-aos="fade-up"
            data-aos-duration="500">
            <Typography className="text-black-900" as={titleTag} size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        {child}
        {Boolean(storyCards?.length) && (
          <SliderComponent size={3} sliderSettings={settings}>
            {storyCards?.map((card, index) => (
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                className="h-full pr-3 md:pr-8"
                key={index}>
                <StoryCard
                  content={card}
                  titleSize={titleSize}
                  titleClass={titleClass}
                  descriptionClass={descriptionClass}
                  descriptionSize={descriptionSize}
                />
              </Animation>
            ))}
          </SliderComponent>
        )}
      </div>
    </Section>
  );
}
export default OurSuccessStory;
