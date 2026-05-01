import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";

export default function Card({ experience }) {
  const { imgPath, title, alt } = experience;
  return (
    <div
      className={`relative xl:h-[360px] rounded-[8px]  md:h-[300px] h-[450px] w-full  ease-in-out overflow-hidden`}>
      {imgPath && (
        <div className="h-full transition-transform duration-300 ease-in-out hover:transform hover:scale-105">
          <div className="absolute inset-0 bg-opacity-20 bg-black-900 z-[1] block" />
          <div className="relative w-full h-full">
            <Image src={getImageSrc(imgPath)} alt={alt} fill sizes={283} />
          </div>
        </div>
      )}
      {title && (
        <Typography
          size={22}
          className="absolute w-full text-center bottom-0 xl:px-8 px-4 md:my-8 my-6 text-white  z-[2] h-fit">
          {title}
        </Typography>
      )}
    </div>
  );
}
