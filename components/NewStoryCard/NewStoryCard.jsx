"use client";
import { Button, Typography } from "@/packages/core";
import Card from "../Card";
import Image from "next/image";
import { getImageSrc } from "@/utils";
import { ArrowTop } from "@/icons";
import Link from "next/link";

function NewStoryCard({
  content,
  titleSize = 30,
  titleClass = "text-white",
  descriptionClass = "text-white xl:leading-30",
  descriptionSize = 20,
  imgClass = "rounded-[8px]",
}) {
  const { subTitle, title, img, path } = content ?? {};

  return (
    <div
      id="main-banner"
      className="min-h-screen  md:min-h-[560px] xl:min-h-[640px] flex items-end pb-20 md:pb-0  relative success-banner-shadow rounded-[8px] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full" />
      {img && (
        <div className="absolute top-0 left-0 z-[-1] w-full h-full">
          <div className="relative w-full h-full">
            <picture>
              <source media="(max-width: 767px)" srcSet={getImageSrc(img)} />
              <source media="(min-width: 768px)" srcSet={getImageSrc(img)} />
              <Image
                src={getImageSrc(img)} // Default image
                alt={"bg-images"}
                quality={100}
                fill
                unoptimized
                priority
                className={`object-cover object-top`}
              />
            </picture>
          </div>
        </div>
      )}
      <div className="z-[1] lg:p-10 p-5 max-w-[50%]">
        <div className="mt-4 md:mt-6">
          {subTitle && (
            <Typography
              size={titleSize}
              className={`${titleClass} md:mb-3 mb-2 line-clamp-2`}>
              {subTitle}
            </Typography>
          )}
          {title && (
            <Typography
              size={descriptionSize}
              className={`${descriptionClass}`}>
              {content?.title}
            </Typography>
          )}
          {path && (
            <Link href={path} target="_blank" passHref>
              <Button
                label={"Read More"}
                intent="label"
                size="medium2"
                className="!min-h-fit !p-0 mt-3 font-semibold text-white bg-transparent xl:mt-6"
                endIcon={
                  <ArrowTop className=" text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
                }
                type="button"
              />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default NewStoryCard;
