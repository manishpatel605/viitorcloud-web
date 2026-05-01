import { Animation, ResponsiveContentRenderer } from "@/components";
import { Section, SliderComponent, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
const settings = {
  className: "md:-mr-8 -mr-3 ",
  dots: false,
  infinite: true,
  speed: 1500,
  autoplaySpeed: 1500,
  slidesToShow: 3,
  slidesToScroll: 3,
  initialSlide: 0,
  swipeToSlide: true,
  autoplay: true,
  arrows: false,
  touchMove: true,
  cssEase: "linear",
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
        slidesToShow: 2,
        slidesToScroll: 2,
        centerPadding: "20px",
        speed: 3500,
        autoplaySpeed: 3500,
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
export default function Brands({
  brands,
  sectionWrapper,
  sectionSize = "verySmall",
  textBackground = "bg-white",
  imageWrapper = "lg:w-[178px] h-[130px]",
  titleWrapper,
}) {
  return (
    <Section
      size={sectionSize}
      className={`overflow-hidden relative py-10 ${sectionWrapper}`}
    >
      <div className="container">
        <Animation
          data-aos="fade-up"
          data-aos-offset="50"
          data-aos-duration="1000"
          className="relative before:absolute before:content-[''] before:h-[1px]
          before:w-[37%] before:top-[50%] before:transform before:z-[-1]
          before:-translate-y-1/2 before:left-0 before:border
          before:border-grey-100 after:absolute after:content-[''] after:h-[1px]
          after:w-[37%] after:top-[50%] after:transform after:-translate-y-1/2
          after:right-0 after:border after:border-grey-100 after:z-[-1]"
        >
          <Typography
            size={18}
            as="h2"
            className={`mx-auto text-center text-black-600 w-[220px] md:w-[270px] z-[1] ${titleWrapper}`}
          >
            Trusted by global enterprises
          </Typography>
        </Animation>
        <ResponsiveContentRenderer showInDesktop={true}>
          <Animation
            data-aos="fade-up"
            className="flex flex-wrap gap-x-6 mt-6 h-full"
            data-aos-offset="50"
            data-aos-duration="1000"
          >
            {Boolean(brands?.length) &&
              brands.map(({ imgPath, alt }, index) => (
                <div
                  key={index}
                  className={`inline-flex relative w-[250px] lg:w-[178px] h-[110px]`}
                >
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
                <div className="pr-3 h-full md:pr-8" key={index}>
                  <div
                    className={`inline-flex relative w-full ${imageWrapper}`}
                  >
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
