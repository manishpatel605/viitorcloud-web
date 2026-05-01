import { ArrowTop } from "@/icons";
import { Button, Chip, Typography } from "@/packages/core";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { getImageSrc } from "@/utils";
function PortfolioSmallCard({ card }) {
  const { imgPath, title, alt, path, subTitle, category, displayCategory } =
    card;
  return (
    <div className="w-full rounded-[8px] overflow-hidden">
      <div className="relative w-full h-[230px] max-h-[230px]">
        {imgPath?.includes("media") ? (
          <Image
            fill
            className="object-cover"
            src={getImageSrc(imgPath)}
            alt={alt}
            sizes="auto"
          />
        ) : (
          <Image fill className="object-cover" src={imgPath} alt={alt} />
        )}
      </div>
      <div className="p-8 bg-grey-200 lg:h-[320px] md:h-[280px]">
        <div className="flex flex-col h-full">
          <Chip
            size="small"
            intent="whiteBlue"
            label={displayCategory}
            className="w-auto h-fit rounded-[60px] font-normal mx-0"
          />
          <Typography size={24} className="mt-8 font-semibold">
            {title}
          </Typography>
          <div className="mt-auto">
            <Link href={path} target="_blank" passHref>
              <Button
                label={"Read More"}
                intent="label"
                size="medium2"
                className="!min-h-fit !p-0 mt-3 font-semibold text-black-800 bg-transparent xl:mt-6"
                endIcon={
                  <ArrowTop className=" text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
                }
                type="button"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PortfolioSmallCard;
