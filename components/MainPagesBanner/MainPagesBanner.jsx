"use client";
import { CrossRightArrow } from "@/icons";
import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import ContactModal from "../FooterText/ContactModal";
import { useState } from "react";

function MainPagesBanner({ hero }) {
  const {
    title,
    titleHighlight1,
    titleHighlight2,
    videoPath,
    titleSubstance,
    description,
    mobileVideoPath,
    bgImage,
    bgImageMobile,
    buttonImg,
    buttonLabelSecond,
    title2 = "",
  } = hero ?? {};
  const [showModal, setShowModal] = useState(false);
  return (
    <div>
      <div
        id="main-banner"
        className="min-h-100dvh md:min-h-[600px] lg:min-h-[840px] xl:min-h-screen flex items-end pb-20 md:pb-0 md:items-center relative responsive-shadow"
      >
        <div className="absolute top-0 left-0 w-full h-full header-shadow-video-banner" />
        {bgImage && bgImageMobile && (
          <div className="absolute top-0 left-0 z-[-1] w-full h-full">
            <div className="relative w-full h-full">
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet={getImageSrc(bgImageMobile)}
                />
                <source
                  media="(min-width: 768px)"
                  srcSet={getImageSrc(bgImage)}
                />
                <Image
                  src={getImageSrc(bgImage)} // Default image
                  alt={"bg-images"}
                  quality={100}
                  fill
                  unoptimized
                  priority
                  className={`object-cover object-right-top `}
                />
              </picture>
            </div>
          </div>
        )}
        <div className="container z-[1]">
          <div>
            <div className="text-left w-full md:w-[50%]">
              {(title || title2) && (
                <>
                  <Typography
                    as={"h1"}
                    className="hidden mb-3 font-semibold text-white uppercase xl:mb-6 md:mb-4 md:block"
                    size={54}
                  >
                    {title} <br />
                    {title2}
                  </Typography>
                  <Typography
                    as={"h1"}
                    className="block mb-3 font-semibold text-white uppercase xl:mb-6 md:mb-4 md:hidden"
                    size={64}
                  >
                    {title} <br />
                    {title2}
                  </Typography>
                </>
              )}
              {description && (
                <div className="max-w-[300px]">
                  <Typography
                    className="mb-3 text-grey-100 xl:leading-30 xl:mb-6 md:mb-4"
                    size={18}
                  >
                    {description}
                  </Typography>
                </div>
              )}
            </div>
          </div>
        </div>
        <div
          className={`absolute flex top-auto bottom-0 right-[20%] w-auto h-auto  md:block ${
            showModal ? "z-[111]" : " z-[1]"
          } `}
        >
          {buttonLabelSecond && (
            <ContactModal
              button="Contact Us"
              intent="label"
              childrenClass="inline-flex"
              title=""
              smallTitle={buttonLabelSecond?.smallTitle}
              smallDescription={buttonLabelSecond?.smallDescription}
              showModal={showModal}
              setShowModal={setShowModal}
            >
              <div
                target="_blank"
                className="cursor-pointer lg:h-[58px] md:h-[50px] bg-verdigris-900 inline-flex px-4 items-center rounded-t-[8px] lg:min-w-[280px] md:min-w-[240px] group hover:bg-white"
              >
                <Typography
                  className="text-white uppercase group-hover:text-black-900"
                  size={18}
                >
                  {buttonLabelSecond?.buttonLabel}
                </Typography>
                <CrossRightArrow className="ml-auto text-white group-hover:text-black-900" />
              </div>
            </ContactModal>
          )}
        </div>
        {/* <div
          className="absolute w-10  bottom-[30px] hidden md:block"
          id="approach"
        >
          <div className="container">
            <Link href="#approach">
              <Image
                src={getImageSrc(buttonImg)}
                width={24}
                height={40}
                alt="button-img"
              />
            </Link>
          </div>
        </div> */}
      </div>
    </div>
  );
}

export default MainPagesBanner;
