import { Animation } from "@/components";
import { ArrowRight, ArrowTop, SliderArrow } from "@/icons";
import {
  Button,
  IconButton,
  Section,
  SliderComponent,
  Typography,
} from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";

const settings = {
  className: "md:-mr-8 -mr-3 custom-arrow down-arrows",
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  initialSlide: 0,
  autoplay: false,
  arrows: true,
  nextArrow: (
    <IconButton
      aria-label="Next"
      icon={<SliderArrow className="w-4 h-3 md:w-6" />}
    />
  ),
  prevArrow: (
    <IconButton
      aria-label="Prev"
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
        variableWidth: false,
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
export default async function WhyToWork({ whyToWork, contactBlock }) {
  const { title, card } = whyToWork ?? {};
  return (
    <Section className=" bg-white">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography
              className="mb-4 text-black-900 xl:mb-10 md:mb-6 text-center"
              as="h3"
              size={54}
            >
              {title}
            </Typography>
          </Animation>
        )}
      </div>
      <div className="container">
        <Animation
          data-aos="fade-up"
          data-aos-duration="500"
          className="mt-5 pb-15"
        >
          {Boolean(card?.length) && (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {card?.map(({ text1, textBold, text2, imagePath }, index) => (
                <div
                  className="rounded-[8px] h-full py-7 px-5 bg-indigo-50"
                  key={index}
                >
                  <Image
                    src={getImageSrc(imagePath)}
                    alt={textBold}
                    width={48}
                    height={48}
                    className="object-contain mb-3"
                    sizes={48}
                  />
                  <Typography size={20}>
                    {text1 && <span>{text1}</span>}&nbsp;
                    {textBold && <strong>{textBold}</strong>}&nbsp;
                    {text2 && <span>{text2}</span>}
                  </Typography>
                </div>
              ))}
            </div>
          )}
        </Animation>
        {contactBlock && (
          <div className="flex flex-wrap items-center justify-center md:justify-between p-6 bg-indigo-900 md:py-3 md:px-5 gap-3 rounded-[8px]">
            <Animation
              data-aos-duration="500"
              data-aos="fade-up"
              data-aos-anchor-placement="top-bottom"
            >
              <Typography
                size={20}
                className="text-white max-w-2xl hidden md:block"
              >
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
    </Section>
  );
}
