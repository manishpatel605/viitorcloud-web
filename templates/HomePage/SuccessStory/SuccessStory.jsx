import { StoryCard } from "@/components";
import { Section, SliderComponent, Typography } from "@/packages/core";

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
function SuccessStory({ data }) {
  // const { body } = await getData();
  const { title, storyCards } = data ?? {};
  // const shuffledStoryCards = [...storyCards].sort(() => Math.random() - 0.5);
  return (
    <Section className="bg-grey-100/40">
      <div className="container">
        {title && (
          <div className="xl:mb-10 md:mb-6 mb-4 text-center">
            <Typography className="text-black-900" as="h2" size={54}>
              {title}
            </Typography>
          </div>
        )}
        {Boolean(storyCards?.length) && (
          <SliderComponent size={3} sliderSettings={settings}>
            {storyCards?.map((card, index) => (
              <div className="md:pr-8 pr-3 h-full" key={index}>
                <StoryCard content={card} />
              </div>
            ))}
          </SliderComponent>
        )}
      </div>
    </Section>
  );
}
export default SuccessStory;
