"use client";
import { AccordionMinus, AccordionPlus } from "@/icons";
import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import { useState } from "react";

const CommonAccordion = ({
  accordionData,
  wrapperClass,
  gridClass = "col-span-12 md:col-span-6",
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleClick = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <>
      <div className={gridClass}>
        <div>
          {accordionData.map((item, index) => {
            return (
              <div
                key={item?.title}
                className={`${wrapperClass} ${
                  index === activeIndex ? "max-h-[1000px]" : "max-h-[90px]"
                } transition-all ease-in-out duration-300 border border-grey-100 rounded-[8px] px-4 py-4 md:px-8 md:py-5 mb-4 overflow-hidden`}>
                <div
                  onClick={() => handleClick(index)}
                  className={`flex justify-between accordion-item cursor-pointer ${
                    index === activeIndex ? "active " : ""
                  }`}>
                  <Typography className="text-black-900 max-w-[90%]" size={22}>
                    {item.title}
                  </Typography>
                  <span
                    className={`min-w-[27px] min-h-[27px] max-h-[27px] max-w-[27px] md:min-w-[30px] md:min-h-[30px] h-full md:max-h-[30px] md:max-w-[30px] rounded-full flex items-center justify-center transition-transform transform ${
                      index === activeIndex
                        ? "active bg-black-900"
                        : "bg-indigo-900"
                    }`}>
                    {index === activeIndex ? (
                      <AccordionMinus />
                    ) : (
                      <AccordionPlus />
                    )}
                  </span>
                </div>
                {index === activeIndex && (
                  <>
                    {item?.content && (
                      <Typography
                        size={18}
                        className={`mt-3 accordion-content text-black-600`}>
                        {item?.content}
                      </Typography>
                    )}

                    {item?.pointsTitle && (
                      <Typography
                        size={18}
                        className={`mt-3 accordion-content text-black-700`}>
                        {item?.pointsTitle}
                      </Typography>
                    )}
                    {Boolean(item?.points?.length) && (
                      <ul className="[&>*:last-child]:mb-0 my-6 pl-5">
                        {item?.points?.map((contentPoints, index) => (
                          <li
                            key={index}
                            className="relative pl-4 mb-4 md:pl-6">
                            <div className="absolute w-[5px] h-[5px] md:w-2 md:h-2 bg-verdigris-900 rounded-full top-[8px] md:top-[8px] lg:top-[7.5px] xl:top-[8.5px] left-0 content-['']"></div>
                            <Typography
                              size={18}
                              className="flex font-normal text-black-600">
                              {contentPoints}
                            </Typography>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
      {accordionData?.map((item, index) => {
        if (index === activeIndex) {
          return (
            <>
              {item?.img && (
                <div className="col-span-12 md:col-span-6" key={item.title}>
                  <div className="w-full h-[300px] relative rounded-[8px] overflow-hidden">
                    <Image src={getImageSrc(item?.img)} alt="img" fill />
                  </div>
                </div>
              )}
            </>
          );
        }
      })}
    </>
  );
};

export default CommonAccordion;
