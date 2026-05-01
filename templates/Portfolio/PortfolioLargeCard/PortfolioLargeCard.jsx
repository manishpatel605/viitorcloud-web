import { ArrowTop } from "@/icons";
import { Button, Chip, Typography } from "@/packages/core";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { getImageSrc } from "@/utils";

function PortfolioLargeCard({ card }) {
  const { imgPath, title, alt, subTitle, category, displayCategory,path } = card;

  return (
    <div className="w-full rounded-[8px] overflow-hidden">
      <div className="grid grid-cols-12">
        <div className="order-2 col-span-12 p-8 bg-grey-200 lg:order-1 lg:col-span-4 md:h-[280px] lg:h-full">
          <div className="flex flex-col h-full">
            <Chip
              size="small"
              intent="whiteBlue"
              label={displayCategory}
              className="w-auto h-fit lg:m-2  rounded-[60px] font-normal mx-0"
            />
            <Typography size={24} className="mt-8 font-semibold lg:mt-10">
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
        <div className="order-1 col-span-12 lg:col-span-8 lg:order-2">
          <div className="relative w-full lg:h-[450px] lg:max-h-[450px] h-[230px] max-h-[230px]">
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
        </div>
      </div>
    </div>
  );
}

export default PortfolioLargeCard;
