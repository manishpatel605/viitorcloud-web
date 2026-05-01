import {
  Animation,
  NewStoryCard,
  ResponsiveContentRenderer,
  StoryCard,
} from "@/components";
import { Section, SliderComponent, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";

const settings = {
  className: "md:-mr-8 -mr-3",
  dots: true,
  infinite: true,

  slidesToShow: 1,
  slidesToScroll: 1,
  initialSlide: 0,
  autoplaySpeed: 7000,
  autoplay: true,
  arrows: false,
  responsive: [
    {
      breakpoint: 1199,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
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
async function NewSuccessStory({
  data,
  id,
  sectionClass = "bg-gradient-op-10",
  titleSize,
  titleClass,
  descriptionClass,
  descriptionSize,
  child,
  titleTag = "h2",
}) {
  const { body } = await getData();
  const { title, storyCards } = data ?? {};
  return (
    <Section id={id} className={`${sectionClass} overflow-hidden  `}>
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
          <>
            <ResponsiveContentRenderer showInDesktop={true} showInTablet={true}>
              <div className="common-dots success-section">
                <SliderComponent size={1} sliderSettings={settings}>
                  {storyCards?.map((card, index) => (
                    <Animation
                      data-aos="fade-up"
                      data-aos-duration="500"
                      className="h-full pr-3 md:pr-8"
                      key={index}>
                      <NewStoryCard
                        content={card}
                        titleSize={30}
                        titleClass={
                          "group-hover:text-indigo-900 transition-colors duration-300 text-white"
                        }
                        descriptionClass={
                          "text-white group-hover:text-black-900 transition-colors duration-300"
                        }
                        descriptionSize={18}
                      />
                    </Animation>
                  ))}
                </SliderComponent>
              </div>
            </ResponsiveContentRenderer>
            <ResponsiveContentRenderer showInMobile={true}>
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
            </ResponsiveContentRenderer>
          </>
        )}
      </div>
    </Section>
  );
}
export default NewSuccessStory;
