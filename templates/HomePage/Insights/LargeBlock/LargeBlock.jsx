"use client";
import { ArrowTop } from "@/icons";
import { Button, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

function LargeBlock({ sliderData }) {
  const activeItem = Math.floor(sliderData.length / 2);

  const [slider, setSlider] = useState(sliderData);
  const [selectedItem, setSelectedItem] = useState(activeItem);

  useEffect(() => {
    updateSliderData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedItem]);

  const updateSliderData = () => {
    let tempData = [...slider];

    let selectedIndex = tempData?.findIndex(
      (x, index) => index === selectedItem - 1
    );
    tempData[selectedIndex] = { ...tempData[selectedIndex], class: "" };

    const prevData = tempData.slice(0, selectedItem - 1);
    const nextData = tempData.slice(selectedItem, sliderData?.length);

    for (let i = prevData?.length - 1; i >= 0; i--) {
      if (selectedIndex >= slider?.length - 3) {
        if (i >= prevData?.length + nextData?.length - 7) {
          prevData[i].class = `itemPreview`;
          if (!(i - 1 > prevData?.length + nextData?.length - 7)) {
            if (prevData[i - 1]) {
              prevData[i - 1].class = `itemShortPreview`;
            }
          }
        } else {
          if (prevData[i - 1]) {
            prevData[i - 1].class = ``;
          }
        }
      } else if (i >= prevData?.length - 3) {
        prevData[i].class = `itemPreview`;
      } else if (i === prevData?.length - 4) {
        prevData[i].class = `itemShortPreview`;
      } else {
        prevData[i].class = "";
      }
    }

    for (let i = 0; i < nextData?.length; i++) {
      if (selectedIndex <= 3) {
        if (i < 7 - selectedIndex) {
          nextData[i].class = `itemPreview`;
          if (!(i + 1 < 7 - selectedIndex)) {
            if (nextData[i + 1]) {
              nextData[i + 1].class = `itemShortPreview`;
            }
          }
        } else {
          if (nextData[i + 1]) {
            nextData[i + 1].class = ``;
          }
        }
      } else if (i < 3) {
        nextData[i].class = `itemPreview`;
      } else if (i === 3) {
        nextData[i].class = `itemShortPreview`;
      } else {
        nextData[i].class = "";
      }
    }
    setSlider(tempData);
  };

  const handleItemClick = (index) => {
    setSelectedItem(index + 1);
  };

  return (
    <div className="sliderWrapper">
      <div className="sliderMain">
        {slider.map((item, index) => (
          <div
            className={`sliderItem rounded-[8px] cursor-pointer ${item?.class}`}
            key={item?.title}
            // onMouseEnter={() => handleItemClick(index)}
            onClick={() => {
              window.open(`${item?.path}`, "_blank");
            }}>
            <div className="itemWrapper">
              <div className="absolute flex top-[40px] z-10">
                <div className="xl:w-[230px] lg:w-[210px] mx-4 xl:mx-[30px]">
                  {item?.subtitle && (
                    <Typography
                      size={16}
                      className="pb-4 uppercase text-grey-100">
                      {item?.subtitle}
                    </Typography>
                  )}
                  {item?.title && (
                    <Typography
                      size={22}
                      className="pb-6 text-white text-normal">
                      {item?.title}
                    </Typography>
                  )}
                </div>
                <div className="xl:w-[240px] lg:w-[185px] mx-4 xl:mx-[30px] mt-[40px]">
                  {item?.description && (
                    <Typography
                      size={18}
                      className="text-grey-100 text-normal content-block">
                      {item?.description}
                    </Typography>
                  )}
                </div>
              </div>
              <div className="bottom-block">
                <div>
                  <Typography size={64} className="text-white text-normal">
                    {item?.count?.number}
                    <Typography as="span" size={20}>
                      {item?.count?.word}
                    </Typography>
                  </Typography>
                  <div className="items-center justify-between lg:flex">
                    <Typography size={18} className="text-grey-500">
                      {item?.count?.description}
                    </Typography>
                    {item?.button && (
                      <div className="mt-4 md:mt-0">
                        <Link href={item?.path} target="_blank" passHref>
                          <Button
                            label={item?.button}
                            intent="label"
                            size="medium2"
                            className="!min-h-fit !p-0 mt-3 font-semibold text-white bg-transparent xl:mt-6 min-w-max"
                            endIcon={
                              <ArrowTop className=" text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
                            }
                            type="button"
                          />
                        </Link>

                        {/* <Button
                            intent="blackOutline"
                            label={item?.button}
                            endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
                            className="border-0 text-white  !p-0 !min-h-fit hover:text-white focus:text-white hover:bg-transparent focus:bg-transparent min-w-max">
                            {item?.button}
                          </Button> */}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="image">
                <Image
                  src={getImageSrc(item?.img)}
                  alt="image"
                  className="object-cover object-left-top transition-all ease-in-out sliderImage"
                  fill
                  sizes="auto"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LargeBlock;
