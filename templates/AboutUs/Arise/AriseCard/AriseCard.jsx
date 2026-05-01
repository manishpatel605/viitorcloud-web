import { Animation } from "@/components";
import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";

function AriseCard({ data }) {
  const getDataAos = (condition) => {
    switch (condition) {
      case 0:
        return "fade-right";
      case 1:
        return "fade-up";
      case 2:
        return "fade-down";
      case 3:
        return "fade-left";
      default:
        return "";
    }
  };
  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 md:grid-cols-2 xl:gap-8 md:gap-6 gap-y-4 gap-x-0">
      {data?.map(({ title, backgroundImg, description }, index) => (
        <Animation
          data-aos={getDataAos(index)}
          data-aos-duration="1000"
          key={index}
          className="bg-white xl:p-6 md:p-6 p-4 relative rounded-[8px] overflow-hidden">
          {backgroundImg && (
            <div className="absolute top-0 left-0 w-full h-full z-1">
              <div className="relative w-full h-full">
                <Image
                  src={getImageSrc(backgroundImg)}
                  alt={title}
                  className="object-cover"
                  fill
                  sizes={283}
                />
              </div>
            </div>
          )}
          <div className="relative z-10 flex flex-col">
            {title && (
              <div>
                <Typography
                  size={22}
                  className="mb-3 capitalize text-black-900 xl:mb-5">
                  {title}
                </Typography>
              </div>
            )}
            {description && (
              <Typography size={18} className=" text-black-700">
                {description}
              </Typography>
            )}
          </div>
        </Animation>
      ))}
    </div>
  );
}

export default AriseCard;
