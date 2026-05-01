import { Animation } from "@/components";
import { ArrowTop } from "@/icons";
import { Button, SliderComponent, Typography } from "@/packages/core";
import Image from "next/image";
import Link from "next/link";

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
function NewCardsSlider({
  titleSize,
  titleClass,
  descriptionClass,
  descriptionSize,
  storyCards,
}) {
  return (
    <SliderComponent size={3} sliderSettings={settings}>
      {storyCards?.map((card, index) => (
        <Animation
          data-aos="fade-up"
          data-aos-duration="500"
          className="h-full pr-3 md:pr-8"
          key={index}>
          <div
            id="main-banner"
            className="min-h-screen  md:min-h-[450px] xl:min-h-[450px] flex items-end pb-20 md:pb-0  relative success-banner-shadow rounded-[8px] overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full" />
            {img && (
              <div className="absolute top-0 left-0 z-[-1] w-full h-full">
                <div className="relative w-full h-full">
                  <picture>
                    <source
                      media="(max-width: 767px)"
                      srcSet={getImageSrc(img)}
                    />
                    <source
                      media="(min-width: 768px)"
                      srcSet={getImageSrc(img)}
                    />
                    <Image
                      src={getImageSrc(img)} // Default image
                      alt={"bg-images"}
                      quality={100}
                      fill
                      unoptimized
                      priority
                      className={`object-cover object-top`}
                    />
                  </picture>
                </div>
              </div>
            )}
            <div className="z-[1] lg:p-10 p-5">
              <div className="mt-4 md:mt-6">
                {subTitle && (
                  <Typography
                    size={titleSize}
                    className={`${titleClass} md:mb-3 mb-2 line-clamp-2`}>
                    {subTitle}
                  </Typography>
                )}
                {title && (
                  <Typography
                    size={descriptionSize}
                    className={`${descriptionClass}`}>
                    {content?.title}
                  </Typography>
                )}
                {path && (
                  <Link href={path} target="_blank" passHref>
                    <Button
                      label={"Read More"}
                      intent="label"
                      size="medium2"
                      className="!min-h-fit !p-0 mt-3 font-semibold text-white bg-transparent xl:mt-6"
                      endIcon={
                        <ArrowTop className=" text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
                      }
                      type="button"
                    />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </Animation>
      ))}
    </SliderComponent>
  );
}

export default NewCardsSlider;
