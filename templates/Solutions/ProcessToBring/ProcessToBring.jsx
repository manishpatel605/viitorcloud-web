import { ResponsiveContentRenderer } from "@/components";
import { SliderArrow } from "@/icons";
import {
  IconButton,
  Section,
  SliderComponent,
  Typography,
} from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import SmallCards from "../SmallCards";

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
async function ProcessToBring({
  wrapperClass = "bg-[linear-gradient(110deg,rgba(58,119,238,0.10)_0%,rgba(103,40,245,0.10)_32.73%,rgba(12,179,183,0.10)_64.29%,rgba(0,235,210,0.10)_100%)]",
}) {
  const data = await getData();
  const { body } = data;
  const { title, card, largeBlock } = body?.exploreSolutions ?? {};
  return (
    <Section className={wrapperClass}>
      <div className="container">
        {title && (
          <div className="mb-4 xl:mb-15 md:mb-10">
            <Typography as="p" size={54} className="text-black-900">
              {title}
            </Typography>
          </div>
        )}
        <ResponsiveContentRenderer showInDesktop={true} showInTablet={true}>
          <div className="grid grid-cols-12 md:gap-8 gap-y-4 ">
            <div className="col-span-12 md:col-span-8">
              <div className="grid grid-cols-12 md:gap-8 gap-y-4">
                {Boolean(card?.length) &&
                  card?.map(({ img, title, description }) => (
                    <div className="col-span-12 md:col-span-6" key={title}>
                      <SmallCards
                        img={img}
                        title={title}
                        description={description}
                      />
                    </div>
                  ))}
              </div>
            </div>
            <div className="col-span-12 md:col-span-4">
              <div
                className={`relative h-full w-full  ease-in-out overflow-hidden group rounded-[8px]`}>
                {largeBlock?.img && (
                  <div className="min-h-[250px] h-full">
                    <div className="absolute h-full w-full card-custom-shadow inset-0 z-[1] block"></div>
                    <div className="relative xl:h-[332px] xl:mt-[300px] h-[266px] mt-[266px] transition-transform duration-300 ease-in-out group-hover:transform group-hover:scale-105">
                      <Image
                        src={getImageSrc(largeBlock?.img)}
                        alt={title}
                        fill
                        className="object-cover"
                        sizes={283}
                      />
                    </div>
                  </div>
                )}
                <div className="xl:px-8 px-4 md:my-8 my-6 absolute w-full top-0 z-[2] h-fit">
                  {largeBlock?.title && (
                    <Typography size={20} className="text-white">
                      {largeBlock?.title}
                    </Typography>
                  )}
                  {largeBlock?.description && (
                    <Typography size={18} className="text-grey-500 mt-[10px]">
                      {largeBlock?.description}
                    </Typography>
                  )}
                </div>
              </div>
            </div>
          </div>
        </ResponsiveContentRenderer>

        <ResponsiveContentRenderer showInMobile={true}>
          <div className="pb-10 md:pb-7">
            <SliderComponent
              size={3}
              sliderSettings={settings}
              className="!overflow-visible">
              {Boolean(card?.length) &&
                card?.map(({ img, title, description }) => (
                  <div className="pr-3 md:pr-8" key={title}>
                    <SmallCards
                      img={img}
                      title={title}
                      description={description}
                    />
                  </div>
                ))}
              <div className="pr-3 md:pr-8">
                <SmallCards
                  img={largeBlock?.img}
                  title={largeBlock?.title}
                  description={largeBlock?.description}
                />
              </div>
            </SliderComponent>
          </div>
        </ResponsiveContentRenderer>
      </div>
    </Section>
  );
}

export default ProcessToBring;
