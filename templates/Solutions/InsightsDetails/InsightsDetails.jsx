import {
  Animation,
  LatestThinkingCard,
  ResponsiveContentRenderer,
  SmallCard,
} from "@/components";
import { SliderArrow } from "@/icons";
import {
  IconButton,
  Section,
  SliderComponent,
  Typography,
} from "@/packages/core";
import { getData } from "@/utils/useServer";
import Link from "next/link";
const settings = {
  className: "md:-mr-8 -mr-3 custom-arrow down-arrows",
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 3,
  initialSlide: 0,
  autoplay: false,
  arrows: true,
  nextArrow: <IconButton icon={<SliderArrow className="w-4 h-3 md:w-6" />} />,
  prevArrow: (
    <IconButton
      icon={<SliderArrow className="w-4 h-3 transform rotate-180 md:w-6" />}
    />
  ),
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
export default async function InsightsDetails({ wrapperClass, id }) {
  const { body } = await getData();
  const { title, largeCard, storyCards } = body?.insightsDetails ?? {};

  return (
    <Section className={wrapperClass} id={id}>
      <div className="container">
        {title && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="mb-4 text-center xl:mb-15 md:mb-10">
            <Typography as="h3" size={54} className="text-black-900">
              {title}
            </Typography>
          </Animation>
        )}
        <ResponsiveContentRenderer showInDesktop={true} showInTablet={true}>
          <div className="grid grid-cols-12 md:gap-8 gap-y-4 ">
            <Animation
              data-aos="fade-up"
              data-aos-duration="500"
              className="col-span-12 md:col-span-12 lg:col-span-6">
              <LatestThinkingCard
                content={largeCard}
                innerBox="p-5 bg-white"
                imageWrapperClass="h-[200px] md:h-[257px] xl:h-[315px]"
                descWrap=" xl:min-h-[99px]"
              />
            </Animation>
            <div className="col-span-12 md:col-span-12 lg:col-span-6">
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                className="grid grid-cols-12 md:gap-8 gap-y-4">
                {storyCards?.map((data, index) => (
                  <div className="col-span-12 md:col-span-6" key={index}>
                    {data?.path ? (
                      <Link href={data?.path} target="_blank">
                        <SmallCard
                          content={data}
                          innerBox="px-5 py-4 bg-white"
                          imageWrapperClass="h-[142px] md:h-[113px] xl:h-[142px]"
                        />
                      </Link>
                    ) : (
                      <SmallCard
                        content={data}
                        innerBox="px-5 py-4 bg-white"
                        imageWrapperClass="h-[142px] md:h-[113px] xl:h-[142px]"
                      />
                    )}
                  </div>
                ))}
              </Animation>
            </div>{" "}
          </div>
        </ResponsiveContentRenderer>
        <ResponsiveContentRenderer showInMobile={true}>
          <div className="pb-10 md:pb-7">
            <SliderComponent
              size={3}
              sliderSettings={settings}
              className="!overflow-visible">
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                className="pr-3 md:pr-8">
                {largeCard?.path ? (
                  <Link href={largeCard?.path} target="_blank">
                    <SmallCard
                      content={largeCard}
                      innerBox="px-5 py-4 bg-white"
                      imageWrapperClass="h-[142px] md:h-[113px] xl:h-[142px]"
                      titleWrap="min-h-[48px] md:min-h-fit"
                    />
                  </Link>
                ) : (
                  <SmallCard
                    content={largeCard}
                    innerBox="px-5 py-4 bg-white"
                    imageWrapperClass="h-[142px] md:h-[113px] xl:h-[142px]"
                    titleWrap="min-h-[48px] md:min-h-fit"
                  />
                )}
              </Animation>
              {storyCards?.map((data, index) => (
                <Animation
                  data-aos="fade-up"
                  data-aos-duration="500"
                  className="pr-3 md:pr-8"
                  key={index}>
                  {data?.path ? (
                    <Link href={data?.path} target="_blank">
                      <SmallCard
                        content={data}
                        innerBox="px-5 py-4 bg-white"
                        imageWrapperClass="h-[142px] md:h-[113px] xl:h-[142px]"
                      />
                    </Link>
                  ) : (
                    <SmallCard
                      content={data}
                      innerBox="px-5 py-4 bg-white"
                      imageWrapperClass="h-[142px] md:h-[113px] xl:h-[142px]"
                    />
                  )}
                </Animation>
              ))}
            </SliderComponent>
          </div>
        </ResponsiveContentRenderer>
      </div>
    </Section>
  );
}
