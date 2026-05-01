import { Animation } from "@/components";
import { SliderComponent, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import findIcons from "@/utils/icons";
import Image from "next/image";
import Link from "next/link";
function InnovationCard({ cardData }) {
  const settings = {
    className: "md:-mr-8 -mr-3",
    dots: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    autoplay: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1366,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
        },
      },
      {
        breakpoint: 1199,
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
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <Animation data-aos="fade-up" data-aos-duration="500">
      <SliderComponent sliderSettings={settings} size={4}>
        {cardData.map(({ imagePath, name, paths }, index) => (
          <div key={index} className="pr-3 md:pr-8">
            <div className="overflow-hidden rounded-[8px]">
              <div className={`block relative h-[350px] md:h-[360px]  w-full`}>
                {imagePath && (
                  <>
                    <div className="absolute inset-0 bg-black-900/40 z-[1] block md:hidden"></div>
                    <Image
                      src={getImageSrc(imagePath)}
                      alt={name}
                      fill
                      className="object-cover object-left-top transition-transform duration-300 ease-in-out hover:transform hover:scale-105"
                      sizes={283}
                    />
                  </>
                )}
                <div className="absolute bottom-0 xl:px-8 px-4 md:my-8 my-6 z-[2] w-full">
                  {name && (
                    <Typography size={22} className="text-center text-grey-100">
                      {name}
                    </Typography>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </SliderComponent>
    </Animation>
  );
}

export default InnovationCard;
