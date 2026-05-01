import { Animation } from "@/components";
import { ArrowTop } from "@/icons";
import { Button } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";

function TechnologyBlock({ data, bgColor }) {
  const { img, alt, button, path } = data ?? {};
  return (
    <Animation
      data-aos="fade-up"
      data-aos-duration="500"
      className={`relative xl:h-[300px] rounded-[8px]  md:h-[300px] h-auto w-full  ease-in-out overflow-hidden`}>
      {img && (
        <div className="hidden h-full transition-transform duration-300 ease-in-out hover:transform hover:scale-105 md:block">
          <div className="absolute inset-0 bg-opacity-20 bg-black-900 z-[1] block responsive-banner-shadow" />
          <div className="relative w-full h-full">
            <Image
              src={getImageSrc(img)}
              alt={alt}
              fill
              sizes={283}
              className="object-cover"
            />
          </div>
        </div>
      )}
      {button && path && (
        <div className="md:absolute w-full text-center bottom-0 text-white  md:z-[2] h-fit">
          <Link href={path} passHref>
            <Button
              label={button}
              intent="label"
              size="medium2"
              className={`justify-between w-full mt-3 !py-5 md:!rounded-none font-semibold xl:mt-6 text-black-900 ${bgColor} `}
              endIcon={
                <ArrowTop className=" p-0.5 w-[26px] h-[26px] rounded-full flex justify-center items-center bg-white transform rotate-90" />
              }
              type="button"
            />
          </Link>
        </div>
      )}
    </Animation>
  );
}

export default TechnologyBlock;
