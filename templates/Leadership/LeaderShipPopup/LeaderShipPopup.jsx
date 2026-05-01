"use client";
import Popup from "@/components/Popup";
import { IMAGE_URL } from "@/config";
import { ArrowTop, Close, Quote } from "@/icons";
import { Button, IconButton, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import findIcons from "@/utils/icons";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function LeaderShipPopup({
  data,
  button = "Read more",
  buttonWrapperClass = "",
  size = "medium2",
}) {
  const [showModal, setShowModal] = useState(false);
  const { title, subTitle, description, icon, quotes, img, socialLink } =
    data ?? {};
  return (
    <>
      <div className={buttonWrapperClass}>
        <Button
          label={button}
          size={size}
          onClick={() => setShowModal(true)}
          intent="label"
          className="pl-0 mt-4 bg-transparent text-black-900"
          endIcon={
            <ArrowTop className="text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
          }
        />
      </div>
      <Popup
        showModal={showModal}
        setShowModal={setShowModal}
        width="w-[845px]"
        height="h-[80dvh] md:h-auto"
        bgColor="bg-white">
        <div className="relative h-full p-4 overflow-auto md:p-10 modal-scrollbar">
          <div className="mb-4 md:mb-8">
            {(title || subTitle) && (
              <Typography size={30} className="font-semibold text-black-900">
                {title},
                {subTitle && (
                  <Typography
                    as="span"
                    size={30}
                    className="font-normal text-black-600">
                    {subTitle}
                  </Typography>
                )}
              </Typography>
            )}
            <div className="inline-flex mt-[10px]">
              {Boolean(socialLink?.length) &&
                socialLink.map((item, index) => {
                  const svgIcon = findIcons(item?.icon);
                  return (
                    <Link
                      href={item?.link}
                      key={index}
                      passHref
                      target="_blank"
                      aria-label={item.label}
                      className="inline-flex items-center justify-center w-8 h-8 mt-2 mr-3 rounded text-black-900 xl:my-0 bg-grey-100/40 hover:bg-verdigris-900">
                      {svgIcon}
                    </Link>
                  );
                })}
            </div>
          </div>
          {Boolean(description?.length) && (
            <div className="[&>*:last-child]:mb-0 md:mb-8 mb-4">
              {description?.map((content, index) => (
                <Typography
                  size={20}
                  className="mb-5 text-black-900"
                  key={index}>
                  {content}
                </Typography>
              ))}
            </div>
          )}
          <div className="md:flex">
            {img && (
              <div className="w-[120px]  h-[120px] md:w-[176px] md:h-[176px] mx-auto relative rounded-[3px] overflow-hidden">
                <Image
                  src={getImageSrc(img)}
                  alt={title}
                  fill
                  sizes="auto"
                  className="object-cover"
                />
              </div>
            )}
            {quotes && (
              <div className="md:w-[calc(100%_-_176px)] md:pl-10">
                <div className="mb-3 text-verdigris-900">
                  <Quote className="w-6 h-6 lg:w-[42px] lg:h-[42px]" />
                </div>
                {quotes && (
                  <Typography size={24} className="text-black-900">
                    {quotes}
                  </Typography>
                )}
              </div>
            )}
          </div>
          <div className="absolute flex items-center justify-end md:top-10 md:right-10 top-4 right-4">
            <IconButton
              className="rounded-full mt-auto !p-0 flex items-center justify-center !text-black-900 bg-transparent hover:text-verdigris-900"
              size="small"
              onClick={() => setShowModal(false)}
              icon={<Close className="xl:w-[26px] w-5" />}></IconButton>
          </div>
        </div>
      </Popup>
    </>
  );
}

export default LeaderShipPopup;
