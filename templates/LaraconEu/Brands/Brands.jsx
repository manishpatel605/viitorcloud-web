import { Animation, ResponsiveContentRenderer } from "@/components";
import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowRight } from "@/icons";
import { Button, Section, SliderComponent, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";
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
    }
  ],
};
export default function Brands({ brands, sectionWrapper, contactBlock }) {
  return (
    <Section className={`${sectionWrapper} relative py-10 overflow-hidden`}>
      <div className="container">
        <div className="flex flex-col gap-y-15">
          <Animation
            data-aos="fade-up"
            data-aos-offset="50"
            data-aos-duration="1000"
            className="relative">
            <Typography
              size={54}
              className="text-center capitalize z-[1] mx-auto">
              Trusted by global enterprises
            </Typography>
          </Animation>
          <ResponsiveContentRenderer showInDesktop={true}>
            <Animation
              data-aos="fade-up"
              className="flex justify-center flex-wrap h-full gap-8"
              data-aos-offset="50"
              data-aos-duration="1000">
              {Boolean(brands?.length) &&
                brands.map(({ imgPath, alt }, index) => (
                  <div
                    key={index}
                    className="bg-white inline-flex w-[250px] lg:w-[178px] h-[93px] p-5">
                    <div className="relative w-full h-full">
                      <Image
                        src={getImageSrc(imgPath)}
                        alt={alt}
                        fill
                        sizes="100%"
                        objectFit="contain"
                      />
                    </div>
                  </div>
                ))}
            </Animation>
          </ResponsiveContentRenderer>
          <ResponsiveContentRenderer showInTablet={true} showInMobile={true}>
            {Boolean(brands?.length) && (
              <SliderComponent size={3} sliderSettings={settings}>
                {brands.map(({ imgPath, alt }, index) => (
                  <div className="h-full pr-3 md:pr-8" key={index}>
                    <div className="inline-flex relative w-full lg:w-[178px] h-[110px]">
                      <div className="relative w-full h-full">
                        <Image
                          src={getImageSrc(imgPath)}
                          alt={alt}
                          fill
                          className="object-contain"
                          sizes="auto"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </SliderComponent>
            )}
          </ResponsiveContentRenderer>
          {contactBlock && (
            <div className="flex flex-wrap items-center justify-center md:justify-between p-6 bg-indigo-900 md:py-3 md:px-5 gap-3 rounded-[8px]">
              <Animation
                data-aos-duration="500"
                data-aos="fade-up"
                data-aos-anchor-placement="top-bottom">
                <Typography size={20} className="text-white max-w-2xl hidden md:block">
                  {contactBlock?.description}
                </Typography>
              </Animation>
              <Link href={contactBlock?.buttonPath} passHref>
                <Button
                  intent="whiteFill"
                  label={contactBlock?.title}
                  endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
                />
              </Link>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
