import { Animation } from "@/components";
import { SliderComponent, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import findIcons from "@/utils/icons";
import Image from "next/image";
import Link from "next/link";

function LaravelEcosystemCard({ cardData }) {
  const settings = {
    className: "md:-mr-1 -mr-2",
    dots: true,
    speed: 500,
    slidesToShow: 12,
    slidesToScroll: 4,
    autoplay: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1366,
        settings: {
          slidesToShow: 10,
          slidesToScroll: 4,
        },
      },
      {
        breakpoint: 1199,
        settings: {
          slidesToShow: 6,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 6,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <Animation data-aos="fade-up" data-aos-duration="500">
      <SliderComponent sliderSettings={settings} size={12}>
        {cardData.map(({ imagePath, name, paths }, index) => (
          <div key={index} className="pr-3 md:pr-8">
            <div className="overflow-hidde">
              <div className={`block relative h-[110px] md:h-[110px]  w-full`}>
                {imagePath && (
                  <>
                    <Image
                      src={getImageSrc(imagePath)}
                      alt={name}
                      fill
                      className="object-cover object-left-top !h-[73px] !w-[73px] !relative"
                      sizes={73}
                    />
                  </>
                )}
                <div className="absolute bottom-0 z-[2] w-full text-center">
                  {name && (
                    <Typography size={13} className="text-black">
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

export default LaravelEcosystemCard;
