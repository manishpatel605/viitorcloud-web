import { Animation, ResponsiveContentRenderer } from "@/components";
import { Section, SliderComponent, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
const settings = {
  className: "md:-mr-8 -mr-3",
  dots: true,
  infinite: true,
  speed: 5000,
  slidesToShow: 3,
  slidesToScroll: 3,
  initialSlide: 0,
  autoplay: true,
  arrows: false,
  responsive: [
    {
      breakpoint: 1199,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 4,
      },
    },
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
      },
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 575,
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
export default function Brands({ brands, sectionWrapper }) {
  return (
    <Section
      size="verySmall"
      className={`${sectionWrapper} relative py-10 overflow-hidden`}>
      <div className="container h-[140px]">
        <Animation
          data-aos="fade-up"
          data-aos-offset="50"
          data-aos-duration="1000"
          className="relative before:absolute before:content-[''] before:h-[1px]
          before:w-[37%] before:top-[50%] before:transform before:z-[-1]
          before:-translate-y-1/2 before:left-0 before:border
          before:border-black-700 after:absolute after:content-[''] after:h-[1px]
          after:w-[37%] after:top-[50%] after:transform after:-translate-y-1/2
          after:right-0 after:border after:border-black-700 after:z-[-1] ">
          <Typography
            size={18}
            className="text-grey-500 text-center w-[220px] md:w-[270px] z-[1] mx-auto">
            Trusted by global enterprises
          </Typography>
        </Animation>
        <ResponsiveContentRenderer showInDesktop={true}>
          <Animation
            data-aos="fade-up"
            className="flex h-full gap-x-4"
            data-aos-offset="50"
            data-aos-duration="1000">
            {Boolean(brands?.length) &&
              brands.map(({ imgPath, alt }, index) => (
                <div
                  key={index}
                  className="inline-flex relative w-[250px] lg:w-[178px] h-[130px]">
                  <Image
                    src={getImageSrc(imgPath)}
                    alt={alt}
                    fill
                    sizes="auto"
                    className="object-contain"
                  />
                </div>
              ))}
          </Animation>
        </ResponsiveContentRenderer>
        <ResponsiveContentRenderer showInTablet={true} showInMobile={true}>
          {Boolean(brands?.length) && (
            <SliderComponent size={3} sliderSettings={settings}>
              {brands.map(({ imgPath, alt }, index) => (
                <div className="h-full pr-3 md:pr-8" key={index}>
                  <div className="inline-flex relative w-full lg:w-[178px] h-[130px]">
                    <Image
                      src={getImageSrc(imgPath)}
                      alt={alt}
                      fill
                      className="object-contain"
                      sizes="auto"
                    />
                  </div>
                </div>
              ))}
            </SliderComponent>
          )}
        </ResponsiveContentRenderer>
      </div>
    </Section>
  );
}
