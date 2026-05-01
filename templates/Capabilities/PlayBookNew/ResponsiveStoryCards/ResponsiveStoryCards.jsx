import { SmallArrowRight } from "@/icons";
import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import React from "react";

function ResponsiveStoryCards({ data, panel, lastIndex }) {
  const { title, subTitle, img, points } = data ?? {};
  return (
    <div className="flex w-full gap-4">
      <div className="min-w-[60px] relative">
        <div className="absolute left-[50%] translate-x-[-50%] border border-verdigris-900 flex items-center justify-center top-0 content-[' '] w-10 h-10 mx-auto text-center rounded-full min-w-10 min-h-10 text-black-900 bg-turquoise-700 z-[6]">
          <Typography as="span">{panel}</Typography>
        </div>
        <div
          className={`w-[1px] h-full bg-grey-100 absolute left-[50%] translate-x-[-50%] top-0 content-[' '] z-1 ${
            lastIndex === panel - 1 ? "hidden" : ""
          }`}
        />
      </div>
      <div className="w-full">
        <div className="w-full h-[230px] relative rounded-[8px] overflow-hidden">
          <Image
            src={getImageSrc(img)}
            fill
            className="object-cover"
            alt={title}
          />
        </div>
        <div className="flex flex-col py-5">
          {subTitle && (
            <div>
              <Typography className={`text-black-900 capitalize`} size={30}>
                {subTitle}
              </Typography>
            </div>
          )}
          <div className="h-[1px] my-2 w-full bg-grey-100 content-[' ']" />
          {title && (
            <Typography
              className={`text-black-600 xl:leading-30 line-clamp-5`}
              size={18}>
              {title}
            </Typography>
          )}
          <div className="my-4 md:my-10">
            <ul className="gap-8">
              {points?.map((item) => (
                <li key={item} className="max-w-full word-break">
                  <div className="flex flex-wrap w-full mb-3 text-indigo-800 md:mb-4">
                    <SmallArrowRight className="w-4 mt-0.5" />
                    <Typography
                      as="span"
                      size={18}
                      className="inline-flex flex-wrap items-center ml-3 text-black-700  max-w-[calc(100%_-_40px)]">
                      {item}
                    </Typography>
                  </div>
                </li>
              ))}
            </ul>
          </div>{" "}
        </div>
      </div>
    </div>
  );
}

export default ResponsiveStoryCards;
