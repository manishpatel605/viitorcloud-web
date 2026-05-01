import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";

function SmallCards({ img, title, description }) {
  return (
    <div
      className={`relative xl:h-[300px]  md:h-[250px] h-[250px] w-full  ease-in-out overflow-hidden group rounded-[8px]`}>
      {img && (
        <>
          <div className="h-full absolute w-full card-custom-shadow inset-0 z-[1] block"></div>
          <div className="relative xl:h-[150px] xl:mt-[150px] h-[125px] mt-[125px] transition-transform duration-300 ease-in-out group-hover:transform group-hover:scale-105">
            <Image
              src={getImageSrc(img)}
              alt={title}
              fill
              className="object-cover"
              sizes={283}
            />
          </div>
        </>
      )}
      <div className="xl:px-8 px-4 md:my-8 my-6 absolute w-full top-0 z-[2] h-fit">
        {title && (
          <Typography size={20} className="text-white">
            {title}
          </Typography>
        )}
        {description && (
          <Typography size={18} className="text-grey-500 mt-[10px]">
            {description}
          </Typography>
        )}
      </div>
    </div>
  );
}

export default SmallCards;
