import { Animation } from "@/components";
import { SliderComponent, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import findIcons from "@/utils/icons";
import Image from "next/image";
import Link from "next/link";
function LeaderShipCard({ cardData }) {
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
        {cardData.map(({ imagePath, alt, name, position, paths }, index) => (
          <div key={index} className="pr-3 md:pr-8">
            <div className="overflow-hidden rounded-[8px]">
              <div className={`relative h-[350px] md:h-[406px]  w-full`}>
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
                <div className="absolute bottom-0 xl:px-8 px-4 md:my-8 my-6 z-[2]">
                  {position && (
                    <Typography size={18} className="text-left text-grey-100">
                      {position}
                    </Typography>
                  )}
                  {name && (
                    <Typography
                      size={20}
                      className="mt-1 text-left text-white ">
                      {name}
                    </Typography>
                  )}
                  {Boolean(paths?.length) && (
                    <div className="flex items-center mt-2">
                      {paths?.map(({ icon, link }, index) => {
                        const svgIcon = findIcons(icon, "w-5 h-5");
                        return (
                          <Link
                            href={`${link}`}
                            key={index}
                            className="mr-3 text-white hover:text-indigo-800">
                            {svgIcon}
                          </Link>
                        );
                      })}
                    </div>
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

export default LeaderShipCard;
