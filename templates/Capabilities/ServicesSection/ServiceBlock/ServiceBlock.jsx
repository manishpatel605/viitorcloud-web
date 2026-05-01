"use client";
import { useGetMaxHeight } from "@/hooks";
import { TriangleRightArrow } from "@/icons";
import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";

function ServiceBlock({ details }) {
  const { headingRefs, maxHeight } = useGetMaxHeight();
  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 md:grid-cols-2 xl:gap-8 md:gap-6 gap-y-4 gap-x-0">
      {details?.map(
        ({ title, backgroundImg, path, links, description }, index) => (
          <div className="relative p-4 bg-white xl:p-6 md:p-6" key={index}>
            {backgroundImg && (
              <div className="absolute top-0 left-0 hidden w-full h-full xl:block z-1">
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
                <div
                  ref={(el) => (headingRefs.current[index] = el)}
                  style={{ minHeight: `${maxHeight}px` }}>
                  <Link href={`${path}`} target="_blank">
                    <Typography
                      size={30}
                      className="mb-4 capitalize text-verdigris-900 xl:mb-8">
                      {title}
                    </Typography>
                  </Link>
                </div>
              )}
              {Boolean(links?.length) && (
                <div className="mb-4 xl:mb-15 md:mb-10">
                  {links?.map(({ path, name }, index) => (
                    <Link
                      className="flex items-center mb-3 group"
                      target="_blank"
                      key={index}
                      href={`${path}`}>
                      <Typography
                        size={20}
                        className="mr-2 group-hover:text-verdigris-900 xl:leading-30 min-w-min">
                        {name}
                      </Typography>
                      <TriangleRightArrow className="text-black-900 group-hover:text-verdigris-900" />
                    </Link>
                  ))}
                </div>
              )}
              {description && (
                <Typography
                  size={24}
                  className="capitalize text-black-600 xl:leading-40">
                  {description}
                </Typography>
              )}
            </div>
          </div>
        )
      )}
    </div>
  );
}

export default ServiceBlock;
