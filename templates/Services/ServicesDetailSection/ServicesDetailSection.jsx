import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Link from "next/link";
import React from "react";

async function ServicesDetailSection({ sectionWrapper, id }) {
  const data = await getData();
  const { body } = data;
  const { technologiesWrapper } = body ?? {};
  const getClass = (index) => {
    switch (index) {
      case 0:
        return "text-verdigris-900";
      case 1:
        return "text-blue-600";
      case 2:
        return "text-indigo-900";
      default:
        return "text-black-900"; // Default class if no matching index
    }
  };
  const getBorderClass = (index) => {
    switch (index) {
      case 0:
        return "bg-verdigris-900";
      case 1:
        return "bg-blue-600";
      case 2:
        return "bg-indigo-900";
      default:
        return "bg-grey-100"; // Default class if no matching index
    }
  };
  return (
    <Section className="bg-verdigris-900/[0.04]">
      <div className="container">
        {technologiesWrapper?.details.map((detail, index) => (
          <div key={index} className="mb-12">
            <div className="mb-6">
              <Typography
                className={`mb-6 font-semibold text-black-900 ${getClass(
                  index
                )}`}
                as="h2"
                size={24}>
                {detail?.title}
              </Typography>
              <div
                className={`w-full h-[1px]  content mb-8 ${getBorderClass(
                  index
                )}`}
              />{" "}
              <div className="grid grid-cols-12 md:gap-8 gap-y-3">
                {detail?.technology?.map((card, index) => (
                  <div
                    key={index}
                    className="col-span-6 p-1 text-left md:p-0 md:col-span-4 lg:col-span-3">
                    <Link href={card?.link}>
                      <div
                        className={`relative xl:h-[360px] rounded-[8px]  md:h-[300px] h-[230px] w-full  ease-in-out overflow-hidden`}>
                        {card?.img && (
                          <div className="h-full transition-transform duration-300 ease-in-out hover:transform hover:scale-105">
                            <div className="absolute inset-0 bg-opacity-20 bg-black-900 z-[1] block services-block-shadow" />
                            <div className="relative w-full h-full">
                              <Image
                                src={getImageSrc(card?.img)}
                                alt={card?.alt}
                                fill
                                sizes={283}
                              />
                            </div>
                          </div>
                        )}
                        {card?.title && (
                          <Typography
                            size={22}
                            className="absolute w-full text-center bottom-0 xl:px-8 px-4 md:my-8 my-6 text-white  z-[2] h-fit">
                            {card?.title}
                          </Typography>
                        )}
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default ServicesDetailSection;
