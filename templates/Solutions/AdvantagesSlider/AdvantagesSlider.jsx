import { ArrowTop, SliderArrow } from "@/icons";
import {
  Button,
  IconButton,
  Section,
  SliderComponent,
  Typography,
} from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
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
      breakpoint: 1024,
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
export default async function AdvantagesSlider({ id }) {
  const data = await getData();
  const { body } = data;
  const { title, description, card } = body?.advantagesSlider ?? {};

  return (
    <Section className="bg-violet-700/40 !overflow-hidden" id={id}>
      <div className="container">
        {title && (
          <Typography
            className="mb-4 text-black-900 xl:mb-10 md:mb-6"
            as="h3"
            size={54}>
            {title}
          </Typography>
        )}
        {description && (
          <Typography size={20} className="mb-8 md:mb-15">
            {description}
          </Typography>
        )}
      </div>
      <div className="container">
        {Boolean(card?.length) && (
          <div className={`mt-5 pb-15 ${card?.length > 3 ? "" : "lg:pb-0"} `}>
            <SliderComponent
              size={3}
              sliderSettings={settings}
              className="!overflow-visible tech-slider">
              {card?.map(({ title, description, button, path, linkPath }) => (
                <div className="pr-3 md:pr-8" key={title}>
                  <div className=" flex flex-col rounded-[8px] md:min-h-[315px] h-full py-7 px-5 bg-white border border-grey-100">
                    <div className="relative w-[178px] h-[48px] mb-3 md:mb-6 text-left ">
                      <Image
                        src={getImageSrc(path)}
                        alt={title}
                        fill
                        sizes="100%"
                        className="object-contain object-left w-full"
                      />
                    </div>
                    {title && (
                      <Typography
                        size={20}
                        className="mb-3 uppercase md:mb-5 text-black-900">
                        {title}
                      </Typography>
                    )}
                    {description && (
                      <Typography size={18} className="text-black-600">
                        {description}
                      </Typography>
                    )}
                    {button && (
                      <div className="mt-auto">
                        <Link href={`${linkPath}`} passHref className="mt-auto">
                          <Button
                            intent="label"
                            label={button}
                            size="medium2"
                            className="pl-0 bg-transparent hover:text-crayola-900"
                            endIcon={
                              <ArrowTop
                                className="p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90"
                                pathFill="white"
                              />
                            }
                          />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </SliderComponent>
          </div>
        )}
      </div>
    </Section>
  );
}
