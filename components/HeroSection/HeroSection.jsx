"use client";
import { IMAGE_URL } from "@/config";
import { CrossRightArrow } from "@/icons";
import { Button, Typography } from "@/packages/core";
import Image from "next/image";

function HeroSection({ details, backgroundColor, btnVariant }) {
  const { imagePath, alt, title, description, buttonLabel, path } = details;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 md:gap-8 gap-y-4 md:gap-y-0">
      {imagePath && (
        <div className="relative xl:h-[330px] md:h-[250px] h-[300px]">
          <Image
            src={`${IMAGE_URL}${imagePath}`}
            alt={alt}
            fill
            sizes="100%"
            className="object-cover w-full"
          />
        </div>
      )}
      <div className="flex flex-col justify-center">
        {title && (
          <Typography
            as="h3"
            size="30"
            className={`md:mb-6 mb-4 ${
              backgroundColor === "black" ? `text-white` : `text-black-900`
            } `}>
            {title}
          </Typography>
        )}
        {description && (
          <Typography
            className={`xl:mb-10 md:mb-6 mb-4 ${
              backgroundColor === "black" ? `text-grey-100` : `text-black-900`
            }`}>
            {description}
          </Typography>
        )}
        {buttonLabel && (
          <Button
            label={buttonLabel}
            onClick={() => path && window?.open(path, "_blank")}
            className="w-fit"
            size="medium"
            intent={btnVariant}
            endIcon={<CrossRightArrow className="xl:w-[26px] w-5" />}
          />
        )}
      </div>
    </div>
  );
}

export default HeroSection;
